import type { ReactNode } from "react";

const CLASSES: Record<string, string> = {
  state: "w-state",
  one: "w-one",
  action: "w-action",
};

type Node =
  | string
  | {
      tag: string;
      children: Node[];
    }
  | {
      slot: string;
    };

const TOKEN = /<(\/?)(state|one|action|b|f)>|\{(\w+)\}/g;

// Parses a translation string into a tree: semantic color tags, <b>, <f> formulas and slots for live inserts.
const parse = (text: string): Node[] => {
  const root: Node[] = [];
  const stack: Node[][] = [
    root,
  ];
  let cursor = 0;

  for (const match of text.matchAll(TOKEN)) {
    const [token, closing, tag, slot] = match;
    const target = stack.at(-1) ?? root;

    if (match.index > cursor) {
      target.push(text.slice(cursor, match.index));
    }

    cursor = match.index + token.length;

    if (slot) {
      target.push({
        slot,
      });
    } else if (closing) {
      if (stack.length > 1) {
        stack.pop();
      }
    } else if (tag) {
      const children: Node[] = [];

      target.push({
        tag,
        children,
      });
      stack.push(children);
    }
  }

  if (cursor < text.length) {
    root.push(text.slice(cursor));
  }

  return root;
};

const render = (nodes: Node[], slots: Record<string, ReactNode>): ReactNode[] => {
  return nodes.map((node, index) => {
    if (typeof node === "string") {
      return node;
    }

    if ("slot" in node) {
      // biome-ignore lint/suspicious/noArrayIndexKey: nodes of a translation string are never reordered
      return <span key={index}>{slots[node.slot] ?? `{${node.slot}}`}</span>;
    }

    if (node.tag === "b") {
      // biome-ignore lint/suspicious/noArrayIndexKey: nodes of a translation string are never reordered
      return <b key={index}>{render(node.children, slots)}</b>;
    }

    if (node.tag === "f") {
      return (
        // a formula always reads left to right, even in Hebrew text
        // biome-ignore lint/suspicious/noArrayIndexKey: nodes of a translation string are never reordered
        <span className="formula" dir="ltr" key={index}>
          {render(node.children, slots)}
        </span>
      );
    }

    return (
      // biome-ignore lint/suspicious/noArrayIndexKey: nodes of a translation string are never reordered
      <span className={CLASSES[node.tag]} key={index}>
        {render(node.children, slots)}
      </span>
    );
  });
};

type RichProps = {
  // translation string, e.g. «<state>The qubit</state> is tilted by {tilt}»
  text: string;
  // what to substitute for {names}: numbers, words or live elements
  slots?: Record<string, ReactNode>;
};

// Chapter text with color-coded legend words and live inserts. The markup is the same for every language;
// each translation chooses its own order of words and inserts.
export const Rich = ({ text, slots = {} }: RichProps) => {
  return <>{render(parse(text), slots)}</>;
};
