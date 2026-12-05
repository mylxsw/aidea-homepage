export function SvgSprite() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="g-logo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B2D31" />
          <stop offset="1" stopColor="#0C0D0F" />
        </linearGradient>
        <linearGradient id="g-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".3" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g-claude" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E5946F" />
          <stop offset="1" stopColor="#C25D38" />
        </linearGradient>
        <linearGradient id="g-gpt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22B98F" />
          <stop offset="1" stopColor="#0B7A5C" />
        </linearGradient>
        <linearGradient id="g-gemini" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4E8CF7" />
          <stop offset=".6" stopColor="#8C6CE6" />
          <stop offset="1" stopColor="#D46A86" />
        </linearGradient>
        <linearGradient id="g-grok" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#34353A" />
          <stop offset="1" stopColor="#060607" />
        </linearGradient>
        <linearGradient id="g-deepseek" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6E8AFF" />
          <stop offset="1" stopColor="#3A55E6" />
        </linearGradient>
        <linearGradient id="g-qwen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9182FF" />
          <stop offset="1" stopColor="#5B43E2" />
        </linearGradient>
        <linearGradient id="g-kimi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#30364A" />
          <stop offset="1" stopColor="#0D0F16" />
        </linearGradient>
        <linearGradient id="g-glm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#46A6F7" />
          <stop offset="1" stopColor="#1C5CD2" />
        </linearGradient>
        <linearGradient id="g-doubao" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5CC0FF" />
          <stop offset="1" stopColor="#6F63F2" />
        </linearGradient>
        <linearGradient id="g-minimax" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF6F8E" />
          <stop offset="1" stopColor="#DB2167" />
        </linearGradient>
        <linearGradient id="g-openrouter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7D8594" />
          <stop offset="1" stopColor="#434A57" />
        </linearGradient>
      </defs>
      <symbol id="logo" viewBox="0 0 32 32">
        <rect width="32" height="32" rx="8.5" fill="url(#g-logo)" />
        <rect
          x=".5"
          y=".5"
          width="31"
          height="31"
          rx="8"
          fill="none"
          stroke="#fff"
          strokeOpacity=".14"
        />
        <circle
          cx="15"
          cy="17"
          r="6.2"
          fill="none"
          stroke="#fff"
          strokeWidth="2.4"
        />
        <circle cx="22.2" cy="9.8" r="2.6" fill="#34D399" />
      </symbol>
      <symbol id="m-tile" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="6.5" fill="url(#g-sheen)" />
        <rect
          x=".5"
          y=".5"
          width="23"
          height="23"
          rx="6"
          fill="none"
          stroke="#fff"
          strokeOpacity=".16"
        />
      </symbol>
      <symbol id="m-claude" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="6.5" fill="url(#g-claude)" />
        <use href="#m-tile" />
        <path
          d="M12 6v12M6 12h12M7.76 7.76l8.48 8.48M16.24 7.76l-8.48 8.48"
          fill="none"
          stroke="#fff"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </symbol>
      <symbol id="m-gpt" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="6.5" fill="url(#g-gpt)" />
        <use href="#m-tile" />
        <g fill="none" stroke="#fff" strokeWidth="1.5">
          <rect x="9.4" y="5.4" width="5.2" height="13.2" rx="2.6" />
          <rect
            x="9.4"
            y="5.4"
            width="5.2"
            height="13.2"
            rx="2.6"
            transform="rotate(60 12 12)"
          />
          <rect
            x="9.4"
            y="5.4"
            width="5.2"
            height="13.2"
            rx="2.6"
            transform="rotate(-60 12 12)"
          />
        </g>
      </symbol>
      <symbol id="m-gemini" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="6.5" fill="url(#g-gemini)" />
        <use href="#m-tile" />
        <path
          d="M12 4.8c.5 3.8 3.4 6.7 7.2 7.2-3.8.5-6.7 3.4-7.2 7.2-.5-3.8-3.4-6.7-7.2-7.2 3.8-.5 6.7-3.4 7.2-7.2z"
          fill="#fff"
        />
      </symbol>
      <symbol id="m-grok" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="6.5" fill="url(#g-grok)" />
        <use href="#m-tile" />
        <g fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round">
          <circle cx="12" cy="12" r="5" />
          <path d="M6.3 17.7L17.7 6.3" />
        </g>
      </symbol>
      <symbol id="m-deepseek" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="6.5" fill="url(#g-deepseek)" />
        <use href="#m-tile" />
        <path
          d="M5.6 10c1.6-1.8 3.2-1.8 4.3 0s2.7 1.8 4.3 0 2.7-1.8 4.3 0M5.6 14.6c1.6-1.8 3.2-1.8 4.3 0s2.7 1.8 4.3 0 2.7-1.8 4.3 0"
          fill="none"
          stroke="#fff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </symbol>
      <symbol id="m-qwen" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="6.5" fill="url(#g-qwen)" />
        <use href="#m-tile" />
        <path
          d="M12 5.4l5.7 3.3v6.6L12 18.6l-5.7-3.3V8.7zM12 12l5.7-3.3M12 12v6.6M12 12L6.3 8.7"
          fill="none"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol id="m-kimi" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="6.5" fill="url(#g-kimi)" />
        <use href="#m-tile" />
        <path
          d="M13.6 6.1a6.2 6.2 0 1 0 4.6 10.4 5 5 0 0 1-4.6-10.4z"
          fill="#fff"
        />
        <circle cx="17.2" cy="7.3" r="1.5" fill="#7CB7FF" />
      </symbol>
      <symbol id="m-glm" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="6.5" fill="url(#g-glm)" />
        <use href="#m-tile" />
        <path
          d="M7 7.2h10L7 16.8h10M9.8 12h4.4"
          fill="none"
          stroke="#fff"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol id="m-doubao" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="6.5" fill="url(#g-doubao)" />
        <use href="#m-tile" />
        <circle cx="8" cy="15.6" r="2.5" fill="#fff" fillOpacity=".72" />
        <circle cx="12" cy="12" r="2.8" fill="#fff" />
        <circle cx="16" cy="8.4" r="2.5" fill="#fff" fillOpacity=".72" />
      </symbol>
      <symbol id="m-minimax" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="6.5" fill="url(#g-minimax)" />
        <use href="#m-tile" />
        <path
          d="M6.5 10.6v2.8M9.25 8.2v7.6M12 5.8v12.4M14.75 8.6v6.8M17.5 10.6v2.8"
          fill="none"
          stroke="#fff"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </symbol>
      <symbol id="m-openrouter" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="6.5" fill="url(#g-openrouter)" />
        <use href="#m-tile" />
        <path
          d="M5.5 12h3.4c2.1 0 2.6-4.3 5.1-4.3h3.6M8.9 12c2.1 0 2.6 4.3 5.1 4.3h3.6M15.9 5.8l1.9 1.9-1.9 1.9M15.9 14.4l1.9 1.9-1.9 1.9"
          fill="none"
          stroke="#fff"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol id="m-custom" viewBox="0 0 24 24">
        <rect
          x=".75"
          y=".75"
          width="22.5"
          height="22.5"
          rx="6"
          fill="none"
          stroke="currentColor"
          strokeOpacity=".5"
          strokeDasharray="2.4 2.2"
        />
        <path
          d="M10 7.8c-1.2 0-1.7.6-1.7 1.6v.9c0 .9-.5 1.6-1.4 1.7.9.1 1.4.8 1.4 1.7v.9c0 1 .5 1.6 1.7 1.6M14 7.8c1.2 0 1.7.6 1.7 1.6v.9c0 .9.5 1.6 1.4 1.7-.9.1-1.4.8-1.4 1.7v.9c0 1-.5 1.6-1.7 1.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </symbol>
      <symbol id="i-chev" viewBox="0 0 24 24">
        <path d="M6 9l6 6 6-6" />
      </symbol>
      <symbol id="i-check" viewBox="0 0 24 24">
        <path d="M20 6.5L9.5 17 4 11.5" />
      </symbol>
      <symbol id="i-plus" viewBox="0 0 24 24">
        <path d="M12 5v14M5 12h14" />
      </symbol>
      <symbol id="i-up" viewBox="0 0 24 24">
        <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" />
      </symbol>
      <symbol id="i-ext" viewBox="0 0 24 24">
        <path d="M7 17L17 7M8.5 7H17v8.5" />
      </symbol>
      <symbol id="i-down" viewBox="0 0 24 24">
        <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
      </symbol>
      <symbol id="i-copy" viewBox="0 0 24 24">
        <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5" />
        <path d="M15.5 8.5V6.5A2.5 2.5 0 0 0 13 4H6.5A2.5 2.5 0 0 0 4 6.5V13a2.5 2.5 0 0 0 2.5 2.5h2" />
      </symbol>
      <symbol id="i-chat" viewBox="0 0 24 24">
        <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H9.5L4 20.5z" />
      </symbol>
      <symbol id="i-memory" viewBox="0 0 24 24">
        <path d="M3.8 12a8.2 8.2 0 1 0 2.4-5.8L3.8 8.6M3.8 4v4.6h4.6M12 7.8V12l3 1.8" />
      </symbol>
      <symbol id="i-tool" viewBox="0 0 24 24">
        <path d="M14.6 6.2a4 4 0 0 0-5.2 5.1l-5 5a1.9 1.9 0 0 0 2.7 2.7l5-5a4 4 0 0 0 5.1-5.2l-2.5 2.5-2.4-.6-.6-2.4z" />
      </symbol>
      <symbol id="i-role" viewBox="0 0 24 24">
        <circle cx="12" cy="8.5" r="3.5" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </symbol>
      <symbol id="i-compose" viewBox="0 0 24 24">
        <path d="M11.5 4.5h-5a2.5 2.5 0 0 0-2.5 2.5v10.5A2.5 2.5 0 0 0 6.5 20H17a2.5 2.5 0 0 0 2.5-2.5v-5M17.6 3.9a2 2 0 0 1 2.9 2.9L13 14.3l-3.8.9.9-3.8z" />
      </symbol>
      <symbol id="i-sidebar" viewBox="0 0 24 24">
        <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
        <path d="M9.5 4.5v15" />
      </symbol>
      <symbol id="i-sliders" viewBox="0 0 24 24">
        <path d="M4 7.5h9M17 7.5h3M4 16.5h3M11 16.5h9" />
        <circle cx="15" cy="7.5" r="2" />
        <circle cx="9" cy="16.5" r="2" />
      </symbol>
      <symbol id="i-share" viewBox="0 0 24 24">
        <path d="M12 14.5V4M8 7.5l4-3.5 4 3.5M6 12v6.5A1.5 1.5 0 0 0 7.5 20h9a1.5 1.5 0 0 0 1.5-1.5V12" />
      </symbol>
      <symbol id="i-more" viewBox="0 0 24 24">
        <circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none" />
      </symbol>
      <symbol id="i-atom" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.6"
          transform="rotate(-60 12 12)"
        />
      </symbol>
      <symbol id="i-globe" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5s-1.1 6.1-3.4 8.5c-2.3-2.4-3.4-5.2-3.4-8.5s1.1-6.1 3.4-8.5z" />
      </symbol>
      <symbol id="i-mic" viewBox="0 0 24 24">
        <rect x="9" y="3.5" width="6" height="11" rx="3" />
        <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5" />
      </symbol>
      <symbol id="i-cal" viewBox="0 0 24 24">
        <rect x="4" y="5" width="16" height="15" rx="3" />
        <path d="M4 10h16M8.5 3v4M15.5 3v4" />
      </symbol>
      <symbol id="i-fsearch" viewBox="0 0 24 24">
        <path d="M11 20.5H7A2.5 2.5 0 0 1 4.5 18V6A2.5 2.5 0 0 1 7 3.5h6.5l5 5V11M13.5 3.5v5h5" />
        <circle cx="16.5" cy="16" r="2.8" />
        <path d="M18.6 18.1l2 2" />
      </symbol>
      <symbol id="i-doc" viewBox="0 0 24 24">
        <path d="M14 3.5H7A2.5 2.5 0 0 0 4.5 6v12A2.5 2.5 0 0 0 7 20.5h10a2.5 2.5 0 0 0 2.5-2.5V9zM14 3.5V9h5.5M8.5 13h7M8.5 16.5h4.5" />
      </symbol>
      <symbol id="i-sparkle" viewBox="0 0 24 24">
        <path d="M12 3.5l1.9 5.1a2 2 0 0 0 1.2 1.2l5.1 1.9-5.1 1.9a2 2 0 0 0-1.2 1.2L12 19.9l-1.9-5.1a2 2 0 0 0-1.2-1.2l-5.1-1.9 5.1-1.9a2 2 0 0 0 1.2-1.2z" />
      </symbol>
      <symbol id="i-plane" viewBox="0 0 24 24">
        <path d="M10.2 13.8L4 11.6l1.4-1.4 6.6.6 4.2-4.2a1.9 1.9 0 0 1 2.7 2.7L14.7 13.5l.6 6.6-1.4 1.4-2.2-6.2-3 3v2.2l-1 1-1.2-2.8L3.7 17.5l1-1H7z" />
      </symbol>
      <symbol id="i-bed" viewBox="0 0 24 24">
        <path d="M3.5 18.5v-12M3.5 14h17v4.5M20.5 14v-1.5a3 3 0 0 0-3-3h-6.5V14" />
        <circle cx="7.2" cy="11.2" r="1.7" />
      </symbol>
      <symbol id="i-mail" viewBox="0 0 24 24">
        <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
        <path d="M4.5 7.5l7.5 5.5 7.5-5.5" />
      </symbol>
      <symbol id="i-pencil" viewBox="0 0 24 24">
        <path d="M14.5 6.5l3 3M4.5 19.5l.9-3.8L15.9 5.2a2.1 2.1 0 0 1 3 3L8.3 18.6z" />
      </symbol>
      <symbol id="i-trash" viewBox="0 0 24 24">
        <path d="M4.5 7h15M9.5 7V5.2c0-.7.5-1.2 1.2-1.2h2.6c.7 0 1.2.5 1.2 1.2V7M6.5 7l.8 11.3a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9L17.5 7" />
      </symbol>
      <symbol id="i-undo" viewBox="0 0 24 24">
        <path d="M9 14L4.5 9.5 9 5M4.5 9.5H14a5.5 5.5 0 0 1 0 11h-3" />
      </symbol>
      <symbol id="i-monitor" viewBox="0 0 24 24">
        <rect x="3" y="4" width="18" height="12.5" rx="2.5" />
        <path d="M8.5 20.5h7M12 16.5v4" />
      </symbol>
      <symbol id="i-phone" viewBox="0 0 24 24">
        <rect x="6.5" y="2.5" width="11" height="19" rx="3" />
        <path d="M10.5 18.5h3" />
      </symbol>
      <symbol id="i-menu" viewBox="0 0 24 24">
        <path d="M4 8h16M4 16h10" />
      </symbol>
      <symbol id="i-sun" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </symbol>
      <symbol id="i-moon" viewBox="0 0 24 24">
        <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.8 7.8 0 1 0 10 10z" />
      </symbol>
      <symbol id="i-pen" viewBox="0 0 24 24">
        <path d="M12 19.5h8M15.8 4.7a2.1 2.1 0 0 1 3 3L8 18.5l-4 1 1-4z" />
      </symbol>
      <symbol id="i-code" viewBox="0 0 24 24">
        <path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14" />
      </symbol>
      <symbol id="i-voice" viewBox="0 0 24 24">
        <path d="M4.5 12a7.5 7.5 0 1 1 3.3 6.2L4 19.5l1.3-3.6A7.5 7.5 0 0 1 4.5 12zM9.5 10.5v3M12 9v6M14.5 10.5v3" />
      </symbol>
      <symbol id="i-scale" viewBox="0 0 24 24">
        <path d="M12 4v16M8 20h8M5 7.5h14M5 7.5l-2.5 6a2.6 2.6 0 0 0 5 0zM19 7.5l-2.5 6a2.6 2.6 0 0 0 5 0z" />
      </symbol>
      <symbol id="i-github" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          stroke="none"
          d="M12 .8C5.8.8.8 5.8.8 12c0 4.9 3.2 9.1 7.7 10.6.6.1.8-.2.8-.5v-1.9c-3.1.7-3.8-1.5-3.8-1.5-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.4.1-3 0 0 .9-.3 3.1 1.2a10.6 10.6 0 0 1 5.6 0c2.1-1.5 3.1-1.2 3.1-1.2.6 1.6.2 2.7.1 3 .7.8 1.2 1.8 1.2 3 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2.1v3.1c0 .3.2.7.8.5 4.5-1.5 7.7-5.7 7.7-10.6C23.2 5.8 18.2.8 12 .8z"
        />
      </symbol>
      <symbol id="i-apple" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          stroke="none"
          d="M16.4 12.7c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.2.8c1.3 0 2.1-1.2 2.9-2.4.9-1.3 1.3-2.7 1.3-2.8 0 0-2.4-1-2.4-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"
        />
      </symbol>
      <symbol id="i-win" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          stroke="none"
          d="M3.5 5.3l7-1v7.2h-7zM11.6 4.1l8.9-1.3v8.7h-8.9zM3.5 12.5h7v7.2l-7-1zM11.6 12.5h8.9v8.7l-8.9-1.3z"
        />
      </symbol>
      <symbol id="i-android" viewBox="0 0 24 24">
        <path
          fill="currentColor"
          stroke="none"
          fillRule="evenodd"
          d="M4 17.5a8 8 0 0 1 16 0zM8.1 14.2a1 1 0 1 0 2 0a1 1 0 1 0-2 0zM13.9 14.2a1 1 0 1 0 2 0a1 1 0 1 0-2 0z"
        />
        <path d="M7.2 7.6l1.5 2.6M16.8 7.6l-1.5 2.6" />
      </symbol>
      <symbol id="i-arrow" viewBox="0 0 64 64">
        <path d="M10 58C14 34 28 18 52 12M40 8l12 4-5 11" />
      </symbol>
    </svg>
  );
}
