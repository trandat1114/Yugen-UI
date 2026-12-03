/**
 * Đọc và sửa mã JS / TS / JSX cho `yugen migrate` (#164), trên lexer của `yugen css` (imports.ts): token có vị trí, phần tử
 * JSX với thuộc tính, vùng ngữ cảnh (template, chữ JSX…) và câu lệnh import / export … from. Không phải một AST: các
 * transform chỉ sửa đúng chỗ (tên thuộc tính, giá trị, specifier) trên component đã biết, nên CLI không cần parser nào.
 */
import { Lexer, type JsxAttr, type JsxElement, type Region, type Token } from "./imports.js";

export type { JsxAttr, JsxElement, Region, Token };

export interface Specifier {
  /** Tên export của module (vế trái của `as`). */
  imported: string;
  /** Tên trong file (import) hoặc tên export ra (export … from). */
  local: string;
  type: boolean;
  /** [s, e): cả specifier, kể cả `type` và `as …`. */
  s: number;
  e: number;
}

export interface ImportStatement {
  kind: "import" | "export";
  /** `import type { … }` / `export type { … }`. */
  type: boolean;
  module: string;
  /** Token chuỗi của module (gồm dấu nháy). */
  moduleTok: Token;
  defaultLocal: string | null;
  /** `import * as X` → "X"; `export * from` → "*". */
  namespace: string | null;
  specifiers: Specifier[];
  /** Vị trí `{` … `}` (gồm hai dấu ngoặc), nếu có. */
  braces: { s: number; e: number } | null;
  /** [s, e): cả câu lệnh, gồm `;` nếu có. */
  s: number;
  e: number;
  semi: boolean;
}

export interface Source {
  code: string;
  file: string;
  tokens: Token[];
  elements: JsxElement[];
  regions: Region[];
  quasis: [number, number][];
  statements: ImportStatement[];
  /** Chỉ số token mở ngoặc gần nhất bao quanh mỗi token (-1 ở cấp ngoài cùng của vùng mã). */
  parent: Int32Array;
  eol: string;
}

const OPEN: Record<string, string> = { "(": ")", "[": "]", "{": "}" };

/** Đọc một file mã. `file` chỉ dùng để chọn cú pháp theo đuôi (JSX trừ .ts / .mts / .cts). */
export function scan(code: string, file: string): Source {
  const ext = file.slice(file.lastIndexOf(".") + 1).toLowerCase();
  const lexer = new Lexer(code, !/^[cm]?ts$/.test(ext));
  lexer.code(false);
  const { tokens } = lexer;
  const parent = new Int32Array(tokens.length).fill(-1);
  const stack: number[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    parent[i] = stack.length ? stack[stack.length - 1] : -1;
    if (t.k !== "punct") continue;
    if (OPEN[t.v]) stack.push(i);
    else if ((t.v === ")" || t.v === "]" || t.v === "}") && stack.length && OPEN[tokens[stack[stack.length - 1]].v] === t.v) stack.pop();
  }
  return {
    code,
    file,
    tokens,
    elements: lexer.elements,
    regions: lexer.regions,
    quasis: lexer.quasis,
    statements: statements(tokens),
    parent,
    eol: code.includes("\r\n") ? "\r\n" : "\n",
  };
}

const isP = (t: Token | undefined, v: string) => t?.k === "punct" && t.v === v;
const isN = (t: Token | undefined, v?: string) => t?.k === "name" && (v === undefined || t.v === v);

