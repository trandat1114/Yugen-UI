import { describe, expect, it } from "vitest";
import { migrateSource, type MigrateContext } from "./migrate.js";

/** `yugen migrate` transforms (#164). */
const pkg: MigrateContext = {
  isYugen: (m) => m === "yugen-ui" || m.startsWith("yugen-ui/"),
  isRoot: (m) => m === "yugen-ui",
};
const source: MigrateContext = {
  isYugen: (m) => m === "@/components/ui" || m.startsWith("@/components/ui/"),
  isRoot: (m) => m === "@/components/ui",
};

const run = (code: string, ctx = pkg, file = "App.tsx") => migrateSource(code, file, ctx);
/** Second run on the output changes nothing. */
function stable(code: string, ctx = pkg) {
  const first = run(code, ctx);
  expect(run(first.code, ctx).code).toBe(first.code);
  return first;
}

describe("migrate: imports", () => {
  it("renames the 0.x message exports to their Vietnamese names, uses included", () => {
    const r = stable(`import { YugenProvider, dialogMessages, toastMessages as tm } from "yugen-ui";

const messages = { dialog: dialogMessages, toast: tm };
const shorthand = { dialogMessages };
console.log(other.dialogMessages);
`);
    expect(r.code).toContain('import { YugenProvider, dialogMessagesVi, toastMessagesVi as tm } from "yugen-ui";');
    expect(r.code).toContain("dialog: dialogMessagesVi, toast: tm");
    expect(r.code).toContain("{ dialogMessages: dialogMessagesVi }");
    expect(r.code).toContain("other.dialogMessages");
    expect(r.changes["messages-vi"]).toBe(2);
  });

  it("dispatchToast becomes toast, without a duplicate import", () => {
    expect(stable(`import { dispatchToast } from "yugen-ui";\ndispatchToast({ title: "Saved" });\n`).code).toBe(
      `import { toast } from "yugen-ui";\ntoast({ title: "Saved" });\n`,
    );
    expect(stable(`import { dispatchToast, toast } from "yugen-ui";\ndispatchToast({ title: "A" });\ntoast({ title: "B" });\n`).code).toBe(
      `import { toast } from "yugen-ui";\ntoast({ title: "A" });\ntoast({ title: "B" });\n`,
    );
  });

  it("moves date components from the root entry to the dates entry", () => {
    expect(stable(`import { DatePicker, type DateRange } from "yugen-ui";\n`).code).toBe(`import { DatePicker, type DateRange } from "yugen-ui/dates";\n`);
    expect(stable(`import { Button, DatePicker, calendarMessages } from "yugen-ui";\n`).code).toBe(
      `import { Button } from "yugen-ui";\nimport { DatePicker, calendarMessagesVi } from "yugen-ui/dates";\n`,
    );
    expect(stable(`import { Button, Calendar } from "yugen-ui";\nimport { DatePicker } from "yugen-ui/dates";\n`).code).toBe(
      `import { Button } from "yugen-ui";\nimport { DatePicker, Calendar } from "yugen-ui/dates";\n`,
    );
    // Source mode: the alias of the copied components.
    expect(stable(`import { DateRangePicker } from "@/components/ui";\n`, source).code).toBe(`import { DateRangePicker } from "@/components/ui/dates";\n`);
  });

  it("leaves other modules alone, and marks internal helpers", () => {
    const code = `import { dialogMessages } from "./my-messages";\n<Divider vertical />;\n`;
    expect(run(code).code).toBe(code);
    const helper = run(`import { formatDateVi } from "yugen-ui/dates";\n`);
    expect(helper.code).toMatch(/^\/\/ TODO\(yugen 1\.0\): formatDateVi is removed/);
    expect(helper.todos).toEqual([{ line: 1, message: expect.stringContaining("formatDateVi") }]);
  });
});

