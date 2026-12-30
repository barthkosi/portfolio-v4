import { codeToHast } from "shiki";

const CODE_FOREGROUND = "oklch(17.764% 0 0)";

const barthTheme = {
  name: "barth",
  colors: {
    "editor.background": "transparent",
    "editor.foreground": CODE_FOREGROUND,
  },
  tokenColors: [
    {
      scope: [
        "comment",
        "punctuation",
        "keyword",
        "string",
        "constant",
        "entity",
        "support",
        "variable",
        "storage",
      ],
      settings: { foreground: CODE_FOREGROUND },
    },
  ],
};

function textContent(node) {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textContent).join("");
}

function languageOf(node) {
  const className = node.properties?.className;
  const classes = Array.isArray(className)
    ? className.map(String)
    : typeof className === "string"
      ? className.split(/\s+/)
      : [];
  const match = classes.find((name) => name.startsWith("language-"));
  return match ? match.slice("language-".length) : "text";
}

async function highlightPre(node) {
  const code = node.children?.find(
    (child) => child.type === "element" && child.tagName === "code",
  );
  if (!code) return;

  const lang = languageOf(code);
  const source = textContent(code).replace(/\n$/, "");
  let hast;
  try {
    hast = await codeToHast(source, { lang, theme: barthTheme });
  } catch {
    hast = await codeToHast(source, { lang: "text", theme: barthTheme });
  }

  const highlightedPre =
    hast.tagName === "pre"
      ? hast
      : hast.children?.find((child) => child.tagName === "pre");
  const highlightedCode = highlightedPre?.children?.find(
    (child) => child.tagName === "code",
  );
  if (!highlightedCode) return;

  code.properties = {
    ...(code.properties ?? {}),
    className: ["shiki"],
    dataLanguage: lang,
  };
  code.children = highlightedCode.children ?? [];
  node.properties = {
    ...(node.properties ?? {}),
    dataLanguage: lang,
  };
}

async function walk(node) {
  if (node.type === "element" && node.tagName === "pre") {
    await highlightPre(node);
    return;
  }
  for (const child of node.children ?? []) {
    await walk(child);
  }
}

export default function rehypeHighlight() {
  return async function transformer(tree) {
    await walk(tree);
  };
}
