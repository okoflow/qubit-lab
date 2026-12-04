import type { BigNumber } from "../lib/doubling";

type BigNumberTextProps = {
  value: BigNumber;
};

// A number with an optional power of ten and words around it: «≈ 1,2 × 10¹⁸», «3 × the age of the Universe».
// The number itself always reads left to right, also inside a Hebrew sentence.
export const BigNumberText = ({ value }: BigNumberTextProps) => {
  return (
    <>
      {value.before}
      <span dir="ltr">
        {value.text}
        {value.exponent === undefined ? null : <sup>{value.exponent}</sup>}
      </span>
      {value.after}
    </>
  );
};
