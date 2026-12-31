"use client";

import NumberFlow from "@number-flow/react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
  Bar,
  ComposedChart,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import {
  ANTHROPIC_DISNEY,
  ART_IMAGES,
  CORRELATION_DATA,
  CULT_RESOURCES,
  INCOME_PROSECUTION_DATA,
  LARGE_CAP_REGULATION_DATA,
  PICKLE_POLICY,
  WUT,
} from "@/lib/content";
import { US_STATE_NAMES, US_STATE_PATHS } from "@/lib/us-state-paths";

type TabId = (typeof WUT.tabs)[number]["id"];

export default function NotDashboard() {
  const [activeTab, setActiveTab] = useState<TabId>("maybeTrue");
  const active = WUT.tabs.find((t) => t.id === activeTab) ?? WUT.tabs[0];

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-8 px-4 pb-24 pt-44 sm:px-6 lg:flex-row">
      {/* sidebar */}
      <aside className="lg:w-64 lg:shrink-0">
        <div className="mb-8 space-y-1">
          <span className="led-flicker font-advancedled text-[10px] uppercase tracking-[0.3em] text-primary">
            {WUT.status}
          </span>
          <h1 className="font-ndot text-4xl uppercase leading-none tracking-tight text-foreground">
            {WUT.dashboardName}
          </h1>
        </div>
        <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
          {WUT.tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-foreground/15 bg-transparent text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                <span className="block font-ndot text-sm uppercase tracking-wide">
                  {tab.label}
                </span>
                <span
                  className={`mt-1 block font-mono text-[9px] uppercase tracking-[0.15em] ${
                    isActive ? "text-primary-foreground/70" : "opacity-60"
                  }`}
                >
                  {tab.description}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* main pane */}
      <main className="min-w-0 flex-1">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-foreground/10 pb-5">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
              current view
            </span>
            <h2 className="mt-1 font-ndot text-3xl uppercase tracking-tight text-primary">
              {active.label}
            </h2>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            {active.description}
          </span>
        </div>

        {activeTab === "maybeTrue" && <KindaFacts />}
        {activeTab === "notArt" && <MostlyArts />}
        {activeTab === "notOriginals" && <CultResources />}
      </main>
    </div>
  );
}

/* ---------------------------------------------------------------- */

function StatPanel({
  title,
  sub,
  children,
  footnote,
}: {
  title: string;
  sub: string;
  children: React.ReactNode;
  footnote?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-4 rounded-2xl border border-foreground/10 bg-card p-6"
    >
      <div>
        <h3 className="font-ndot text-lg uppercase tracking-wider text-primary">
          {title}
        </h3>
        <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
          {sub}
        </p>
      </div>
      <div className="flex-1">{children}</div>
      {footnote && (
        <p className="font-mono text-[10px] italic text-muted-foreground">
          {footnote}
        </p>
      )}
    </motion.div>
  );
}

