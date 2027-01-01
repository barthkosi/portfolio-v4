import { codeToHast } from "shiki";

const CODE_FOREGROUND = "var(--content-primary)";
const CODE_FUNCTION = "var(--code-function)";
const CODE_MUTED = "var(--content-tertiary)";

const barthTheme = {
  name: "barth",
  colors: {
    "editor.background": "transparent",
    "editor.foreground": CODE_FOREGROUND,
  },
  tokenColors: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: CODE_MUTED },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "meta.function-call",
        "entity.name.type",
        "support.type",
        "support.class",
        "entity.other.attribute-name",
        "entity.name.tag.css",
        "entity.other.attribute-name.class.css",
        "entity.other.attribute-name.id.css",
      ],
      settings: { foreground: CODE_FUNCTION },
    },
    {
      scope: [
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

function titleOf(node) {
  const rawMeta = node.data?.meta ?? node.properties?.metastring;
  if (typeof rawMeta !== "string" || !rawMeta.trim()) return undefined;
  const trimmed = rawMeta.trim();
  const keyMatch = trimmed.match(/(?:title|file|filename)=["']([^"']+)["']/i);
  if (keyMatch) return keyMatch[1];
  const bareMatch = trimmed.match(/^([^\s"'=]+)$/);
  return bareMatch ? bareMatch[1] : undefined;
}

async function highlightPre(node) {
  const code = node.children?.find(
    (child) => child.type === "element" && child.tagName === "code",
  );
  if (!code) return;

  const lang = languageOf(code);
  const title = titleOf(code);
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
    ...(title ? { dataTitle: title } : {}),
  };
  code.children = highlightedCode.children ?? [];
  node.properties = {
    ...(node.properties ?? {}),
    dataLanguage: lang,
    ...(title ? { dataTitle: title } : {}),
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
