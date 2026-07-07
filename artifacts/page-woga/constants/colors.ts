/**
 * Semantic design tokens for Page Woga.
 *
 * Palette derived from the brand logo: blue -> cyan primary gradient,
 * orange -> red accent gradient. White/light background by default.
 * Dark mode tokens are included but not yet activated from Settings.
 */

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: "#0B1220",
    tint: "#1C6DF2",

    // Core surfaces
    background: "#FFFFFF",
    foreground: "#0B1220",

    // Cards / elevated surfaces
    card: "#F7F9FC",
    cardForeground: "#0B1220",

    // Primary action color (buttons, links, active states) - brand blue
    primary: "#1C6DF2",
    primaryForeground: "#FFFFFF",

    // Secondary / less-emphasis interactive surfaces
    secondary: "#EFF3F9",
    secondaryForeground: "#14213D",

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: "#F0F2F6",
    mutedForeground: "#6B7686",

    // Accent highlights (badges, selected items, focus rings) - brand orange
    accent: "#FF8A1E",
    accentForeground: "#FFFFFF",

    // Destructive actions (delete, error states) - brand red
    destructive: "#EF4056",
    destructiveForeground: "#FFFFFF",

    // Borders and input outlines
    border: "#E4E9F1",
    input: "#E4E9F1",

    // Brand gradient stops
    gradientBlueStart: "#1E5FE0",
    gradientBlueEnd: "#2FC2F0",
    gradientWarmStart: "#FF9C1E",
    gradientWarmEnd: "#EE3B4E",
  },

  dark: {
    text: "#F5F7FB",
    tint: "#3E8CFF",

    background: "#0B0F17",
    foreground: "#F5F7FB",

    card: "#141B26",
    cardForeground: "#F5F7FB",

    primary: "#3E8CFF",
    primaryForeground: "#0B0F17",

    secondary: "#1B2330",
    secondaryForeground: "#F5F7FB",

    muted: "#1B2330",
    mutedForeground: "#8B96A8",

    accent: "#FF9A3D",
    accentForeground: "#0B0F17",

    destructive: "#FF5C72",
    destructiveForeground: "#0B0F17",

    border: "#232C3B",
    input: "#232C3B",

    gradientBlueStart: "#1E5FE0",
    gradientBlueEnd: "#2FC2F0",
    gradientWarmStart: "#FF9C1E",
    gradientWarmEnd: "#EE3B4E",
  },

  // Border radius (in px) - generous, curvy, inspired by the logo's soft rounded forms.
  radius: 20,
};

export default colors;
