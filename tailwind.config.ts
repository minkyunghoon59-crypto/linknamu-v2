import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        // 안쪽 위 하이라이트로 유리 모서리를, 살구빛 그림자로 떠 있는 느낌을 낸다.
        glass:
          "inset 0 1px 0 rgb(255 255 255 / 0.8), 0 10px 30px -12px rgb(168 88 48 / 0.28)",
        "glass-dark":
          "inset 0 1px 0 rgb(255 255 255 / 0.1), 0 10px 30px -12px rgb(0 0 0 / 0.5)",
        avatar:
          "0 2px 4px rgb(168 88 48 / 0.14), 0 18px 36px -10px rgb(168 88 48 / 0.4)",
        "avatar-dark":
          "0 2px 4px rgb(0 0 0 / 0.3), 0 18px 36px -10px rgb(0 0 0 / 0.65)",
      },
    },
  },
  plugins: [],
};

export default config;