/** Câu lệnh `import … from "x"` và `export { … } from "x"` / `export * from "x"`, theo thứ tự trong file. */
function statements(tokens: Token[]): ImportStatement[] {
  const out: ImportStatement[] = [];
  const fromAt = (i: number) => (isN(tokens[i], "from") && tokens[i + 1]?.k === "str" ? i + 1 : -1);
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.k !== "name" || (t.v !== "import" && t.v !== "export") || isP(tokens[i - 1], ".") || isP(tokens[i - 1], "?.")) continue;
    let j = i + 1;
    let type = false;
    if (t.v === "import") {
      if (isP(tokens[j], "(") || isP(tokens[j], ".") || tokens[j]?.k === "str") continue;
      if (isN(tokens[j], "type") && fromAt(j + 1) === -1 && !isP(tokens[j + 1], ",") && !isP(tokens[j + 1], "=")) {
        type = true;
        j++;
      }
      if (isN(tokens[j]) && isP(tokens[j + 1], "=")) continue; // import X = require("x")
    } else if (isN(tokens[j], "type") && (isP(tokens[j + 1], "{") || isP(tokens[j + 1], "*"))) {
      type = true;
      j++;
    }
    let defaultLocal: string | null = null;
    let namespace: string | null = null;
    let braces: ImportStatement["braces"] = null;
    const specifiers: Specifier[] = [];
    if (t.v === "import" && isN(tokens[j]) && (tokens[j].v !== "from" || fromAt(j + 1) !== -1)) {
      defaultLocal = tokens[j].v;
      j++;
      if (isP(tokens[j], ",")) j++;
    }
    if (isP(tokens[j], "*")) {
      if (isN(tokens[j + 1], "as") && isN(tokens[j + 2])) {
        namespace = tokens[j + 2].v;
        j += 3;
      } else if (t.v === "export") {
        namespace = "*";
        j++;
      } else continue;
    } else if (isP(tokens[j], "{")) {
      const open = tokens[j];
      j++;
      let ok = true;
      while (j < tokens.length && !isP(tokens[j], "}")) {
        if (isP(tokens[j], ",")) {
          j++;
          continue;
        }
        if (tokens[j].k !== "name" && tokens[j].k !== "str") {
          ok = false;
          break;
        }
        const start = tokens[j].s;
        const next = tokens[j + 1];
        const typeOnly =
          isN(tokens[j], "type") && (next?.k === "str" || (isN(next) && (next.v !== "as" || isN(tokens[j + 2], "as"))));
        if (typeOnly) j++;
        const imported = tokens[j].v;
        let local = imported;
        j++;
        if (isN(tokens[j], "as") && tokens[j + 1]) {
          local = tokens[j + 1].v;
          j += 2;
        }
        specifiers.push({ imported, local, type: type || typeOnly, s: start, e: tokens[j - 1].e });
      }
      if (!ok || !isP(tokens[j], "}")) continue;
      braces = { s: open.s, e: tokens[j].e };
      j++;
    } else if (t.v === "export" || defaultLocal === null) continue;
    const m = fromAt(j);
    if (m === -1) continue;
    const moduleTok = tokens[m];
    const semi = isP(tokens[m + 1], ";");
    out.push({
      kind: t.v,
      type,
      module: moduleTok.v,
      moduleTok,
      defaultLocal,
      namespace,
      specifiers,
      braces,
      s: t.s,
      e: semi ? tokens[m + 1].e : moduleTok.e,
      semi,
    });
    i = m;
  }
  return out;
}

/* ------------------------------------------------------------------ vị trí */

export const lineStart = (code: string, offset: number) => code.lastIndexOf("\n", offset - 1) + 1;

export function lineOf(code: string, offset: number) {
  let line = 1;
  for (let i = code.indexOf("\n"); i !== -1 && i < offset; i = code.indexOf("\n", i + 1)) line++;
  return line;
}

/** Vùng nhỏ nhất chứa `offset` (chữ JSX tính cả hai đầu: chèn ở đó vẫn là con của thẻ). */
export function regionAt(src: Source, offset: number): Region | null {
  let best: Region | null = null;
  for (const r of src.regions) {
    const inside = r.kind === "text" ? r.s <= offset && offset <= r.e : r.s < offset && offset < r.e;
    if (inside && (!best || r.e - r.s < best.e - best.s)) best = r;
  }
  return best;
}