describe("migrate: JSX", () => {
  it("renames props and old values on known components, aliases followed", () => {
    const r = stable(`import { Autocomplete, Carousel, Divider as Rule, List, Stat, TeachingPopoverFooter, TimelineItem, Tree } from "yugen-ui";

export const A = () => (
  <>
    <Autocomplete emptyMessage="Nothing" />
    <Carousel circular gap="M" />
    <Rule vertical />
    <List variant="subtle" />
    <Stat size={"hero"} />
    <TimelineItem intent="danger" />
    <Tree onSelectedChange={setValue} />
    <TeachingPopoverFooter layout="vertical" />
  </>
);
`);
    expect(r.code).toContain('<Autocomplete noResultsText="Nothing" />');
    expect(r.code).toContain('<Carousel loop gap="medium" />');
    expect(r.code).toContain('<Rule orientation="vertical" />');
    expect(r.code).toContain('<List appearance="subtle" />');
    expect(r.code).toContain('<Stat size={"extra-large"} />');
    expect(r.code).toContain('<TimelineItem intent="error" />');
    expect(r.code).toContain("<Tree onSelectionChange={setValue} />");
    expect(r.code).toContain('<TeachingPopoverFooter orientation="vertical" />');
  });

  it("rewrites boolean props with their opposite and expressions", () => {
    const r = stable(`import { Divider, Rating } from "yugen-ui";
<Divider vertical={false} />;
<Divider vertical={isSide} />;
<Rating hideValue />;
<Rating hideValue={compact} />;
`);
    expect(r.code).toContain("<Divider />");
    expect(r.code).toContain('<Divider orientation={isSide ? "vertical" : "horizontal"} />');
    expect(r.code).toContain("<Rating showValue={false} />");
    expect(r.code).toContain("<Rating showValue={!(compact)} />");
  });

  it("renames DatePicker callbacks and notes the null value", () => {
    const r = stable(`import { DatePicker } from "yugen-ui/dates";
export const A = () => <DatePicker onSelectDate={(d) => setDate(d)} />;
`);
    expect(r.code).toContain("<DatePicker onValueChange={(d) => setDate(d)} />");
    expect(r.code).toContain("// TODO(yugen 1.0): DatePicker: onValueChange receives null instead of undefined when cleared.");
  });

  it("marks what it cannot rewrite: removed Calendar props, a dynamic old value, both props set", () => {
    const r = stable(`import { Calendar, Carousel, List, Sheet } from "yugen-ui";
export const A = () => (
  <div>
    <Calendar onDayClick={pick} />
    <Carousel gap={size} />
    <List variant="subtle" appearance="outline" />
    <Sheet breakpoint={640} />
    <Sheet breakpoint="xl" />
  </div>
);
`);
    expect(r.code).toContain("{/* TODO(yugen 1.0): Calendar: onDayClick is removed in 1.0; use onSelect. */}");
    expect(r.code).toContain('Carousel: gap no longer accepts "XS", "S", "M", "L", "XL"');
    expect(r.code).toContain("List: both variant and appearance are set");
    expect(r.code).toContain('<List variant="subtle" appearance="outline" />');
    expect(r.code).toContain('Sheet: breakpoint={640} (px) is removed; use a token such as breakpoint="2xl" (42rem = 672px).');
    expect(r.todos).toHaveLength(4);
  });

  it("replaces withToaster with a <Toaster /> child and imports it", () => {
    const r = stable(`import { YugenProvider } from "yugen-ui";

export function App() {
  return (
    <YugenProvider applyToDocument withToaster>
      <Main />
    </YugenProvider>
  );
}
`);
    expect(r.code).toContain('import { YugenProvider, Toaster } from "yugen-ui";');
    expect(r.code).toContain("<YugenProvider applyToDocument>\n      <Toaster />\n      <Main />");
    expect(r.changes["provider-toaster"]).toBe(1);
  });
});

describe("migrate: options and classes", () => {
  it("hideDismiss becomes dismissible in toast options", () => {
    const r = stable(`import { toast } from "yugen-ui";
toast({ title: "Saved", hideDismiss: true });
toast({ title: "Note", hideDismiss: false });
toast({ title: "X", hideDismiss: flag });
`);
    expect(r.code).toContain('toast({ title: "Saved", dismissible: false });');
    expect(r.code).toContain('toast({ title: "Note", dismissible: true });');
    expect(r.code).toContain("TODO(yugen 1.0): toast: hideDismiss is removed");
  });

  it("turns upper-case spacing classes into the numeric scale in class lists, and marks other strings", () => {
    const r = stable(`export const A = () => <div className="p-M gap-XS md:px-XXL -mt-S hover:space-y-L" />;
const b = cn(\`mb-SNudge \${open ? "inset-x-XL" : ""}\`, { "pt-L": wide });
const pill = cva("px-S", { variants: { size: { lg: "py-M" } } });
const M = 1; // p-M in a comment stays
const note = "Use p-M for cards";
`);
    expect(r.code).toContain('className="p-3 gap-1 md:px-6 -mt-2 hover:space-y-4"');
    expect(r.code).toContain('cn(`mb-1.5 ${open ? "inset-x-5" : ""}`, { "pt-4": wide })');
    expect(r.code).toContain('cva("px-2", { variants: { size: { lg: "py-3" } } })');
    expect(r.code).toContain("// p-M in a comment stays");
    expect(r.code).toContain('// TODO(yugen 1.0): upper-case spacing classes are removed: p-M → p-3.\nconst note = "Use p-M for cards";');
    expect(r.changes.spacing).toBe(10);
  });

  it("changes nothing in a file that is already up to date", () => {
    const code = `import { Button, toast } from "yugen-ui";
export const A = () => <Button appearance="primary" className="p-3" onClick={() => toast({ title: "Hi", dismissible: false })}>Hi</Button>;
`;
    expect(run(code)).toEqual({ code, changes: {}, todos: [] });
  });
});
