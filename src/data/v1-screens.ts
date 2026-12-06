import type { Screenshot } from "../components/ScreenPicture";
import light560avif from "../assets/screens/v1-light-560.avif";
import light560webp from "../assets/screens/v1-light-560.webp";
import light1011avif from "../assets/screens/v1-light-1011.avif";
import light1011webp from "../assets/screens/v1-light-1011.webp";
import dark560avif from "../assets/screens/v1-dark-560.avif";
import dark560webp from "../assets/screens/v1-dark-560.webp";
import dark1011avif from "../assets/screens/v1-dark-1011.avif";
import dark1011webp from "../assets/screens/v1-dark-1011.webp";

export const screens: Screenshot[] = [
  {
    label: "亮色",
    alt: "AIdea V1.0 亮色主题九屏截图",
    width: 1011,
    height: 1801,
    sources: [
      { width: 560, avif: light560avif, webp: light560webp },
      { width: 1011, avif: light1011avif, webp: light1011webp },
    ],
  },
  {
    label: "暗色",
    alt: "AIdea V1.0 暗色主题九屏截图",
    width: 1011,
    height: 1801,
    sources: [
      { width: 560, avif: dark560avif, webp: dark560webp },
      { width: 1011, avif: dark1011avif, webp: dark1011webp },
    ],
  },
];
