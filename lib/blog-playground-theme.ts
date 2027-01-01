import { themes, type PrismTheme } from "prism-react-renderer";

export const blogPlaygroundEditorSurface =
  themes.nightOwl.plain.backgroundColor ?? "#011627";

/** Night Owl tokens; surface color comes from the editor pane wrapper. */
export const blogPlaygroundPrismTheme: PrismTheme = {
  ...themes.nightOwl,
  plain: {
    ...themes.nightOwl.plain,
    backgroundColor: "transparent",
  },
};