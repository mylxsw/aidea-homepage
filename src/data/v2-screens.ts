import type { Screenshot } from "../components/ScreenPicture";
import macos800avif from "../assets/screens/v2-macos-800.avif";
import macos800webp from "../assets/screens/v2-macos-800.webp";
import macos1600avif from "../assets/screens/v2-macos-1600.avif";
import macos1600webp from "../assets/screens/v2-macos-1600.webp";
import windows800avif from "../assets/screens/v2-windows-800.avif";
import windows800webp from "../assets/screens/v2-windows-800.webp";
import windows1600avif from "../assets/screens/v2-windows-1600.avif";
import windows1600webp from "../assets/screens/v2-windows-1600.webp";
import mobile1080avif from "../assets/screens/v2-mobile-1080.avif";
import mobile1080webp from "../assets/screens/v2-mobile-1080.webp";

export const screens: Screenshot[] = [
  {
    label: "macOS",
    alt: "AIdea V2.0 macOS端实机截图",
    width: 1600,
    height: 1434,
    sources: [
      { width: 800, avif: macos800avif, webp: macos800webp },
      { width: 1600, avif: macos1600avif, webp: macos1600webp },
    ],
  },
  {
    label: "Windows",
    alt: "AIdea V2.0 Windows端实机截图",
    width: 1600,
    height: 1412,
    sources: [
      { width: 800, avif: windows800avif, webp: windows800webp },
      { width: 1600, avif: windows1600avif, webp: windows1600webp },
    ],
  },
  {
    label: "移动端",
    alt: "AIdea V2.0 移动端实机截图",
    width: 1080,
    height: 2400,
    sources: [{ width: 1080, avif: mobile1080avif, webp: mobile1080webp }],
  },
];
