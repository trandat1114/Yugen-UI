/**
 * `yugen migrate` (#164): moves app code off the APIs that 0.x deprecated and 1.0 removes. One transform per change,
 * on the lexer of source.ts (no parser dependency). Each transform edits only Yugen imports and the JSX of Yugen
 * components it knows (aliases followed); a case it cannot rewrite safely gets a `// TODO(yugen 1.0): …` comment.
 * Running it twice changes nothing.
 */
import { Edits, insertTodo, lineOf, scan, tokenIndexAt, type ImportStatement, type JsxAttr, type JsxElement, type Source } from "./source.js";

export interface MigrateResult {
  code: string;
  /** Transform ids that changed something, with a count. */
  changes: Record<string, number>;
  todos: { line: number; message: string }[];
}

export interface MigrateContext {
  /** Is this module specifier Yugen UI? `yugen-ui`, `yugen-ui/…`, or the source-mode alias (`@/components/ui…`). */
  isYugen: (module: string) => boolean;
  /** The root entry for a Yugen module (`yugen-ui`, or the alias itself), to move dates exports to `<root>/dates`. */
  isRoot: (module: string) => boolean;
}

/* ------------------------------------------------------------------ tables */

/** 0.x message exports that default to Vietnamese: the explicit name keeps the same strings. */
export const RENAMED_MESSAGES = [
  "appShell", "asyncContent", "autocomplete", "avatarGroup", "breadcrumb", "calendar", "carousel", "chart", "chatComposer", "citation",
  "codeBlock", "codeTabs", "combobox", "command", "copyCodeButton", "counterBadge", "dataGrid", "datePicker", "dateRangePicker",
  "descriptionList", "dialog", "errorState", "fileUpload", "infoLabel", "inputOTP", "link", "loadingOverlay", "markdown", "messageBar",
  "messageBubble", "messageScroller", "nav", "notificationCenter", "optimisticList", "packageManagerTabs", "pageProgress", "pagination",
  "presenceBadge", "promptInput", "questionnaire", "rating", "reasoning", "resizable", "searchBox", "sheet", "skeleton", "sonner",
  "sortable", "spinButton", "spinner", "splitButton", "stat", "stepper", "streamingMarkdown", "swatchPicker", "table", "tag", "tagPicker",
  "teachingPopover", "timePicker", "toast", "tour", "trace", "typingIndicator", "wizard",
].map((name) => `${name}Messages`);

const RENAMED_EXPORTS: Record<string, string> = {
  ...Object.fromEntries(RENAMED_MESSAGES.map((name) => [name, `${name}Vi`])),
  dispatchToast: "toast",
};

/** Exports that only `yugen-ui/dates` has since 0.17 (#356). */
export const DATES_EXPORTS = new Set([
  "Calendar", "DEFAULT_RANGE_PRESETS", "DatePicker", "DateRangePicker", "DateTimePicker", "calendarMessages", "calendarMessagesEn",
  "calendarMessagesVi", "datePickerMessages", "datePickerMessagesEn", "datePickerMessagesVi", "dateRangePickerMessages",
  "dateRangePickerMessagesEn", "dateRangePickerMessagesVi", "dateTimePickerMessagesEn", "dateTimePickerMessagesVi", "formatDateVi",
  // Types of those components.
  "CalendarProps", "DatePickerProps", "DateRangePickerProps", "DateTimePickerProps", "DateRange", "DateRangePreset", "CalendarMessages",
  "DatePickerMessages", "DateRangePickerMessages", "DateTimePickerMessages",
]);

const INTERNAL_HELPERS: Record<string, string> = {
  highlightRanges: "highlightRanges is removed; render <HighlightMatch text query /> instead.",
  getOverflowGroups: "getOverflowGroups is removed; read group state with useIsOverflowGroupVisible(groupId).",
  formatDateVi: 'formatDateVi is removed; use new Intl.DateTimeFormat("vi-VN").format(date) or the locale of DatePicker.',
};