/* Big animated readouts use NumberFlow, the pattern from skiper-ui Skiper37. */
function BigNumber({
  value,
  suffix,
  className = "text-primary",
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(0);
  return (
    <motion.span
      onViewportEnter={() => setDisplay(value)}
      onViewportLeave={() => setDisplay(0)}
      className={`font-advancedled text-6xl leading-none ${className}`}
    >
      <NumberFlow value={display} suffix={suffix} />
    </motion.span>
  );
}

function KindaFacts() {
  const { anthropicCap, disneyCap, asOf } = ANTHROPIC_DISNEY;
  const disneyRatio = anthropicCap / disneyCap;
  const wholeDisneys = Math.floor(disneyRatio);
  const leftoverBillions = Math.round(
    (anthropicCap - wholeDisneys * disneyCap) * 1000,
  );
  const partialDisneyPercent = (disneyRatio - wholeDisneys) * 100;
  const disneyTiles = Array.from({ length: Math.ceil(disneyRatio) });

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <StatPanel
          title="Will AI Kill Us All?"
          sub="Tyler's 10-year probability of AI destroying us all"
          footnote="As of Dec. 2026"
        >
          <div className="flex h-full flex-col justify-end gap-5">
            <div className="flex items-end justify-between">
              <div>
                <BigNumber value={3} suffix="%" />
                <div className="mt-2 font-ndot text-xs uppercase text-primary">
                  yes
                </div>
              </div>
              <div className="text-right">
                <BigNumber value={97} suffix="%" className="text-secondary" />
                <div className="mt-2 font-ndot text-xs uppercase text-secondary">
                  no
                </div>
              </div>
            </div>
            <div className="h-6 overflow-hidden rounded-sm bg-secondary/40">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "3%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-primary"
              />
            </div>
          </div>
        </StatPanel>

        <StatPanel
          title="Will Humans Kill Us All?"
          sub="Tyler's 10-year probability of humans destroying us all"
          footnote="As of Dec. 2026"
        >
          <div className="flex h-full flex-col justify-end gap-5">
            <div className="flex items-end justify-between">
              <div>
                <BigNumber value={60} suffix="%" />
                <div className="mt-2 font-ndot text-xs uppercase text-primary">
                  yes
                </div>
              </div>
              <div className="text-right">
                <BigNumber value={40} suffix="%" className="text-secondary" />
                <div className="mt-2 font-ndot text-xs uppercase text-secondary">
                  no
                </div>
              </div>
            </div>
            <div className="h-6 overflow-hidden rounded-sm bg-secondary/40">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "60%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-primary"
              />
            </div>
          </div>
        </StatPanel>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <StatPanel
          title="The $10,000 Rule"
          sub="For every $10,000 you earn above the poverty line, your chances of being prosecuted for a crime drop by ~50%."
          footnote="Relative prosecution risk indexed to the poverty line (100%). Each $10,000 above it roughly halves the remaining chance."
        >
          <div className="flex h-full flex-col justify-end gap-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-baseline">
                  <span className="font-advancedled text-6xl leading-none text-primary">
                    −
                  </span>
                  <BigNumber value={50} suffix="%" />
                </div>
                <div className="mt-2 font-ndot text-xs uppercase text-primary">
                  per $10,000 above poverty
                </div>
              </div>
              <div className="text-right font-mono text-[10px] leading-relaxed text-muted-foreground">
                <div>Poverty line = 100% risk</div>
                <div>+$50K = ~3% risk</div>
              </div>
            </div>
            <div>
              <div className="flex h-[150px] items-end gap-2">
                {INCOME_PROSECUTION_DATA.map((item, i) => (
                  <div
                    key={item.income}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                  >
                    <span className="font-advancedled text-[10px] text-primary">
                      {Number.isInteger(item.chance)
                        ? item.chance
                        : item.chance.toFixed(1)}
                      %
                    </span>
                    <div className="flex w-full flex-1 items-end justify-center">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{
                          height: Math.max(item.chance, 2) + "%",
                        }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.8,
                          delay: i * 0.08,
                          ease: "easeOut",
                        }}
                        className={
                          i === 0
                            ? "w-full rounded-t-sm bg-primary"
                            : "w-full rounded-t-sm bg-primary/75"
                        }
                      />
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-wide text-muted-foreground">
                      {item.income}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                income above poverty line
              </div>
            </div>
          </div>
        </StatPanel>

        <StatPanel
          title="Regulation Follows Revenue"
          sub="Revenue growth of Large Cap companies directly correlates with increased government regulation in their industry."
          footnote="Indexed illustration (2014 = 100): large-cap revenue index vs. industry regulation index. Correlation r = +0.999."
        >
          <div className="flex h-full flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-advancedled text-5xl leading-none text-primary">
                  r = +0.99
                </span>
                <div className="mt-2 font-ndot text-xs uppercase text-primary">
                  direct correlation
                </div>
              </div>
              <div className="space-y-1 font-mono text-[10px] text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="size-2 bg-primary/50" /> Large-cap revenue
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-0.5 w-3 bg-accent" /> Industry regulation
                </div>
              </div>
            </div>
            <div className="h-[160px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={LARGE_CAP_REGULATION_DATA}
                  margin={{ top: 8, right: 4, left: -18, bottom: 0 }}
                >
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 9, fill: "var(--muted-foreground)" }}
                    stroke="var(--border)"
                  />
                  <YAxis
                    tick={{ fontSize: 9, fill: "var(--muted-foreground)" }}
                    stroke="var(--border)"
                  />
                  <Bar
                    dataKey="revenue"
                    fill="var(--primary)"
                    fillOpacity={0.5}
                    radius={[2, 2, 0, 0]}
                  />
                  <Line
                    type="monotone"
                    dataKey="regulation"
                    stroke="var(--accent)"
                    strokeWidth={2.5}
                    dot={{ r: 2.5, fill: "var(--accent)" }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </StatPanel>
      </div>

      <PickleMap />

      <div className="grid gap-4 md:grid-cols-2">
        <StatPanel
          title="DVD Sales Drop Causing Autism"
          sub="Exposed: the undeniable correlation between declining DVD sales and rising autism diagnoses."
        >
          <div className="h-[150px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={CORRELATION_DATA}>
                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 9, fill: "var(--muted-foreground)" }}
                  stroke="var(--border)"
                />
                <YAxis
                  tick={{ fontSize: 9, fill: "var(--muted-foreground)" }}
                  stroke="var(--border)"
                />
                <Line
                  type="monotone"
                  dataKey="autismRate"
                  stroke="var(--accent)"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="dvdSales"
                  stroke="var(--primary)"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex flex-wrap justify-between gap-2 font-mono text-[10px]">
            <span className="flex items-center gap-2">
              <span className="size-2 bg-primary" /> DVD Sales % of Media
              Purchases
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2 bg-accent" /> Autism Diagnoses per 10k
            </span>
          </div>
        </StatPanel>

        <StatPanel
          title="Anthropic vs. The House of Mouse"
          sub={
            "At its current market value, Anthropic — the creator of Claude — could buy " +
            wholeDisneys +
            " Disneys and still have about $" +
            leftoverBillions +
            "B left over."
          }
          footnote={
            "Market caps as of " +
            asOf +
            ": Anthropic (ANT) ≈ $" +
            anthropicCap.toFixed(2) +
            "T; Walt Disney (DIS) ≈ $" +
            Math.round(disneyCap * 1000) +
            "B. " +
            wholeDisneys +
            " Disneys ≈ $" +
            (wholeDisneys * disneyCap).toFixed(2) +
            "T, leaving ≈ $" +
            leftoverBillions +
            "B (≈ " +
            disneyRatio.toFixed(1) +
            "× Disney)."
          }
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <BigNumber value={wholeDisneys} suffix="×" />
                <div className="mt-2 font-ndot text-xs uppercase text-primary">
                  Disneys (+ change)
                </div>
              </div>
              <div className="space-y-1 text-right font-mono text-[11px] text-muted-foreground">
                <div>
                  Anthropic{" "}
                  <span className="text-primary">
                    ${anthropicCap.toFixed(2)}T
                  </span>
                </div>
                <div>
                  Disney{" "}
                  <span className="text-foreground">
                    ${Math.round(disneyCap * 1000)}B
                  </span>{" "}
                  each
                </div>
                <div>
                  {wholeDisneys} Disneys = $
                  {(wholeDisneys * disneyCap).toFixed(2)}T
                </div>
                <div>
                  left over{" "}
                  <span className="text-primary">${leftoverBillions}B</span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex gap-1.5 sm:gap-2">
                {disneyTiles.map((_, i) => {
                  const fill = i < wholeDisneys ? 100 : partialDisneyPercent;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: i * 0.06 }}
                      className="relative h-16 flex-1 overflow-hidden rounded-md border border-foreground/10 bg-muted sm:h-20"
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: fill + "%" }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.7,
                          delay: 0.2 + i * 0.06,
                          ease: "easeOut",
                        }}
                        className={
                          i < wholeDisneys
                            ? "absolute inset-y-0 left-0 bg-primary"
                            : "absolute inset-y-0 left-0 bg-primary/45"
                        }
                      />
                      <span className="absolute inset-0 flex items-center justify-center font-ndot text-[10px] uppercase tracking-wider text-primary-foreground sm:text-xs">
                        Disney
                      </span>
                    </motion.div>
                  );
                })}
              </div>
              <div className="mt-2 flex flex-wrap justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                <span>
                  {wholeDisneys} full Disneys = $
                  {(wholeDisneys * disneyCap).toFixed(2)}T
                </span>
                <span>+ {partialDisneyPercent.toFixed(0)}% of a 9th</span>
              </div>
            </div>
          </div>
        </StatPanel>
      </div>
    </div>
  );
}