/** Chỉ số token đầu tiên có `s >= offset`. */
export function tokenIndexAt(src: Source, offset: number) {
  let lo = 0;
  let hi = src.tokens.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (src.tokens[mid].s < offset) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** Các token nằm trong [s, e). */
export function tokensIn(src: Source, s: number, e: number): Token[] {
  const out: Token[] = [];
  for (let i = tokenIndexAt(src, s); i < src.tokens.length && src.tokens[i].e <= e; i++) out.push(src.tokens[i]);
  return out;
}

/** Chỉ số token khớp với token mở ngoặc ở `open` (`(` `[` `{`), hoặc -1. */
export function matching(src: Source, open: number) {
  for (let i = open + 1; i < src.tokens.length; i++) if (src.parent[i] === open && src.tokens[i].v === OPEN[src.tokens[open].v]) return i;
  return -1;
}

/* ------------------------------------------------------------------ sửa */

export interface Edit {
  s: number;
  e: number;
  text: string;
  /** Vị trí bắt đầu trong mã đã sửa (sau `apply`). */
  out?: number;
  seq: number;
}

/** Danh sách sửa không chồng nhau trên một bản mã; chèn (s = e) đứng trước sửa bắt đầu cùng chỗ. */
export class Edits {
  readonly list: Edit[] = [];

  /** Thêm một sửa; null nếu nó chồng lên sửa đã có (sửa đó được giữ). */
  add(s: number, e: number, text: string): Edit | null {
    for (const x of this.list) {
      const overlap =
        e > s
          ? x.e > x.s
            ? s < x.e && x.s < e
            : s < x.s && x.s < e
          : x.e > x.s && x.s < s && s < x.e;
      if (overlap) return null;
    }
    const edit = { s, e, text, seq: this.list.length };
    this.list.push(edit);
    return edit;
  }

  get size() {
    return this.list.length;
  }

  apply(code: string): string {
    const sorted = [...this.list].sort((a, b) => a.s - b.s || (a.e - a.s === 0 ? 0 : 1) - (b.e - b.s === 0 ? 0 : 1) || a.seq - b.seq);
    let out = "";
    let at = 0;
    for (const edit of sorted) {
      out += code.slice(at, edit.s);
      edit.out = out.length;
      out += edit.text;
      at = edit.e;
    }
    return out + code.slice(at);
  }
}

/* ------------------------------------------------------------------ chú thích TODO */

export const TODO_TAG = "TODO(yugen 1.0):";

/**
 * Chèn một dòng `// TODO(yugen 1.0): …` (hoặc `{/* … *\/}` khi dòng nằm trong chữ con của JSX) phía trên dòng chứa
 * `offset`, cùng thụt lề. Dòng nằm trong template literal / chuỗi nhiều dòng thì đặt trên dòng mở chuỗi đó. Không chèn
 * lại khi các dòng chú thích ngay phía trên đã có đúng nội dung này (chạy lại lần hai không thêm gì).
 */
export function insertTodo(src: Source, edits: Edits, offset: number, message: string): Edit | null {
  const { code } = src;
  let pos = offset;
  let ls = lineStart(code, pos);
  for (let guard = 0; guard < 50; guard++) {
    const r = regionAt(src, ls);
    if (!r || (r.kind !== "template" && r.kind !== "string")) break;
    pos = r.s;
    ls = lineStart(code, pos);
  }
  const line = code.slice(ls, code.indexOf("\n", ls) === -1 ? code.length : code.indexOf("\n", ls));
  const indent = /^[ \t]*/.exec(line)![0];
  const r = regionAt(src, ls);
  const text = `${TODO_TAG} ${message}`;
  const comment = r?.kind === "text" ? `{/* ${text} */}` : `// ${text}`;
  // Các dòng chú thích liền phía trên.
  for (let end = ls - 1; end > 0; ) {
    const start = lineStart(code, end);
    const above = code.slice(start, end).trim();
    if (!/^(\/\/|\{\/\*|\/\*|\*)/.test(above)) break;
    if (above.includes(text)) return null;
    end = start - 1;
  }
  return edits.add(ls, ls, `${indent}${comment}${src.eol}`);
}
