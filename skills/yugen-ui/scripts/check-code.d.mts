export interface Problem {
  line: number;
  rule: string;
  message: string;
  level: "error" | "warning";
}

/** Problems in one source file, sorted by line. */
export function checkSource(source: string): Problem[];