const PICKLE_BLUE = "#4da3ff";

function PickleMap() {
  const { blueState, blueLabel, redLabel } = PICKLE_POLICY;
  const states = Object.entries(US_STATE_PATHS);
  const redStateCount = states.length - 1;

  return (
    <StatPanel
      title="The Great Pickle Divide"
      sub="Only Connecticut requires pickles to 'bounce' before they are state legal. Everywhere else, pickles are fully legal — recreationally and medicinally."
      footnote="Pickle policy map of all 50 states: one blue state, 49 red states. Not legal advice."
    >
      <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:items-stretch">
        <div className="relative flex h-full items-center overflow-hidden rounded-xl border border-foreground/10 bg-background p-3 sm:p-5">
          <svg
            viewBox="0 0 975 610"
            role="img"
            aria-label="Map of the United States showing Connecticut in blue and every other state in red"
            className="h-auto w-full"
          >
            {states.map(([abbr, d]) => (
              <path
                key={abbr}
                d={d}
                fill={abbr === blueState ? PICKLE_BLUE : "var(--primary)"}
                stroke="var(--background)"
                strokeWidth={0.9}
                strokeLinejoin="round"
                style={
                  abbr === blueState
                    ? {
                        filter:
                          "drop-shadow(0 0 5px rgba(77, 163, 255, 0.95))",
                      }
                    : undefined
                }
              >
                <title>{US_STATE_NAMES[abbr]}</title>
              </path>
            ))}
            <circle
              cx={887}
              cy={193}
              r={17}
              fill="none"
              stroke={PICKLE_BLUE}
              strokeWidth={1.4}
              opacity={0.65}
            />
          </svg>
        </div>

        <div className="grid gap-4 lg:grid-rows-2">
          <div className="flex h-full flex-col rounded-xl border border-[#4da3ff]/35 bg-[#4da3ff]/10 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="size-3.5 rounded-sm bg-[#4da3ff]" />
                <span className="font-ndot text-sm uppercase tracking-wide text-[#4da3ff]">
                  Blue states
                </span>
              </div>
              <span className="font-advancedled text-[11px] text-[#4da3ff]">
                1 / {states.length}
              </span>
            </div>
            <p className="mt-3 min-h-[2.25rem] font-mono text-[11px] leading-relaxed text-foreground/90">
              {blueLabel}
            </p>
            <div className="mt-4 flex items-center gap-4 rounded-lg border border-[#4da3ff]/20 bg-background/60 p-3">
              <svg
                viewBox="866 173 42 41"
                aria-hidden="true"
                className="h-20 w-20 shrink-0"
              >
                <path
                  d={US_STATE_PATHS[blueState]}
                  fill={PICKLE_BLUE}
                  stroke="var(--background)"
                  strokeWidth={0.5}
                />
              </svg>
              <div>
                <div className="font-ndot text-xs uppercase tracking-wide text-[#4da3ff]">
                  Connecticut
                </div>
                <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">
                  Zoomed in — the entire blue bloc
                </div>
              </div>
            </div>
          </div>

          <div className="flex h-full flex-col rounded-xl border border-primary/30 bg-primary/10 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="size-3.5 rounded-sm bg-primary" />
                <span className="font-ndot text-sm uppercase tracking-wide text-primary">
                  Red states
                </span>
              </div>
              <span className="font-advancedled text-[11px] text-primary">
                {redStateCount} / {states.length}
              </span>
            </div>
            <p className="mt-3 min-h-[2.25rem] font-mono text-[11px] leading-relaxed text-foreground/90">
              {redLabel}
            </p>
            <div className="mt-4 flex items-center gap-4 rounded-lg border border-primary/20 bg-background/60 p-3">
              <div
                aria-hidden="true"
                className="flex h-20 w-20 shrink-0 items-center justify-center"
              >
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: redStateCount }).map((_, i) => (
                    <span
                      key={i}
                      className="size-[7px] rounded-[1px] bg-primary"
                    />
                  ))}
                </div>
              </div>
              <div>
                <div className="font-ndot text-xs uppercase tracking-wide text-primary">
                  {redStateCount} states
                </div>
                <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">
                  The entire red bloc
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StatPanel>
  );
}

