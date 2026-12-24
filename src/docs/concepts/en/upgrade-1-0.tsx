// lint:classes ignore-file: this page shows the 0.x spacing classes that 1.0 removes.
import type { ReactNode } from "react";
import { MessageBar } from "@/components/ui";
import { DocSection } from "../../blocks";
import { CodeBlock } from "../../CodeBlock";
import { docsPath } from "../../router";

function C({ children }: { children: ReactNode }) {
  return <code className="rounded-small bg-background-4 px-1 font-mono text-caption1">{children}</code>;
}

function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    // tabIndex: a wide table scrolls horizontally with the keyboard (axe scrollable-region-focusable).
    <div tabIndex={0} className="overflow-x-auto rounded-xlarge border border-stroke-2 bg-background-1">
      <table className="w-full border-collapse text-start text-body1">
        <thead>
          <tr className="border-b border-stroke-2 bg-background-3 text-caption1 font-semibold text-foreground-2">
            {head.map((h) => (
              <th key={h} className="px-4 py-2 text-start">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-stroke-3 align-top last:border-b-0">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-foreground-2">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const link = "text-link underline hover:text-link-hover";

const RUN_CODE = `npm install yugen-ui@latest
npx @yugen-ui/cli migrate --dry-run   # print the diff, write nothing
npx @yugen-ui/cli migrate             # show the diff, ask, then write
npx @yugen-ui/cli update              # components copied with the CLI
npx tsc --noEmit`;

const DATES_CODE = `// 0.x
import { Button, DatePicker } from "yugen-ui";

// 1.0
import { Button } from "yugen-ui";
import { DatePicker } from "yugen-ui/dates";`;

export default function Page() {
  return (
    <>
      <DocSection id="before" title="Before you start">
        <ul className="list-disc space-y-1 ps-5 text-body1 text-foreground-2">
          <li>
            Update to the latest 0.x first and fix the deprecation warnings it prints in development. Every API removed in 1.0
            prints one there.
          </li>
          <li>1.0 needs React 19. The CLI needs Node.js 24 or later.</li>
          <li>Commit or stash your work, so the codemod's changes show up as one clean diff.</li>
        </ul>
      </DocSection>

      <DocSection id="run" title="Run the codemod" description="It rewrites imports, props and class names in .ts, .tsx, .js and .jsx files.">
        <CodeBlock code={RUN_CODE} />
        <p className="mt-3 text-body1 text-foreground-2">
          Pass a folder or file to limit the run (<C>migrate src/app</C>). What it cannot rewrite safely gets a{" "}
          <C>// TODO(yugen 1.0)</C> comment in the code, also listed with file and line at the end of the run. Components copied with the
          CLI are skipped: <C>update</C> brings them to 1.0 from the registry. Details on the{" "}
          <a className={link} href={docsPath("/concepts/cli")}>
            CLI page
          </a>
          .
        </p>
      </DocSection>

      <DocSection id="rewrites" title="What the codemod rewrites">
        <SimpleTable
          head={["0.x", "1.0"]}
          rows={[
            [<C key="a">buttonMessages</C>, <><C>buttonMessagesVi</C> (every Vietnamese message object has the <C>Vi</C> suffix)</>],
            [<C key="a">dispatchToast</C>, <C key="b">toast</C>],
            [<C key="a">import {"{ DatePicker }"} from "yugen-ui"</C>, <><C>yugen-ui/dates</C> for Calendar, DatePicker, DateRangePicker, DateTimePicker and their messages</>],
            [<C key="a">p-M gap-S mt-XL</C>, <><C>p-3 gap-2 mt-5</C> (XXS → 0.5, XS → 1, SNudge → 1.5, S → 2, MNudge → 2.5, M → 3, L → 4, XL → 5, XXL → 6, XXXL → 8)</>],
            [<C key="a">{"<Divider vertical />"}</C>, <C key="b">orientation="vertical"</C>],
            [<C key="a">{"<RatingDisplay hideValue />"}</C>, <C key="b">showValue={"{false}"}</C>],
            [<C key="a">toast(…, {"{ hideDismiss: true }"})</C>, <C key="b">dismissible: false</C>],
            [<C key="a">Autocomplete emptyMessage</C>, <C key="b">noResultsText</C>],
            [<C key="a">Carousel circular</C>, <><C>loop</C>; <C>gap="M"</C> → <C>gap="medium"</C></>],
            [<C key="a">CarouselNavContainer autoplay, prevLabel</C>, <><C>showAutoplayToggle</C>, <C>previousLabel</C></>],
            [<C key="a">List variant</C>, <C key="b">appearance</C>],
            [<C key="a">TeachingPopoverFooter layout</C>, <C key="b">orientation</C>],
            [<C key="a">Tree onSelectedChange</C>, <C key="b">onSelectionChange</C>],
            [<C key="a">DatePicker onSelectDate, DateRangePicker onSelectRange</C>, <C key="b">onValueChange</C>],
            [<C key="a">Stat size="hero"</C>, <C key="b">size="extra-large"</C>],
            [<C key="a">TimelineItem intent="danger"</C>, <C key="b">intent="error"</C>],
          ]}
        />
      </DocSection>

      <DocSection id="todos" title="What you fix by hand" description="The codemod leaves a TODO for these, with the replacement in the message.">
        <SimpleTable
          head={["Case", "What to do"]}
          rows={[
            [
              <>Calendar props from react-day-picker (<C>classNames</C>, <C>components</C>, <C>formatters</C>, <C>onDayClick</C>…)</>,
              <>Style days with <C>modifiers</C> + <C>modifiersClassNames</C>, set <C>locale</C> for labels and numbers, use <C>onSelect</C> and <C>onMonthChange</C>. Some props have no replacement.</>,
            ],
            [
              <><C>highlightRanges</C>, <C>getOverflowGroups</C>, <C>formatDateVi</C></>,
              <><C>{"<HighlightMatch text query />"}</C>, <C>useIsOverflowGroupVisible(groupId)</C>, <C>Intl.DateTimeFormat</C> or the DatePicker <C>locale</C>.</>,
            ],
            [
              <>Sheet or NotificationCenter <C>breakpoint={"{640}"}</C> in px</>,
              <>Use a token: <C>breakpoint="2xl"</C>. The message names the nearest one.</>,
            ],
            [<>YugenProvider <C>withToaster</C></>, <>Render <C>{"<Toaster />"}</C> inside the root provider.</>],
            [<>Values the codemod cannot read (<C>vertical={"{isSide}"}</C> from a variable, spread props)</>, <>Rename by hand, as in the table above.</>],
          ]}
        />
      </DocSection>

      <DocSection id="other" title="Other changes in 1.0">
        <ul className="list-disc space-y-2 ps-5 text-body1 text-foreground-2">
          <li>
            Date components live in <C>yugen-ui/dates</C>, and <C>react-day-picker</C> is an optional peer: install it only if you use
            them.
            <CodeBlock code={DATES_CODE} />
          </li>
          <li>
            <C>react-resizable-panels</C> is no longer installed with <C>yugen-ui</C>. Resizable keeps the same props, keys, data
            attributes and saved layouts. If your app imports the package directly, add it to your own dependencies.
          </li>
          <li>
            The upper-case spacing aliases are gone from <C>theme.css</C> and <C>cn()</C>. Class names the codemod could not see, such
            as ones built from strings at runtime, stop working.
          </li>
        </ul>
      </DocSection>

      <DocSection id="after" title="After upgrading">
        <ul className="list-disc space-y-1 ps-5 text-body1 text-foreground-2">
          <li>Run type checking and your tests. Most leftovers show up as type errors on removed props.</li>
          <li>
            If you edited copied components, run <C>npx @yugen-ui/cli diff</C> before <C>update</C> to see what changes.
          </li>
          <li>Search for <C>-M</C>, <C>-S</C> and <C>-XL</C> in class names built at runtime.</li>
        </ul>
        <MessageBar className="mt-4" intent="info" title="0.x docs">
          The docs of each 0.x minor stay online while you upgrade, for example under <C>/v0.17/</C>.
        </MessageBar>
      </DocSection>
    </>
  );
}
