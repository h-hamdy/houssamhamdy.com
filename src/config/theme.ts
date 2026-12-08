export const themeStorageKey = "houssamhamdy-theme";

// Apply the saved theme before the page is painted.
export const themeInitializationScript = `
  try {
    if (localStorage.getItem(${JSON.stringify(themeStorageKey)}) === "dark") {
      document.documentElement.dataset.theme = "dark";
    }
  } catch {}
`;
