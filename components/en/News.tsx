
"use client";

import { useEffect, useState } from "react";

type NewsItem = {
  date: string;
  category: "Important" | "Admissions" | "School Events";
  title: string;
  href?: string;
  action?: "pdf" | "photos";
  isNew?: boolean;
};

const newsItems: NewsItem[] = [
  {
    date: "2026.08.01",
    category: "Important",
    title: "Notice of Long-Term School Holidays",
    href: "/chokikikan.pdf",
    action: "pdf",
  },
  {
    date: "2026.11.20",
    category: "Admissions",
    title:
      "We Are Accepting Preliminary Consultations for April 2028 Admission Applications",
  },
  {
    date: "2026.11.20",
    category: "Admissions",
    title:
      "Applications for Certificates of Eligibility for April 2027 Admission Have Been Successfully Submitted",
  },
  {
    date: "2026.10.13",
    category: "School Events",
    title: "We Held a Sports Festival",
    href: "https://www.facebook.com/media/set/?set=a.1702560451447283&type=3",
    action: "photos",
  },
  {
    date: "2026.07.16",
    category: "School Events",
    title: "We Held a BBQ Event",
    href: "https://www.facebook.com/media/set/?set=a.1622945279408801&type=3",
    action: "photos",
  },
  {
    date: "2026.05.20",
    category: "School Events",
    title: "We Held the Entrance Ceremony for April 2026 Students",
    href: "https://www.facebook.com/media/set/?set=a.1573882340981762&type=3",
    action: "photos",
  },
];

function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function NewYearDecoration() {
  return (
    <svg
      viewBox="0 0 160 110"
      fill="none"
      className="h-[78px] w-[110px] sm:h-[92px] sm:w-[140px]"
      aria-hidden="true"
    >
      {/* ANIMATION STYLES */}
      <style>{`
        @keyframes niflsFanSway {
          0%, 100% {
            transform: rotate(-4deg);
          }
          50% {
            transform: rotate(4deg);
          }
        }

        @keyframes niflsSunGlow {
          0%, 100% {
            opacity: 0.85;
            transform: scale(0.98);
          }
          50% {
            opacity: 1;
            transform: scale(1.04);
          }
        }

        @keyframes niflsFlowerSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes niflsSparkle {
          0%, 100% {
            opacity: 0.35;
          }
          50% {
            opacity: 1;
          }
        }

        .nifls-newyear-fan {
          transform-origin: 68px 103px;
          animation: niflsFanSway 4.5s ease-in-out infinite;
        }

        .nifls-newyear-sun {
          transform-origin: 104px 32px;
          animation: niflsSunGlow 4s ease-in-out infinite;
        }

        .nifls-newyear-flower {
          transform-origin: 0px 0px;
          animation: niflsFlowerSpin 16s linear infinite;
        }

        .nifls-newyear-sparkle {
          animation: niflsSparkle 3s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .nifls-newyear-fan,
          .nifls-newyear-sun,
          .nifls-newyear-flower,
          .nifls-newyear-sparkle {
            animation: none !important;
          }
        }
      `}</style>

      {/* JAPANESE RED SUN */}
      <circle
        cx="104"
        cy="32"
        r="25"
        fill="#B82D3C"
        opacity="0.94"
        className="nifls-newyear-sun"
      />

      {/* DECORATIVE GOLDEN CLOUDS */}
      <path
        d="M9 22H43M19 27H53M117 68H151M128 74H156"
        stroke="#C7A15A"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* ANIMATED TRADITIONAL JAPANESE FAN */}
      <g className="nifls-newyear-fan">
        <path
          d="M17 57 Q68 -1 119 57 L68 103 Z"
          fill="#F5D78C"
          stroke="#B58A39"
          strokeWidth="1.6"
        />

        <path
          d="M17 57 Q68 -1 119 57"
          stroke="#A87A2A"
          strokeWidth="2.5"
        />

        <path
          d="M28 47L68 103
             M40 38L68 103
             M54 32L68 103
             M68 30L68 103
             M82 32L68 103
             M96 38L68 103
             M108 47L68 103"
          stroke="#B58A39"
          strokeWidth="1.2"
        />

        <path
          d="M29 68 Q68 24 107 68"
          stroke="#FFF4D4"
          strokeWidth="2"
        />

        <circle
          cx="68"
          cy="103"
          r="3.5"
          fill="#A72C36"
        />
      </g>

      {/* ANIMATED PLUM BLOSSOM */}
      <g transform="translate(136 16)">
        <g className="nifls-newyear-flower">
          <circle
            cx="0"
            cy="-5"
            r="4.5"
            fill="#D89A9A"
          />
          <circle
            cx="5"
            cy="-1"
            r="4.5"
            fill="#D89A9A"
          />
          <circle
            cx="3"
            cy="5"
            r="4.5"
            fill="#D89A9A"
          />
          <circle
            cx="-3"
            cy="5"
            r="4.5"
            fill="#D89A9A"
          />
          <circle
            cx="-5"
            cy="-1"
            r="4.5"
            fill="#D89A9A"
          />
          <circle
            cx="0"
            cy="0"
            r="2.5"
            fill="#B58A39"
          />
        </g>
      </g>

      {/* GOLDEN SPARKLES */}
      <circle
        cx="18"
        cy="84"
        r="2"
        fill="#D4AC55"
        className="nifls-newyear-sparkle"
        style={{ animationDelay: "0s" }}
      />

      <circle
        cx="137"
        cy="91"
        r="2.5"
        fill="#D4AC55"
        className="nifls-newyear-sparkle"
        style={{ animationDelay: "0.8s" }}
      />

      <circle
        cx="148"
        cy="49"
        r="1.8"
        fill="#D4AC55"
        className="nifls-newyear-sparkle"
        style={{ animationDelay: "1.6s" }}
      />
    </svg>
  );
}

