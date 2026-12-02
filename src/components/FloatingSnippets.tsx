"use client";

import React, { useEffect, useState } from "react";

type SnippetCard = {
  id: string;
  side: "left" | "right";
  label: string;
  top: string;
  rotate: string;
  kind: "code" | "chart";
  code?: string;
  chart?: "bars" | "donut";
};

const SNIPPETS: SnippetCard[] = [
  {
    id: "python",
    side: "left",
    label: "Python",
    top: "6%",
    rotate: "-3deg",
    kind: "code",
    code: `df["rfm"] = recency + freq + monetary
segments = KMeans(n_clusters=4)
  .fit_predict(scaled)
print(df.groupby("seg").mean())`,
  },
  {
    id: "sql",
    side: "left",
    label: "SQL",
    top: "26%",
    rotate: "2deg",
    kind: "code",
    code: `SELECT region, SUM(sales) AS total
FROM orders
WHERE status = 'paid'
GROUP BY region
ORDER BY total DESC;`,
  },
  {
    id: "bars",
    side: "left",
    label: "Chart",
    top: "47%",
    rotate: "-2deg",
    kind: "chart",
    chart: "bars",
  },
  {
    id: "excel",
    side: "left",
    label: "Excel",
    top: "70%",
    rotate: "2.5deg",
    kind: "code",
    code: `=XLOOKUP(A2, sku[id], sku[stock], "n/a")
=SUMIFS(qty, status, "Ready")
=TEXT(TODAY(),"yyyy-mm")`,
  },
  {
    id: "powerbi",
    side: "right",
    label: "Power BI",
    top: "8%",
    rotate: "2.5deg",
    kind: "code",
    code: `Sales YoY =
DIVIDE(
  [Sales],
  CALCULATE([Sales],
    SAMEPERIODLASTYEAR('Date'[Date]))
)`,
  },
  {
    id: "tableau",
    side: "right",
    label: "Tableau",
    top: "30%",
    rotate: "-2deg",
    kind: "code",
    code: `{ FIXED [Customer]: SUM([Sales]) }
IF [Segment] = "VIP"
THEN "Priority"
ELSE "Standard"
END`,
  },
  {
    id: "php",
    side: "right",
    label: "PHP",
    top: "52%",
    rotate: "3deg",
    kind: "code",
    code: `$ready = array_filter(
  $inventory,
  fn($i) => $i['qty'] > 0
);
return count($ready);`,
  },
  {
    id: "donut",
    side: "right",
    label: "KPI",
    top: "74%",
    rotate: "-2.5deg",
    kind: "chart",
    chart: "donut",
  },
];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function BarChart() {
  const bars = [38, 62, 48, 78, 55, 88, 70];
  return (
    <svg viewBox="0 0 140 84" className="h-20 w-full" aria-hidden="true">
      {bars.map((h, i) => (
        <rect
          key={i}
          x={10 + i * 17}
          y={78 - h * 0.8}
          width="12"
          height={h * 0.8}
          rx="2.5"
          fill={i % 2 === 0 ? "#047857" : "#10b981"}
        />
      ))}
      <line
        x1="6"
        y1="78"
        x2="134"
        y2="78"
        stroke="#064e3b"
        strokeOpacity="0.3"
      />
    </svg>
  );
}

function DonutChart() {
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 72 72" className="h-16 w-16 shrink-0" aria-hidden="true">
        <circle
          cx="36"
          cy="36"
          r="24"
          fill="none"
          stroke="#d1fae5"
          strokeWidth="9"
        />
        <circle
          cx="36"
          cy="36"
          r="24"
          fill="none"
          stroke="#047857"
          strokeWidth="9"
          strokeDasharray="110 151"
          strokeLinecap="round"
          transform="rotate(-90 36 36)"
        />
        <text
          x="36"
          y="40"
          textAnchor="middle"
          style={{
            fontSize: "13px",
            fontFamily: "monospace",
            fontWeight: 700,
            fill: "#064e3b",
          }}
        >
          72%
        </text>
      </svg>
      <div className="space-y-1 font-mono text-[11px] text-emerald-900">
        <p className="font-semibold">Retention</p>
        <p className="text-emerald-700">MoM +4.2%</p>
      </div>
    </div>
  );
}

function ChartBody({ chart }: { chart?: SnippetCard["chart"] }) {
  if (chart === "donut") return <DonutChart />;
  return <BarChart />;
}

export function FloatingSnippets() {
  const [visible, setVisible] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(SNIPPETS.map((s) => [s.id, false]))
  );

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      // Show a calm subset without blinking.
      setVisible(
        Object.fromEntries(
          SNIPPETS.map((s, i) => [s.id, i % 2 === 0])
        )
      );
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    let cancelled = false;

    const cycle = (id: string) => {
      if (cancelled) return;

      // Hidden pause, then appear
      const hideFor = rand(1200, 5200);
      timers.push(
        setTimeout(() => {
          if (cancelled) return;
          setVisible((prev) => ({ ...prev, [id]: true }));

          // Stay visible, then disappear
          const showFor = rand(2800, 7000);
          timers.push(
            setTimeout(() => {
              if (cancelled) return;
              setVisible((prev) => ({ ...prev, [id]: false }));
              cycle(id);
            }, showFor)
          );
        }, hideFor)
      );
    };

    // Stagger first starts so they don't all pop at once
    SNIPPETS.forEach((snippet, index) => {
      timers.push(
        setTimeout(() => cycle(snippet.id), rand(200, 1800) + index * 350)
      );
    });

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden select-none overflow-hidden min-[1480px]:block"
    >
      <div className="floating-snippets-mask absolute inset-y-0 left-0 w-[250px]">
        {SNIPPETS.filter((s) => s.side === "left").map((snippet) => (
          <SnippetCardView
            key={snippet.id}
            snippet={snippet}
            isVisible={Boolean(visible[snippet.id])}
          />
        ))}
      </div>
      <div className="floating-snippets-mask-right absolute inset-y-0 right-0 w-[250px]">
        {SNIPPETS.filter((s) => s.side === "right").map((snippet) => (
          <SnippetCardView
            key={snippet.id}
            snippet={snippet}
            isVisible={Boolean(visible[snippet.id])}
          />
        ))}
      </div>
    </div>
  );
}

function SnippetCardView({
  snippet,
  isVisible,
}: {
  snippet: SnippetCard;
  isVisible: boolean;
}) {
  return (
    <div
      className="absolute left-2 w-[220px]"
      style={{
        top: snippet.top,
        transform: `rotate(${snippet.rotate})`,
      }}
    >
      <div
        className={`snippet-card transition-[opacity,transform] duration-700 ease-out ${
          isVisible
            ? "snippet-card-visible translate-y-0 scale-100 opacity-[0.84]"
            : "pointer-events-none translate-y-4 scale-95 opacity-0"
        }`}
      >
        <div className="snippet-float rounded-2xl border border-emerald-900/15 bg-white/92 p-3.5 shadow-lg shadow-emerald-950/10 backdrop-blur-sm">
          <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-700">
            {snippet.label}
          </p>
          {snippet.kind === "code" ? (
            <pre className="overflow-hidden whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-emerald-950">
              {snippet.code}
            </pre>
          ) : (
            <ChartBody chart={snippet.chart} />
          )}
        </div>
      </div>
    </div>
  );
}
