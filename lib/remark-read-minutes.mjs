function countReadMinutes(source) {
  const body = source.replace(/^---[\s\S]*?---/, " ");
  const words = body
    .replace(/<[^>]+>/g, " ")
    .replace(/[`*_>#|[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export default function remarkReadMinutes() {
  return function transformer(tree, file) {
    const yaml = tree.children?.find((node) => node.type === "yaml");
    if (!yaml || typeof yaml.value !== "string") return;
    if (/^readMinutes:/m.test(yaml.value)) return;
    const minutes = countReadMinutes(String(file.value ?? ""));
    yaml.value = `${yaml.value.trimEnd()}\nreadMinutes: ${minutes}`;
  };
}
