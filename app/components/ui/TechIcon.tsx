import type { ReactNode } from "react";

function IconWrap({ children }: { children: ReactNode }) {
  return (
    <span className="grid h-5 w-5 place-items-center rounded-md bg-bg/40 ring-1 ring-white/10">
      {children}
    </span>
  );
}

export function TechIcon({ name }: { name: string }) {
  const key = name.toLowerCase();

  if (key.includes("laravel")) {
    return (
      <IconWrap>
        <svg viewBox="0 0 24 24" className="h-4 w-4">
          <path
            fill="#E94560"
            d="M4 6.5l5-2.9 5 2.9v5.9l-5 2.9-5-2.9V6.5zm11 0l5-2.9 0 5.9-5 2.9V6.5zM9 14.4l5-2.9 5 2.9-5 2.9-5-2.9z"
            opacity="0.95"
          />
        </svg>
      </IconWrap>
    );
  }

  if (key.includes("mysql")) {
    return (
      <IconWrap>
        <svg viewBox="0 0 24 24" className="h-4 w-4">
          <path
            fill="#3B82F6"
            d="M6.2 16.8c-.4-.7-.6-1.5-.6-2.4 0-2.8 2.6-5.1 6.3-5.1s6.3 2.3 6.3 5.1c0 .9-.2 1.7-.6 2.4-.5-1.7-2.4-3.1-5.7-3.1S6.7 15.1 6.2 16.8z"
          />
          <path
            fill="#F0F0F0"
            d="M8.1 18.5c1.2.7 2.8 1.1 4.4 1.1s3.2-.4 4.4-1.1c-1.1 1.4-2.9 2.3-4.4 2.3s-3.3-.9-4.4-2.3z"
            opacity="0.8"
          />
        </svg>
      </IconWrap>
    );
  }

  if (key.includes("swiftui") || key === "swift") {
    return (
      <IconWrap>
        <svg viewBox="0 0 24 24" className="h-4 w-4">
          <path
            fill="#F97316"
            d="M18.9 4.6c-2.8 2.4-4.3 6.2-4.3 6.2s-3-3.7-6.7-6.1c1.7 3.1 4.4 6.2 6.7 8-2.5 1.7-6.1 2.8-9.4 1.6 3.1 3.7 9.4 4.6 12.7 1.6 1 .8 1.6 1.9 1.6 3.1 1.8-1.7 1.9-5.3-.6-7.5 1.4-2.1 1.4-4.8 0-6.9z"
          />
        </svg>
      </IconWrap>
    );
  }

  if (key === "c#" || key.includes("c#")) {
    return (
      <IconWrap>
        <svg viewBox="0 0 24 24" className="h-4 w-4">
          <path
            fill="#A855F7"
            d="M12 3.2l7.6 4.4v8.8L12 20.8 4.4 16.4V7.6L12 3.2zm-1.3 6.2c-1.9 0-3.4 1.2-3.4 2.6s1.5 2.6 3.4 2.6c.8 0 1.6-.2 2.1-.6l.8 1.1c-.8.6-1.9.9-2.9.9-2.6 0-4.7-1.7-4.7-4s2.1-4 4.7-4c1.1 0 2.1.3 2.9.9l-.8 1.1c-.6-.4-1.3-.6-2.1-.6z"
          />
          <path
            fill="#F0F0F0"
            d="M15.4 10.1h.8v1h1v.7h-1v1h-.8v-1h-1v-.7h1v-1zm2.3 0h.8v1h1v.7h-1v1h-.8v-1h-1v-.7h1v-1z"
            opacity="0.85"
          />
        </svg>
      </IconWrap>
    );
  }

  if (key === "php" || key.includes("php")) {
    return (
      <IconWrap>
        <svg viewBox="0 0 24 24" className="h-4 w-4">
          <path
            fill="#60A5FA"
            d="M12 7c4.1 0 7.4 1.9 7.4 4.3S16.1 15.6 12 15.6 4.6 13.7 4.6 11.3 7.9 7 12 7z"
          />
          <path
            fill="#0D0D0D"
            d="M8.1 12.8h1l.2-1h.7c.7 0 1.2-.4 1.4-1.1.2-.8-.2-1.3-1-1.3H9.1l-1 4.7zm1.6-3.6h.6c.4 0 .6.2.5.6-.1.4-.3.6-.7.6h-.6l.2-1.2zm4.2 3.6h1l.2-1h.7c.7 0 1.2-.4 1.4-1.1.2-.8-.2-1.3-1-1.3h-1.3l-1 4.7zm1.6-3.6h.6c.4 0 .6.2.5.6-.1.4-.3.6-.7.6h-.6l.2-1.2z"
          />
        </svg>
      </IconWrap>
    );
  }

  if (key === "javascript" || key.includes("javascript")) {
    return (
      <IconWrap>
        <svg viewBox="0 0 24 24" className="h-4 w-4">
          <path fill="#FACC15" d="M5 5h14v14H5z" />
          <path
            fill="#0D0D0D"
            d="M12.7 16.8c.4.7 1 .9 1.6.9.7 0 1.2-.4 1.2-1 0-.7-.5-1-1.3-1.3l-.4-.2c-1.2-.5-2-1.1-2-2.4 0-1.2 1-2.2 2.5-2.2 1.1 0 1.9.4 2.4 1.4l-1.3.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1 .9l.4.2c1.4.6 2.2 1.2 2.2 2.6 0 1.5-1.2 2.3-2.8 2.3-1.6 0-2.6-.7-3.1-1.8l1.5-.8z"
            opacity="0.9"
          />
        </svg>
      </IconWrap>
    );
  }

  if (key === "python" || key.includes("python")) {
    return (
      <IconWrap>
        <svg viewBox="0 0 24 24" className="h-4 w-4">
          <path
            fill="#60A5FA"
            d="M12 4c3.5 0 3.3 1.5 3.3 3.3v1.4H10.6C8 8.7 8 10.8 8 10.8s0 2.1 2.6 2.1h4.7c2.6 0 2.6-2.1 2.6-2.1V7.3C17.9 4.9 16.1 4 12 4z"
          />
          <path
            fill="#FACC15"
            d="M12 20c-3.5 0-3.3-1.5-3.3-3.3v-1.4h4.7c2.6 0 2.6-2.1 2.6-2.1s0-2.1-2.6-2.1H8.7c-2.6 0-2.6 2.1-2.6 2.1v3.5C6.1 19.1 7.9 20 12 20z"
          />
        </svg>
      </IconWrap>
    );
  }

  if (key.includes("firebase")) {
    return (
      <IconWrap>
        <svg viewBox="0 0 24 24" className="h-4 w-4">
          <path
            fill="#F59E0B"
            d="M6.2 19.5L12 4l5.8 15.5-5.8 3.3-5.8-3.3z"
          />
        </svg>
      </IconWrap>
    );
  }

  if (key.includes("figma")) {
    return (
      <IconWrap>
        <svg viewBox="0 0 24 24" className="h-4 w-4">
          <path fill="#F24E1E" d="M9 4h3v4H9z" />
          <path fill="#A259FF" d="M12 4h3v4h-3z" />
          <path fill="#1ABCFE" d="M12 8h3v4h-3z" />
          <path fill="#0ACF83" d="M9 8h3v4H9z" />
          <path fill="#FF7262" d="M9 12h3v4H9z" />
        </svg>
      </IconWrap>
    );
  }

  return (
    <IconWrap>
      <svg viewBox="0 0 24 24" className="h-4 w-4">
        <path
          fill="#F0F0F0"
          d="M12 4l7 4v8l-7 4-7-4V8l7-4zm0 3.1L7.7 9.6v4.8L12 16.9l4.3-2.5V9.6L12 7.1z"
          opacity="0.65"
        />
      </svg>
    </IconWrap>
  );
}

