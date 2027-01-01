import type { BlogPost } from "@/lib/blog-posts";

type BlogIllustrationProps = Pick<BlogPost, "title" | "icon" | "theme">;

export function BlogIllustration({
  title,
  icon,
  theme,
}: BlogIllustrationProps) {
  return (
    <svg
      aria-label={`${title} featured illustration`}
      className={`blog-illustration theme-${theme}`}
      role="img"
      viewBox="0 0 720 300"
    >
      <rect className="illustration-bg" height="300" rx="26" width="720" />
      <circle className="illustration-orb" cx="622" cy="40" r="118" />
      <circle className="illustration-orb secondary-orb" cx="48" cy="285" r="94" />
      <path
        className="illustration-rays"
        d="m565 54 7 19 19 7-19 7-7 19-7-19-19-7 19-7 7-19Zm-288 161 4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z"
      />
      <rect
        className="illustration-calendar-shadow"
        height="184"
        rx="27"
        width="184"
        x="57"
        y="64"
      />
      <rect
        className="illustration-calendar"
        height="184"
        rx="27"
        width="184"
        x="48"
        y="53"
      />
      <path className="illustration-calendar-top" d="M48 80a27 27 0 0 1 27-27h130a27 27 0 0 1 27 27v18H48V80Z" />
      <path className="illustration-calendar-rings" d="M94 43v28m92-28v28" />
      <text className="illustration-emoji" textAnchor="middle" x="140" y="195">
        {icon}
      </text>
      <rect
        className="illustration-note"
        height="140"
        rx="22"
        width="328"
        x="294"
        y="81"
      />
      <text className="illustration-kicker" x="326" y="126">
        ONLINE AGE CALCULATOR
      </text>
      <path className="illustration-rule" d="M326 145h232" />
      <text className="illustration-label" x="326" y="180">
        CALENDAR DATE GUIDE
      </text>
      <text className="illustration-small" x="326" y="205">
        Clear inputs · useful context
      </text>
    </svg>
  );
}