/** Component → old prop → new prop (same value). */
const PROP_RENAMES: Record<string, Record<string, string>> = {
  Autocomplete: { emptyMessage: "noResultsText" },
  Carousel: { circular: "loop" },
  CarouselNavContainer: { autoplay: "showAutoplayToggle", prevLabel: "previousLabel" },
  List: { variant: "appearance" },
  TeachingPopoverFooter: { layout: "orientation" },
  Tree: { onSelectedChange: "onSelectionChange" },
  DatePicker: { onSelectDate: "onValueChange" },
  DateRangePicker: { onSelectRange: "onValueChange" },
};

/** Renames whose callback now receives `null` instead of `undefined` when cleared. */
const NULL_CALLBACKS = new Set(["DatePicker.onSelectDate", "DateRangePicker.onSelectRange"]);

/** Component → prop → old string value → new value. */
const VALUE_RENAMES: Record<string, Record<string, Record<string, string>>> = {
  Carousel: { gap: { XS: "extra-small", S: "small", M: "medium", L: "large", XL: "extra-large" } },
  Stat: { size: { hero: "extra-large" } },
  TimelineItem: { intent: { danger: "error" } },
};

/** Calendar props from react-day-picker that 1.0 removes, with what to use instead. */
const CALENDAR_REMOVED: Record<string, string> = {
  classNames: "style days with modifiers + modifiersClassNames",
  styles: "use className or modifiersClassNames",
  modifiersStyles: "use modifiersClassNames",
  components: "no replacement; Calendar renders its own parts",
  formatters: "set locale",
  labels: "set locale",
  numerals: "set locale",
  onDayClick: "use onSelect",
  onDayFocus: "no replacement",
  onDayBlur: "no replacement",
  onDayKeyDown: "no replacement",
  onDayMouseEnter: "no replacement",
  onDayMouseLeave: "no replacement",
  onNextClick: "use onMonthChange",
  onPrevClick: "use onMonthChange",
  animate: "no replacement",
  broadcastCalendar: "no replacement",
  noonSafe: "no replacement",
  nonce: "no replacement",
  dateLib: "no replacement",
  useAdditionalWeekYearTokens: "no replacement",
  useAdditionalDayOfYearTokens: "no replacement",
};

/** `breakpoint` tokens of Sheet and NotificationCenter, in rem; 1.0 drops the px numbers. */
const BREAKPOINT_REM: Record<string, number> = { lg: 32, xl: 36, "2xl": 42, "3xl": 48, "4xl": 56, "5xl": 64 };
const nearestBreakpoint = (px: number) =>
  Object.keys(BREAKPOINT_REM).reduce((best, t) => (Math.abs(BREAKPOINT_REM[t] * 16 - px) < Math.abs(BREAKPOINT_REM[best] * 16 - px) ? t : best));

/** Upper-case spacing aliases (#42) → Tailwind's numeric scale (4 px steps). */
const SPACING: Record<string, string> = {
  XXS: "0.5",
  XS: "1",
  SNudge: "1.5",
  S: "2",
  MNudge: "2.5",
  M: "3",
  L: "4",
  XL: "5",
  XXL: "6",
  XXXL: "8",
};
const SPACING_CLASS =
  /(?<![\w-])((?:[\w-]+:)*!?-?(?:p[xytrblse]?|m[xytrblse]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xy])?|top|right|bottom|left|start|end|translate-[xy]|scroll-[mp][xytrblse]?))-(XXXL|XXL|XL|L|MNudge|M|SNudge|S|XS|XXS)(?![\w-])/g;

/** Functions whose string arguments are class lists. */
const CLASS_FUNCTIONS = new Set(["cn", "clsx", "cx", "cva", "tv", "twMerge", "twJoin", "classNames", "classnames"]);

/* ------------------------------------------------------------------ helpers */

const quoted = (value: string, like: string) => `${like[0] === "'" ? "'" : '"'}${value}${like[0] === "'" ? "'" : '"'}`;

