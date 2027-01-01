"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

function normalizeLanguage(language?: string, title?: string): string {
  const fromTitle = title?.includes(".")
    ? title.split(".").pop()?.toLowerCase()
    : undefined;
  const raw = (language || fromTitle || "").toLowerCase().trim();
  const aliases: Record<string, string> = {
    typescript: "ts",
    javascript: "js",
    bash: "sh",
    zsh: "sh",
    shell: "sh",
    terminal: "sh",
    markdown: "md",
    python: "py",
    rust: "rs",
    golang: "go",
  };
  return aliases[raw] ?? raw;
}

function LanguageIcon({ lang }: { lang: string }) {
  const gradientId = useId();

  switch (lang) {
    case "swift":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 rounded-[4px]"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FA7343" />
              <stop offset="100%" stopColor="#E43B27" />
            </linearGradient>
          </defs>
          <rect width="16" height="16" rx="4" fill={`url(#${gradientId})`} />
          <path
            d="M12.6 10.6c.4-.9.4-2-.1-3.1-.5-1.1-1.5-2.1-2.8-2.8 1.2 1.4 1.6 3.1 1 4.4-.9-.6-2-1.5-3.1-2.6-.5-.5-.9-1-1.3-1.5.5 1 1.3 2.1 2.2 3.1-.8-.4-1.8-1-2.7-1.8-.3-.3-.6-.6-.9-.9.6 1.1 1.5 2.2 2.7 3.1.9.7 1.8 1.1 2.6 1.4-1.2.4-2.7.2-4.1-.4-.8-.4-1.5-.9-2.1-1.5.6 1.1 1.6 2.1 3 2.7 1.6.7 3.3.7 4.6 0 .4.2.9.5 1.2.9.1-.4.1-.7-.2-1Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "ts":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 rounded-[4px]"
        >
          <rect width="16" height="16" rx="4" fill="#3178C6" />
          <text
            x="8"
            y="11.3"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            TS
          </text>
        </svg>
      );
    case "tsx":
    case "jsx":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 rounded-[4px]"
        >
          <rect width="16" height="16" rx="4" fill="#1F242D" />
          <circle cx="8" cy="8" r="1.15" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="0.9">
            <ellipse cx="8" cy="8" rx="4.9" ry="1.9" />
            <ellipse cx="8" cy="8" rx="4.9" ry="1.9" transform="rotate(60 8 8)" />
            <ellipse cx="8" cy="8" rx="4.9" ry="1.9" transform="rotate(120 8 8)" />
          </g>
        </svg>
      );
    case "js":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 rounded-[4px]"
        >
          <rect width="16" height="16" rx="4" fill="#F7DF1E" />
          <text
            x="8.2"
            y="11.3"
            textAnchor="middle"
            fill="#121212"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case "css":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 rounded-[4px]"
        >
          <rect width="16" height="16" rx="4" fill="#663399" />
          <text
            x="8"
            y="10.8"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="6.1"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            CSS
          </text>
        </svg>
      );
    case "html":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 rounded-[4px]"
        >
          <rect width="16" height="16" rx="4" fill="#E34F26" />
          <path
            d="M6.2 5.4L3.8 8l2.4 2.6M9.8 5.4L12.2 8l-2.4 2.6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "json":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 rounded-[4px]"
        >
          <rect width="16" height="16" rx="4" fill="#2A2A2A" />
          <text
            x="8"
            y="10.9"
            textAnchor="middle"
            fill="#E5E5E5"
            fontSize="8"
            fontWeight="600"
            fontFamily="ui-monospace, monospace"
          >
            {"{}"}
          </text>
        </svg>
      );
    case "sh":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 rounded-[4px]"
        >
          <rect width="16" height="16" rx="4" fill="#24292E" />
          <path
            d="M4.2 5.7L6.8 8l-2.6 2.3M8 10.3h3.6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "py":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 rounded-[4px]"
        >
          <rect width="16" height="16" rx="4" fill="#3776AB" />
          <text
            x="8"
            y="11.2"
            textAnchor="middle"
            fill="#FFD43B"
            fontSize="7.4"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            PY
          </text>
        </svg>
      );
    case "rs":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 rounded-[4px]"
        >
          <rect width="16" height="16" rx="4" fill="#CE422B" />
          <text
            x="8"
            y="11.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.2"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            RS
          </text>
        </svg>
      );
    case "go":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 rounded-[4px]"
        >
          <rect width="16" height="16" rx="4" fill="#00ADD8" />
          <text
            x="8"
            y="11.1"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.1"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            GO
          </text>
        </svg>
      );
    case "md":
    case "mdx":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 rounded-[4px]"
        >
          <rect width="16" height="16" rx="4" fill="#24292E" />
          <text
            x="8"
            y="11.1"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="6.8"
            fontWeight="700"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            MD
          </text>
        </svg>
      );
    default:
      return (
        <span
          aria-hidden="true"
          className="inline-flex size-4 shrink-0 items-center justify-center rounded-[4px] bg-background-tertiary text-content-tertiary"
        >
          <svg viewBox="0 0 12 12" className="size-2.5" fill="none">
            <path
              d="M4.3 3.5L1.8 6l2.5 2.5M7.7 3.5L10.2 6L7.7 8.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );
  }
}

function CopyIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className="size-[14px] shrink-0"
    >
      <path
        d="M6.61119 4.66675H10.3056C11.3795 4.66675 12.2501 5.53731 12.2501 6.61119V10.3056C12.2501 11.3795 11.3795 12.2501 10.3056 12.2501H6.61119C5.53731 12.2501 4.66675 11.3795 4.66675 10.3056V6.61119C4.66675 5.53731 5.53731 4.66675 6.61119 4.66675Z"
        stroke="currentColor"
        strokeWidth="1.32288"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.33333 4.66667V3.5C9.33333 3.03587 9.14896 2.59075 8.82077 2.26256C8.49258 1.93437 8.04746 1.75 7.58333 1.75H3.5C3.03587 1.75 2.59075 1.93437 2.26256 2.26256C1.93437 2.59075 1.75 3.03587 1.75 3.5V7.58333C1.75 8.04746 1.93437 8.49258 2.26256 8.82077C2.59075 9.14896 3.03587 9.33333 3.5 9.33333H4.66667"
        stroke="currentColor"
        strokeWidth="1.32288"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className="size-[14px] shrink-0"
    >
      <path
        d="M3 7.5L5.7 10.2L11 4.2"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WritingCodeBlock({
  children,
  language,
  title,
}: {
  children?: ReactNode;
  language?: string;
  title?: string;
}) {
  const preRef = useRef<HTMLPreElement>(null);
  const timeoutRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

  const label = title || language || "code";
  const normalizedLang = normalizeLanguage(language, title);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    const raw = preRef.current?.textContent ?? "";
    const text = raw.replace(/\n$/, "");
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
      timeoutRef.current = null;
    }, 1800);
  }

  return (
    <div className="my-8 lg:-mx-4 lg:w-[calc(100%+32px)]">
      <div className="flex flex-col items-start">
        <div className="flex h-9 w-full items-center justify-between pr-1">
          <div className="relative z-10 flex h-9 items-center gap-[6px] rounded-t-[12px] border border-b-0 border-border-default bg-background-secondary px-3 py-2 after:pointer-events-none after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-background-secondary">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-t-[11px] bg-gradient-to-b from-[oklch(13.44%_0_0_/_0.06)] to-transparent"
            />
            <LanguageIcon lang={normalizedLang} />
            <span className="relative font-[family-name:var(--font-family-body)] text-[12px] leading-[20px] font-normal tracking-normal whitespace-nowrap text-content-tertiary">
              {label}
            </span>
            <svg
              aria-hidden="true"
              width="13"
              height="13"
              viewBox="0 0 13 13"
              fill="none"
              className="pointer-events-none absolute -bottom-px left-full z-10 block size-[13px]"
            >
              <path
                d="M0 0H1A12 12 0 0 0 13 12V13H0V0Z"
                fill="var(--background-secondary)"
              />
              <path
                d="M0.5 0A12.5 12.5 0 0 0 13 12.5"
                stroke="var(--border-default)"
                strokeWidth="1"
              />
            </svg>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "Copied code" : "Copy code"}
            title={copied ? "Copied" : "Copy code"}
            className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[8px] p-1 text-content-tertiary transition-colors duration-150 hover:bg-background-tertiary hover:text-content-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background-brand active:scale-[0.96]"
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
          </button>
        </div>

        <div className="w-full overflow-hidden rounded-tr-[12px] rounded-b-[12px] border border-border-default bg-background-secondary">
          <pre
            ref={preRef}
            className="m-0 overflow-x-auto bg-transparent p-3 font-[family-name:var(--font-mono)] text-[12px] leading-[18px] font-[450] text-content-primary [&_code]:m-0 [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0 [&_code]:[font:inherit] [&_code]:text-inherit [&_code]:shadow-none"
          >
            {children}
          </pre>
        </div>
      </div>
    </div>
  );
}