/* The artwork IS the point: one large uncropped stage (object-contain),
 * arrow / keyboard navigation, a thumbnail rail, and a true fullscreen view. */
function MostlyArts() {
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const total = ART_IMAGES.length;

  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + total) % total),
    [total],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  useEffect(() => {
    document.documentElement.style.overflow = fullscreen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [fullscreen]);

  const src = ART_IMAGES[index];

  return (
    <div className="space-y-5">
      {/* stage */}
      <div className="relative overflow-hidden rounded-2xl border border-foreground/10 bg-background">
        <div className="relative h-[52svh] w-full md:h-[64svh]">
          <AnimatePresence mode="wait">
            <motion.button
              key={src}
              type="button"
              onClick={() => setFullscreen(true)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 cursor-zoom-in"
              aria-label="View artwork fullscreen"
            >
              <Image
                src={src}
                alt={`Artwork ${index + 1} of ${total}`}
                fill
                sizes="(max-width: 1024px) 100vw, 80vw"
                className="object-contain p-4 md:p-6"
                priority
              />
            </motion.button>
          </AnimatePresence>
        </div>

        {/* chrome */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="font-advancedled text-xs uppercase tracking-[0.25em] text-primary">
            № {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground sm:block">
            click to enlarge — ← → to browse
          </span>
        </div>
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous artwork"
          className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/15 bg-background/70 text-foreground backdrop-blur transition-colors hover:border-primary hover:text-primary"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next artwork"
          className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/15 bg-background/70 text-foreground backdrop-blur transition-colors hover:border-primary hover:text-primary"
        >
          →
        </button>
      </div>

      {/* thumbnail rail */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {ART_IMAGES.map((thumb, i) => (
          <button
            key={thumb}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show artwork ${i + 1}`}
            className={`relative size-16 shrink-0 overflow-hidden rounded-lg transition-all sm:size-20 ${
              i === index
                ? "ring-2 ring-primary"
                : "opacity-50 ring-1 ring-foreground/10 hover:opacity-90"
            }`}
          >
            <Image
              src={thumb}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* fullscreen view */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setFullscreen(false)}
            className="fixed inset-0 z-[96] flex items-center justify-center bg-black/95 p-4 sm:p-10"
          >
            <Image
              src={src}
              alt={`Artwork ${index + 1} of ${total}`}
              fill
              sizes="100vw"
              className="object-contain p-4 sm:p-10"
            />
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              aria-label="Close fullscreen"
              className="absolute right-5 top-5 flex size-10 items-center justify-center rounded-full border border-foreground/20 bg-background/60 font-mono text-foreground backdrop-blur transition-colors hover:border-primary hover:text-primary"
            >
              ✕
            </button>
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-advancedled text-xs uppercase tracking-[0.3em] text-primary">
              № {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* Downloadable tools for the initiated. Each item: brief pitch on the left,
 * pipeline diagram on the right, zip download below. */
function CultResources() {
  return (
    <div className="space-y-4">
      {CULT_RESOURCES.items.map((item) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-foreground/10 bg-card p-6 sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <div className="flex flex-col gap-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  {item.kind}
                </span>
                <h3 className="mt-1 font-ndot text-3xl uppercase tracking-tight text-primary">
                  {item.title}
                </h3>
                <p className="led-flicker mt-2 font-advancedled text-[11px] uppercase tracking-[0.25em] text-secondary">
                  {item.tagline}
                </p>
              </div>
              <p className="font-mono text-xs leading-relaxed text-foreground/80">
                {item.description}
              </p>
              <div className="space-y-2 border-l-2 border-primary/40 pl-4">
                <p className="font-mono text-[10px] leading-relaxed text-muted-foreground">
                  {item.requirements}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                  install: {item.install}
                </p>
              </div>
              <a
                href={item.href}
                download
                className="mt-auto inline-flex w-fit items-center gap-3 rounded-xl border border-primary bg-primary px-5 py-3 font-ndot text-sm uppercase tracking-wide text-primary-foreground transition-opacity hover:opacity-85"
              >
                {item.buttonText}
              </a>
            </div>
            <div className="rounded-2xl border border-foreground/10 bg-background p-4">
              <Image
                src={item.diagram}
                alt={`${item.title} pipeline diagram`}
                width={680}
                height={576}
                unoptimized
                className="h-auto w-full"
              />
            </div>
          </div>
        </motion.div>
      ))}

      <div className="rounded-2xl border border-primary/30 bg-primary/10 p-6 text-center">
        <span className="font-ndot text-lg uppercase text-primary">
          {WUT.placeholder.heading}
        </span>
        <p className="mt-1 font-mono text-[11px] text-foreground/75">
          More resources incoming. {WUT.placeholder.body}
        </p>
      </div>
    </div>
  );
}