/** Literal value of a JSX attribute: `"x"`, `{"x"}`, `{'x'}`; null for anything else. */
function literal(code: string, attr: JsxAttr): { text: string; s: number; e: number } | null {
  if (!attr.value) return null;
  const raw = code.slice(attr.value.s, attr.value.e);
  if (attr.value.kind === "str") return { text: raw.slice(1, -1), s: attr.value.s, e: attr.value.e };
  const m = /^\{\s*(["'])([^"'\\]*)\1\s*\}$/.exec(raw);
  if (!m) return null;
  // `{"hero"}`: only the string inside the braces is replaced.
  const s = attr.value.s + raw.indexOf(m[1]);
  return { text: m[2], s, e: s + m[2].length + 2 };
}

/** `prop`, `prop={true}` → true; `prop={false}` → false; anything else → the expression text. */
function booleanOf(code: string, attr: JsxAttr): boolean | string {
  if (!attr.value) return true;
  const raw = code.slice(attr.value.s, attr.value.e);
  if (/^\{\s*true\s*\}$/.test(raw)) return true;
  if (/^\{\s*false\s*\}$/.test(raw)) return false;
  return attr.value.kind === "expr" ? raw.slice(1, -1).trim() : raw;
}

/** Removes an attribute and the whitespace before it. */
function removeAttr(code: string, edits: Edits, attr: JsxAttr) {
  let s = attr.s;
  while (s > 0 && /[ \t]/.test(code[s - 1])) s--;
  if (code[s - 1] === "\n") {
    // Attribute on its own line: drop the whole line.
    let e = attr.e;
    while (e < code.length && /[ \t]/.test(code[e])) e++;
    if (code[e] === "\r") e++;
    if (code[e] === "\n") return edits.add(s, e + 1, "");
  }
  return edits.add(s, attr.e, "");
}

/* ------------------------------------------------------------------ transform */

export function migrateSource(code: string, file: string, ctx: MigrateContext): MigrateResult {
  const src = scan(code, file);
  const edits = new Edits();
  const changes: Record<string, number> = {};
  const todoAt: { offset: number; message: string }[] = [];
  const count = (id: string) => (changes[id] = (changes[id] ?? 0) + 1);
  const todo = (offset: number, message: string) => todoAt.push({ offset, message });

  const yugen = src.statements.filter((st) => st.kind === "import" && ctx.isYugen(st.module));
  /** Local name → exported name, for every name imported from Yugen. */
  const local = new Map<string, string>();
  for (const st of yugen) for (const sp of st.specifiers) local.set(sp.local, sp.imported);
  // Root imports that name dates exports (step 2). When only some of the names move, those specifiers are removed here
  // and written again, renamed, in the dates import, so step 1 leaves them alone.
  const datesMoves = new Map<ImportStatement, { moving: typeof yugen[number]["specifiers"]; all: boolean }>();
  for (const st of yugen) {
    if (!ctx.isRoot(st.module) || st.type || !st.braces) continue;
    const moving = st.specifiers.filter((sp) => DATES_EXPORTS.has(sp.imported) || DATES_EXPORTS.has(RENAMED_EXPORTS[sp.imported] ?? ""));
    if (moving.length) datesMoves.set(st, { moving, all: moving.length === st.specifiers.length && !st.defaultLocal && !st.namespace });
  }
  /** Statements that split in two: step 2 rewrites their braces, renames included. */
  const movedOut = (st: ImportStatement) => {
    const move = datesMoves.get(st);
    return !!move && !move.all;
  };
  const renamedText = (sp: ImportStatement["specifiers"][number]) => {
    const next = RENAMED_EXPORTS[sp.imported];
    return next ? code.slice(sp.s, sp.e).replace(sp.imported, next) : code.slice(sp.s, sp.e);
  };

  // 1. Renamed exports: import specifier and, when not aliased, every use in the file.
  const renamedLocals = new Map<string, string>();
  for (const st of yugen) {
    for (const sp of st.specifiers) {
      const next = RENAMED_EXPORTS[sp.imported];
      if (!next) continue;
      const id = sp.imported === "dispatchToast" ? "dispatch-toast" : "messages-vi";
      if (movedOut(st)) {
        if (sp.local === sp.imported) renamedLocals.set(sp.local, next);
        count(id);
        continue;
      }
      const aliased = sp.local !== sp.imported;
      const already = st.specifiers.some((other) => other !== sp && other.imported === next);
      if (already && !aliased) {
        // `import { dispatchToast, toast }`: drop the old specifier, uses become `toast`.
        removeSpecifier(src, edits, st, sp);
        renamedLocals.set(sp.local, next);
      } else {
        const text = code.slice(sp.s, sp.e);
        edits.add(sp.s, sp.e, aliased ? text.replace(sp.imported, next) : text.replace(sp.imported, next));
        if (!aliased) renamedLocals.set(sp.local, next);
      }
      count(id);
    }
  }
  if (renamedLocals.size) {
    const specifierRanges = src.statements.flatMap((st) => st.specifiers.map((sp) => [sp.s, sp.e] as const));
    for (let i = 0; i < src.tokens.length; i++) {
      const t = src.tokens[i];
      const next = t.k === "name" ? renamedLocals.get(t.v) : undefined;
      if (!next || specifierRanges.some(([s, e]) => t.s >= s && t.e <= e)) continue;
      const prev = src.tokens[i - 1];
      if (prev?.k === "punct" && (prev.v === "." || prev.v === "?.")) continue; // obj.dialogMessages
      const after = src.tokens[i + 1];
      // `{ dialogMessages }` shorthand in an object literal keeps the key.
      const shorthand = after?.k === "punct" && (after.v === "," || after.v === "}") && prev?.k === "punct" && (prev.v === "{" || prev.v === ",");
      const insideObject = src.parent[i] !== -1 && src.tokens[src.parent[i]].v === "{" && !isJsxBrace(src, src.parent[i]);
      edits.add(t.s, t.e, shorthand && insideObject ? `${t.v}: ${next}` : next);
    }
  }

  // 2. Dates exports imported from the root entry move to `<root>/dates`.
  for (const [st, { moving, all }] of datesMoves) {
    const target = `${st.module}/dates`;
    const q = code[st.moduleTok.s];
    if (all) {
      // Every name moves: change the module of this statement (step 1 renamed the specifiers in place).
      edits.add(st.moduleTok.s, st.moduleTok.e, `${q}${target}${q}`);
    } else {
      const existing = src.statements.find((other) => other.kind === "import" && other.module === target && other.braces && !other.type);
      const has = new Set(existing?.specifiers.map((sp) => sp.imported));
      const names = moving.filter((sp) => !has.has(RENAMED_EXPORTS[sp.imported] ?? sp.imported)).map(renamedText);
      const staying = st.specifiers.filter((sp) => !moving.includes(sp)).map(renamedText);
      edits.add(st.braces!.s, st.braces!.e, `{ ${staying.join(", ")} }`);
      const last = existing?.specifiers[existing.specifiers.length - 1];
      if (last) {
        if (names.length) edits.add(last.e, last.e, `, ${names.join(", ")}`);
      } else edits.add(st.e, st.e, `${src.eol}import { ${names.join(", ")} } from ${q}${target}${q}${st.semi ? ";" : ""}`);
    }
    count("dates-entry");
  }

  // 3. Internal helpers: no automatic replacement.
  for (const st of yugen) for (const sp of st.specifiers) if (INTERNAL_HELPERS[sp.imported]) todo(st.s, INTERNAL_HELPERS[sp.imported]);

  // 4. JSX props of known components (local names, aliases followed).
  const component = (el: JsxElement) => (local.has(el.name) ? local.get(el.name)! : null);
  let toasterAdded = false;
  for (const el of src.elements) {
    const name = component(el);
    if (!name) continue;
    const attrNames = new Set(el.attrs.map((a) => a.name));

    for (const attr of el.attrs) {
      if (!attr.name) continue;
      const renamed = PROP_RENAMES[name]?.[attr.name];
      if (renamed) {
        if (attrNames.has(renamed)) {
          todo(el.s, `${name}: both ${attr.name} and ${renamed} are set; keep ${renamed} and remove ${attr.name}.`);
          continue;
        }
        edits.add(attr.s, attr.nameEnd, renamed);
        count("props");
        if (NULL_CALLBACKS.has(`${name}.${attr.name}`)) todo(el.s, `${name}: ${renamed} receives null instead of undefined when cleared.`);
      }

      const values = VALUE_RENAMES[name]?.[attr.name];
      if (values) {
        const lit = literal(code, attr);
        if (lit && values[lit.text]) {
          edits.add(lit.s, lit.e, quoted(values[lit.text], code.slice(lit.s, lit.e)));
          count("values");
        } else if (!lit && attr.value) {
          todo(el.s, `${name}: ${attr.name} no longer accepts ${Object.keys(values).map((v) => `"${v}"`).join(", ")}; use ${Object.values(values).map((v) => `"${v}"`).join(", ")}.`);
        }
      }

      if (name === "Calendar" && CALENDAR_REMOVED[attr.name]) todo(el.s, `Calendar: ${attr.name} is removed in 1.0; ${CALENDAR_REMOVED[attr.name]}.`);

      // A px number is no longer accepted; the nearest token can move the breakpoint a little, so it is left to the reader.
      if ((name === "Sheet" || name === "NotificationCenter") && attr.name === "breakpoint" && attr.value) {
        const px = /^\{\s*(\d+)\s*\}$/.exec(code.slice(attr.value.s, attr.value.e))?.[1];
        if (px) {
          const token = nearestBreakpoint(Number(px));
          todo(el.s, `${name}: breakpoint={${px}} (px) is removed; use a token such as breakpoint="${token}" (${BREAKPOINT_REM[token]}rem = ${BREAKPOINT_REM[token] * 16}px).`);
        }
      }
    }

    const flag = (prop: string, rewrite: (value: boolean | string) => string | null) => {
      const attr = el.attrs.find((a) => a.name === prop);
      if (!attr) return;
      const value = booleanOf(code, attr);
      const text = rewrite(value);
      if (text === null) removeAttr(code, edits, attr);
      else edits.add(attr.s, attr.e, text);
      count("props");
    };
    if (name === "Divider" && !attrNames.has("orientation")) {
      flag("vertical", (v) => (v === true ? 'orientation="vertical"' : v === false ? null : `orientation={${v} ? "vertical" : "horizontal"}`));
    }
    if (name === "Rating" && !attrNames.has("showValue")) {
      flag("hideValue", (v) => (v === true ? "showValue={false}" : v === false ? null : `showValue={!(${v})}`));
    }

    if (name === "YugenProvider") {
      const attr = el.attrs.find((a) => a.name === "withToaster");
      if (attr) {
        const value = booleanOf(code, attr);
        if (typeof value === "string") {
          todo(el.s, "YugenProvider: withToaster is removed; render <Toaster /> inside the root provider instead.");
          continue;
        }
        removeAttr(code, edits, attr);
        if (value === true && !el.selfClosing) {
          const lineS = code.lastIndexOf("\n", el.s) + 1;
          const indent = /^[ \t]*/.exec(code.slice(lineS))![0];
          const childIndent = `${indent}  `;
          const toaster = local.has("Toaster") ? [...local].find(([, imported]) => imported === "Toaster")![0] : "Toaster";
          const nextLine = code.indexOf("\n", el.openEnd);
          const inline = nextLine === -1 || code.slice(el.openEnd, nextLine).trim() !== "";
          edits.add(el.openEnd, el.openEnd, inline ? `<${toaster} />` : `${src.eol}${childIndent}<${toaster} />`);
          if (!local.has("Toaster") && !toasterAdded) {
            const st = yugen.find((s) => s.specifiers.some((sp) => sp.local === el.name));
            const last = st?.specifiers[st.specifiers.length - 1];
            if (last) edits.add(last.e, last.e, ", Toaster");
            toasterAdded = true;
          }
        }
        count("provider-toaster");
      }
    }
  }

  // 5. Toast options: hideDismiss → dismissible.
  const usesToast = [...local.values()].some((n) => n === "toast" || n === "dispatchToast" || n === "useToast");
  if (usesToast) {
    for (let i = 0; i < src.tokens.length; i++) {
      const t = src.tokens[i];
      if (t.k !== "name" || t.v !== "hideDismiss") continue;
      const colon = src.tokens[i + 1];
      if (colon?.k !== "punct" || colon.v !== ":") {
        if (src.tokens[i - 1]?.v === ".") continue;
        todo(t.s, "toast: hideDismiss is removed; use dismissible (the opposite value).");
        continue;
      }
      const value = src.tokens[i + 2];
      const end = src.tokens[i + 3];
      if (value?.k === "name" && (value.v === "true" || value.v === "false") && (end?.v === "," || end?.v === "}")) {
        edits.add(t.s, value.e, `dismissible: ${value.v === "true" ? "false" : "true"}`);
        count("toast-options");
      } else todo(t.s, "toast: hideDismiss is removed; use dismissible (the opposite value).");
    }
  }

  // 6. Upper-case spacing classes. Rewritten where a string is a class list (className / class attributes, cn(),
  // clsx(), cva()…); any other string that contains one (a variable, a sentence) only gets a TODO.
  const classAttrs = src.elements.flatMap((el) =>
    el.attrs.filter((a) => (a.name === "className" || a.name === "class") && a.value).map((a) => [a.value!.s, a.value!.e] as const),
  );
  const inClassCall = (offset: number) => {
    let j = tokenIndexAt(src, offset) - 1;
    for (let guard = 0; j >= 0 && guard < 64; guard++) {
      const t = src.tokens[j];
      if (t.k === "punct" && t.v === "(" && t.e <= offset) {
        const callee = src.tokens[j - 1];
        if (callee?.k === "name" && CLASS_FUNCTIONS.has(callee.v)) return true;
      }
      j = src.parent[j];
    }
    return false;
  };
  const strings: [number, number][] = [
    ...src.tokens.filter((t) => t.k === "str").map((t) => [t.s + 1, t.e - 1] as [number, number]),
    ...src.quasis,
    // JSX attribute strings (`className="…"`) are regions of the lexer, not tokens.
    ...src.elements.flatMap((el) => el.attrs.filter((a) => a.value?.kind === "str").map((a) => [a.value!.s + 1, a.value!.e - 1] as [number, number])),
  ];
  for (const [s, e] of strings) {
    const matches = [...code.slice(s, e).matchAll(SPACING_CLASS)];
    if (!matches.length) continue;
    if (classAttrs.some(([as, ae]) => s >= as && e <= ae) || inClassCall(s)) {
      for (const m of matches) {
        edits.add(s + m.index, s + m.index + m[0].length, `${m[1]}-${SPACING[m[2]]}`);
        count("spacing");
      }
    } else {
      todo(s, `upper-case spacing classes are removed: ${matches.map((m) => `${m[0]} → ${m[1]}-${SPACING[m[2]]}`).join(", ")}.`);
    }
  }

  for (const t of todoAt) insertTodo(src, edits, t.offset, t.message);
  const out = edits.size ? edits.apply(code) : code;
  // Line numbers of the TODOs in the new code.
  const todos = todoAt.map((t) => ({ message: t.message, line: lineOf(out, out.indexOf(`TODO(yugen 1.0): ${t.message}`)) }));
  return { code: out, changes, todos: dedupe(todos) };
}

function dedupe(todos: { line: number; message: string }[]) {
  const seen = new Set<string>();
  return todos.filter((t) => {
    const key = `${t.line}:${t.message}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** A `{` that opens a JSX expression (`attr={…}` or a child `{…}`), not an object literal. */
function isJsxBrace(src: Source, index: number) {
  const t = src.tokens[index];
  return src.regions.some((r) => (r.kind === "tag" || r.kind === "text") && r.s <= t.s && t.s < r.e) && src.code[t.s - 1] !== "(";
}

/** Removes a specifier and its comma. `keepEmpty`: the braces may become empty (another edit fills or drops them). */
function removeSpecifier(src: Source, edits: Edits, st: ImportStatement, sp: { s: number; e: number }, keepEmpty = false) {
  const { code } = src;
  let s = sp.s;
  let e = sp.e;
  const afterComma = /^\s*,[ \t]*/.exec(code.slice(e));
  if (afterComma) e += afterComma[0].length;
  else {
    const before = /,\s*$/.exec(code.slice(st.braces?.s ?? 0, s));
    if (before) s -= before[0].length;
  }
  if (!keepEmpty && st.specifiers.length === 1) return edits.add(st.s, st.e, "");
  return edits.add(s, e, "");
}
