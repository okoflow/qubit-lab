import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import { Rich } from "./rich";

type FormulaProps = {
  // formula lines in the same markup as chapter text: «X<state>|0⟩</state> = <one>|1⟩</one>»
  lines: string[];
  // what to substitute for {names}: numbers in the page language or matrices
  slots?: Record<string, ReactNode> | undefined;
};

// A display formula on its own line within the text. Symbols are the same in every language, so the lines live in the chapter code.
export const Formula = ({ lines, slots = {} }: FormulaProps) => {
  return (
    <div className="formula-block" dir="ltr">
      {lines.map((line) => {
        return (
          <span className="formula-line" key={line}>
            <Rich slots={slots} text={line} />
          </span>
        );
      })}
    </div>
  );
};

type MatrixProps = {
  // table rows top to bottom; one cell per row makes a column of amplitudes
  rows: ReactNode[][];
  // common factor before the bracket, e.g. 1/√2
  factor?: string | undefined;
};

// A gate matrix or a column of amplitudes in parentheses.
export const Matrix = ({ rows, factor }: MatrixProps) => {
  const single = rows.every((row) => {
    return row.length === 1;
  });

  return (
    <span className="matrix-wrap">
      {factor ? <span>{factor}</span> : null}
      <span className={cn("matrix", single && "matrix-column")}>
        {rows.map((row, rowIndex) => {
          return row.map((cell, cellIndex) => {
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: matrix cells are never reordered
              <span className="matrix-cell" key={`${rowIndex}:${cellIndex}`}>
                {cell}
              </span>
            );
          });
        })}
      </span>
    </span>
  );
};