function NewYearNotice({ festive }: { festive: boolean }) {
  return (
    <div
      className={
        festive
          ? "relative isolate flex min-h-[112px] shrink-0 items-center overflow-hidden border-b border-[#EAD9B5] bg-gradient-to-r from-[#FFFAEE] via-[#FFF7E5] to-[#F9EACB] px-4 py-3 sm:px-6"
          : "relative flex min-h-[62px] shrink-0 items-center border-b border-[#E5ECF3] bg-[#F8FAFD] px-4 py-3 sm:px-6"
      }
    >
      {festive && (
        <>
          <span className="absolute inset-y-0 left-0 w-[4px] bg-[#C49A42]" />

          <div className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full border border-[#D7B46D]/25" />

          <div className="pointer-events-none absolute -bottom-20 right-20 h-44 w-44 rounded-full border border-[#D7B46D]/20" />
        </>
      )}

      <div className="relative z-10 flex w-full min-w-0 items-center gap-3 lg:gap-5">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[11px] font-bold tabular-nums text-[#786348]">
              2026.12.25
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#F4E3B4] px-2.5 py-1 text-[10px] font-black text-[#94651A]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#C49A42]" />
              Important
            </span>

            {festive && (
              <span className="rounded-[4px] bg-[#B82D3C] px-1.5 py-0.5 text-[9px] font-black tracking-wide text-white">
                NEW
              </span>
            )}

            <h3
              className={`text-[13px] font-black sm:text-[15px] ${
                festive ? "text-[#A12828]" : "text-[#07366F]"
              }`}
            >
              Year-End and New Year Holiday Notice
            </h3>
          </div>

          <p
            className={`mt-1.5 text-[13px] font-black leading-relaxed tracking-[0.02em] sm:text-[16px] ${
              festive ? "text-[#A12828]" : "text-[#113A68]"
            }`}
          >
            December 29, 2026 (Tue)
            <span className="mx-1.5 text-[#B58A39]">–</span>
            January 3, 2027 (Sun)
          </p>

          {festive && (
            <div className="mt-1 text-[10px] font-medium leading-[1.8] text-[#786348] sm:text-[11px]">
              <p>
                Thank you for your continued support throughout this year.
                We look forward to your support in the coming year.
              </p>

              <p>
                Wishing you all a happy and prosperous New Year!
              </p>
            </div>
          )}
        </div>

        {festive && (
          <div className="pointer-events-none hidden shrink-0 sm:block">
            <NewYearDecoration />
          </div>
        )}
      </div>
    </div>
  );
}

export default function News() {
  const [festive, setFestive] = useState(true);

  useEffect(() => {
    const updateTheme = () => {
      const endDate = new Date("2027-01-04T00:00:00+09:00");
      setFestive(Date.now() < endDate.getTime());
    };

    updateTheme();

    const timer = window.setInterval(updateTheme, 60000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="news"
      className="relative bg-[#F4F8FC] px-5 py-7 sm:px-8 lg:px-12 lg:py-9"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* SECTION HEADING */}
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-7 bg-[#EFB62E]" />

              <span className="text-[9px] font-black tracking-[0.25em] text-[#0B72B2]">
                NEWS & UPDATES
              </span>
            </div>

            <h2 className="mt-1.5 text-[25px] font-black tracking-[0.04em] text-[#07366F] sm:text-[29px]">
              Latest News
            </h2>
          </div>

          <div className="hidden items-center gap-1.5 pb-1 sm:flex">
            <span className="h-[3px] w-10 rounded-full bg-[#07366F]" />
            <span className="h-[3px] w-5 rounded-full bg-[#18BBD6]" />
            <span className="h-[3px] w-3 rounded-full bg-[#EFB62E]" />
          </div>
        </div>

        {/* NEWS PANEL */}
        <div className="overflow-hidden rounded-[15px] border border-[#D5E2EF] bg-white shadow-[0_7px_22px_rgba(7,54,111,.06)]">

          {/* TOP ACCENT */}
          <div className="flex h-[4px] w-full">
            <span className="w-[78%] bg-[#07366F]" />
            <span className="w-[16%] bg-[#18BBD6]" />
            <span className="flex-1 bg-[#EFB62E]" />
          </div>

          {/* ALL NEWS INSIDE ONE SCROLLABLE AREA */}
          <div
            tabIndex={0}
            role="region"
            aria-label="News and announcements"
            className={`
              ${
                festive
                  ? "h-[490px] lg:h-[365px]"
                  : "h-[414px] lg:h-[310px]"
              }
              overflow-y-auto
              overscroll-y-contain
              scroll-smooth
              motion-reduce:scroll-auto
              focus-visible:outline-2
              focus-visible:outline-inset
              focus-visible:outline-[#18BBD6]
              [scrollbar-width:thin]
              [scrollbar-color:#7296B7_#EDF3F8]
              [&::-webkit-scrollbar]:w-[6px]
              [&::-webkit-scrollbar-track]:bg-[#EDF3F8]
              [&::-webkit-scrollbar-thumb]:rounded-full
              [&::-webkit-scrollbar-thumb]:bg-[#7296B7]
              [&::-webkit-scrollbar-thumb:hover]:bg-[#07366F]
            `}
          >

            {/* NEW YEAR NOTICE — NOW SCROLLABLE */}
            <NewYearNotice festive={festive} />

            {/* OTHER NEWS */}
            {newsItems.map((item, index) => {
              const rowClass = [
                "group relative flex flex-col justify-center gap-1.5 px-4 py-2.5",
                "min-h-[88px]",
                "transition-colors duration-200",
                "sm:px-6",
                "lg:grid lg:h-[62px] lg:min-h-[62px]",
                "lg:grid-cols-[112px_110px_minmax(0,1fr)_105px]",
                "lg:items-center lg:gap-4 lg:py-2",
                item.category === "Important"
                  ? "bg-[#F0F5FC] hover:bg-[#E9F2FC]"
                  : "hover:bg-[#F5F9FD]",
                index !== newsItems.length - 1
                  ? "border-b border-[#E5ECF3]"
                  : "",
              ].join(" ");

              const content = (
                <>
                  {item.category === "Important" && (
                    <span className="absolute inset-y-0 left-0 w-[3px] bg-[#EFB62E]" />
                  )}

                  {/* DATE + CATEGORY */}
                  <div className="flex items-center gap-3 lg:contents">
                    <span className="shrink-0 text-[11px] font-bold tabular-nums text-[#55718D]">
                      {item.date}
                    </span>

                    <span
                      className={`inline-flex w-fit min-w-[82px] shrink-0 items-center justify-center rounded-[6px] px-2.5 py-1 text-[10px] font-black ${
                        item.category === "Important"
                          ? "bg-[#FFF0BD] text-[#976000]"
                          : item.category === "Admissions"
                            ? "bg-[#E7F1FC] text-[#075DA2]"
                            : "bg-[#E7F6F2] text-[#087C68]"
                      }`}
                    >
                      {item.category === "Important" && (
                        <span className="mr-1.5 h-[5px] w-[5px] rounded-full bg-[#DFA21E]" />
                      )}

                      {item.category}
                    </span>
                  </div>

                  {/* TITLE */}
                  <div className="flex min-w-0 items-start gap-2.5 lg:items-center">
                    {item.isNew && (
                      <span className="mt-0.5 shrink-0 rounded-[4px] bg-[#E93558] px-1.5 py-0.5 text-[9px] font-black text-white lg:mt-0">
                        NEW
                      </span>
                    )}

                    <p className="min-w-0 text-[12px] font-bold leading-[1.65] text-[#113A68] transition-colors group-hover:text-[#087AB8] sm:text-[13px]">
                      {item.title}
                    </p>
                  </div>

                  {/* ACTION */}
                  <div
                    className={
                      item.action
                        ? "flex justify-end"
                        : "hidden lg:block"
                    }
                  >
                    {item.action === "pdf" ? (
                      <span className="inline-flex items-center gap-1.5 rounded-[7px] border border-[#BCD3EA] bg-white px-3 py-1.5 text-[10px] font-black text-[#075DA2] transition-colors group-hover:border-[#0C8EBF] group-hover:bg-[#EAF6FD]">
                        View PDF
                        <ArrowUpRightIcon />
                      </span>
                    ) : item.action === "photos" ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-black text-[#087DB7] transition-colors group-hover:text-[#07366F]">
                        View Photos
                        <ArrowUpRightIcon />
                      </span>
                    ) : null}
                  </div>
                </>
              );

              return item.href ? (
                <a
                  key={`${item.date}-${item.title}`}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={rowClass}
                >
                  {content}
                </a>
              ) : (
                <div
                  key={`${item.date}-${item.title}`}
                  className={rowClass}
                >
                  {content}
                </div>
              );
            })}
          </div>

          {/* SCROLL GUIDE */}
          <div className="flex items-center justify-center gap-2 border-t border-[#DCE7F1] bg-[#F5F8FC] px-4 py-2">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 text-[#7296B7]"
              aria-hidden="true"
            >
              <rect
                x="6"
                y="2"
                width="12"
                height="20"
                rx="6"
              />
              <path d="M12 6v4" />
            </svg>

            <span className="text-[10px] font-semibold tracking-[0.06em] text-[#55718D]">
              Scroll to view previous announcements
            </span>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 text-[#7296B7]"
              aria-hidden="true"
            >
              <path d="m7 7 5 5 5-5M7 13l5 5 5-5" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
