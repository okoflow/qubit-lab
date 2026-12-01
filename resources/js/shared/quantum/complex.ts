// A complex number is a pair [re, im]. No classes: the core works with Float64Array.
export type C = readonly [
  number,
  number,
];
export type Mat2 = readonly [
  C,
  C,
  C,
  C,
]; // [[a, b], [c, d]], row-major
