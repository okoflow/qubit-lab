import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Rich } from "./rich";

test("colored words become elements with a legend class", () => {
  expect(renderToStaticMarkup(<Rich text="Вот <state>кубит</state> и <b>всё</b>." />)).toBe(
    'Вот <span class="w-state">кубит</span> и <b>всё</b>.'
  );
});

test("inserts are substituted anywhere, including inside a colored word", () => {
  expect(
    renderToStaticMarkup(
      <Rich
        slots={{
          zero: 75,
          tilt: <i>60°</i>,
        }}
        text="{tilt}: <state>{zero}%</state>"
      />
    )
  ).toBe('<span><i>60°</i></span>: <span class="w-state"><span>75</span>%</span>');
});

test("an unknown insert stays visible and a stray closing tag does not break parsing", () => {
  expect(renderToStaticMarkup(<Rich text="a {nope}</b> b" />)).toBe("a <span>{nope}</span> b");
});

test("a formula gets its own class and left-to-right direction", () => {
  expect(renderToStaticMarkup(<Rich text="Это <f><state>|0⟩</state></f>." />)).toBe(
    'Это <span class="formula" dir="ltr"><span class="w-state">|0⟩</span></span>.'
  );
});
