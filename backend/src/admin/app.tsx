import favicon from "./extensions/ikon1_strapi.png";
export default {
  config: {
    head: {
      favicon: favicon,
    },
    theme: {
      dark: {
        colors: {
          // Primary – silver accent
          primary100: "#e5e6e7",
          primary200: "#cbcdcf",
          primary500: "#b0b3b6",
          primary600: "#696b6d",
          primary700: "#696b6d",

          // Alternative – muted charcoal
          alternative100: "#3c3f40",
          alternative200: "#555553",
          alternative500: "#777875",
          alternative600: "#555553",
          alternative700: "#3c3c3a",

          // Backgrounds and surfaces
          neutral0: "#121517",
          neutral100: "#191c1e",
          neutral150: "#202326",
          neutral200: "#2a2d2f",
          neutral300: "#3c3f40",

          // Text
          neutral500: "#8f9295",
          neutral600: "#b0b3b6",
          neutral700: "#cbcdcf",
          neutral800: "#d9dadb",
          neutral900: "#e5e6e7",
          neutral1000: "#ffffff",

          // Buttons
          buttonPrimary500: "#b0b3b6",
          buttonPrimary600: "#cbcdcf",
          buttonNeutral0: "#191c1e",

        },
      },
    },
  },
  bootstrap() {
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/png";
    link.href = favicon;
    document.head.appendChild(link);
  },
};
