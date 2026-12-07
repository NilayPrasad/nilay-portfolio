"use client";

import { motion, Reveal, RuleDraw, EASE } from "./motion";
import { Plus, PlusFrame, Arrow } from "./Monogram";
import type { AgentDiagram as Diagram, AgentNode, PipelineStep } from "@/lib/projects";

/**
 * Agent architecture, drawn in the site's own vocabulary: hairline boxes,
 * mono meta labels, (01) numbering, plus marks, and rules that draw in
 * once they reach the screen. Monochrome on purpose: the case-study
 * screens already carry each product's colour, so the diagram stays a
 * reading aid rather than a second interface.
 *
 * Two shapes. A hierarchy (orchestrator over lead agents over the
 * sub-agents each one runs) and a pipeline (stages in order, with the
 * manual step each replaces and the gates that stop for a person).
 */
export default function AgentDiagram({ diagram }: { diagram: Diagram }) {

  return (
    <section className="shell mt-20 md:mt-28">
      <RuleDraw />
      <div className="mt-4 flex items-baseline justify-between gap-6">
        <span className="t-meta">{diagram.label}</span>
        {/* Hierarchies leave out shared utility agents, so a count of the
            boxes drawn would undercount; their label carries the number. */}
        {diagram.kind === "pipeline" && (
          <span className="t-meta muted-2">{String(diagram.steps.length).padStart(2, "0")} stages</span>
        )}
      </div>

      {diagram.kind === "hierarchy" ? <Hierarchy d={diagram} /> : <Pipeline steps={diagram.steps} />}

      {diagram.kind === "hierarchy" && diagram.humans && (
        <Reveal y={12} className="mt-10">
          <p className="t-body flex max-w-3xl items-start gap-3 text-[color:var(--fg)]">
            <Plus size={9} className="mt-2 shrink-0 opacity-50" />
            <span>
              <span className="t-meta muted-2 mr-3">Human in the loop</span>
              {diagram.humans}
            </span>
          </p>
        </Reveal>
      )}

      {diagram.note && (
        <p className="t-body muted-2 mt-8 max-w-2xl text-[13px] md:text-[14px]">{diagram.note}</p>
      )}
    </section>
  );
}

/* ── Shared pieces ────────────────────────────────────────────────── */

/** A hairline that draws along one axis once on screen. */
function Draw({
  axis,
  className,
  delay = 0,
}: {
  axis: "x" | "y";
  className: string;
  delay?: number;
}) {
  return (
    <motion.span
      aria-hidden
      className={`absolute block bg-[color:var(--line)] ${className}`}
      style={{ transformOrigin: axis === "x" ? "left" : "top" }}
      initial={axis === "x" ? { scaleX: 0 } : { scaleY: 0 }}
      whileInView={axis === "x" ? { scaleX: 1 } : { scaleY: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    />
  );
}

function Num({ n }: { n: number }) {
  return <span className="t-meta muted-2 text-[10px]">({String(n).padStart(2, "0")})</span>;
}

/* ── Hierarchy ────────────────────────────────────────────────────── */

function Hierarchy({ d }: { d: Extract<Diagram, { kind: "hierarchy" }> }) {
  const n = d.groups.length;
  // One row of lead agents on desktop when they fit; the bus line that
  // links them only makes sense when they share that row.
  const row = n <= 6;
  const cols = ["", "lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4", "lg:grid-cols-5", "lg:grid-cols-6"][
    Math.min(n, 6)
  ];

  return (
    <div className="mt-12 md:mt-14">
      {/* Root */}
      <Reveal y={16} className="flex lg:justify-center">
        <PlusFrame className="hairline w-full max-w-md p-6 md:p-7">
          <div className="flex items-start justify-between gap-4">
            <span className="t-meta muted-2">Orchestrator</span>
            <Num n={0} />
          </div>
          <span className="t-row mt-5 block">{d.root.name}</span>
          {d.root.role && <span className="t-body mt-2 block text-[14px] md:text-[15px]">{d.root.role}</span>}
        </PlusFrame>
      </Reveal>

      {/* Spine from the root down to the bus */}
      <div className="relative h-10 md:h-12">
        <Draw axis="y" className="left-6 top-0 h-full w-px lg:left-1/2" delay={0.2} />
      </div>

      {/* Lead agents, each with the sub-agents it runs */}
      <div className={`relative grid gap-x-5 gap-y-8 pl-6 lg:pl-0 ${row ? cols : "lg:grid-cols-3"}`}>
        {/* Mobile and tablet: a left spine the groups hang off. */}
        <Draw axis="y" className="left-6 top-0 h-[calc(100%-1.5rem)] w-px lg:hidden" delay={0.3} />
        {/* Desktop: a bus across the group centres. */}
        {row && n > 1 && (
          <span
            aria-hidden
            className="absolute top-0 hidden h-px lg:block"
            // From the first column's centre to the last's, allowing for
            // the 1.25rem column gap.
            style={{
              left: `calc((100% - ${n - 1} * 1.25rem) / ${n} / 2)`,
              right: `calc((100% - ${n - 1} * 1.25rem) / ${n} / 2)`,
            }}
          >
            <Draw axis="x" className="inset-0 h-px w-full" delay={0.35} />
          </span>
        )}

        {d.groups.map((g, i) => (
          <Reveal key={g.name} delay={0.08 * i} y={18} className="relative">
            {/* Riser from the bus (desktop) or tick from the spine (mobile). */}
            <span aria-hidden className="absolute -top-0 left-1/2 hidden h-6 w-px bg-[color:var(--line)] lg:block" />
            <span aria-hidden className="absolute -left-6 top-6 h-px w-6 bg-[color:var(--line)] lg:hidden" />

            <div className="lg:pt-6">
              <Group node={g} index={i + 1} kind={d.groupLabel ?? "Lead agent"} />
              {g.children && g.children.length > 0 && <Children items={g.children} />}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Group({ node, index, kind }: { node: AgentNode; index: number; kind: string }) {
  return (
    <div className="hairline p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="t-meta muted-2 text-[11px]">{kind}</span>
        <Num n={index} />
      </div>
      <span className="t-sub mt-4 block">{node.name}</span>
      {node.role && <span className="t-body mt-2 block text-[13px] leading-snug md:text-[14px]">{node.role}</span>}
    </div>
  );
}

/** Sub-agents hang off a short spine under their lead, one tick each. */
function Children({ items }: { items: AgentNode[] }) {
  return (
    <ul className="relative ml-5 mt-0 pt-3">
      <span aria-hidden className="absolute left-0 top-0 h-[calc(100%-0.9rem)] w-px bg-[color:var(--line)]" />
      {items.map((c) => (
        <li key={c.name} className="relative pl-5 pt-2.5">
          <span aria-hidden className="absolute left-0 top-[1.15rem] h-px w-3 bg-[color:var(--line)]" />
          <span className="t-card block">{c.name}</span>
          {c.role && <span className="t-meta muted-2 mt-1 block text-[10px] normal-case tracking-normal md:text-[11px]">{c.role}</span>}
        </li>
      ))}
    </ul>
  );
}

/* ── Pipeline ─────────────────────────────────────────────────────── */

function Pipeline({ steps }: { steps: PipelineStep[] }) {
  const hasBefore = steps.some((s) => s.asIs);
  const hasAgent = steps.some((s) => s.agent);
  const hasHuman = steps.some((s) => s.human);

  return (
    <>
      {/* Desktop: one aligned grid, a row per kind of information, so a
          stage reads down its column and a comparison reads across. */}
      <div
        className="mt-12 hidden lg:grid"
        style={{ gridTemplateColumns: `8.5rem repeat(${steps.length}, minmax(0, 1fr))` }}
      >
        {/* Row: numbers on the connecting rule */}
        <span />
        {steps.map((s, i) => (
          <div key={`n${i}`} className="relative pb-5 pr-4">
            <Draw axis="x" className="bottom-0 left-0 h-px w-full" delay={0.07 * i} />
            <div className="flex items-center justify-between">
              <Num n={i + 1} />
              {i < steps.length - 1 && (
                <span className="muted-2 opacity-60">
                  <Arrow size={10} />
                </span>
              )}
            </div>
          </div>
        ))}

        {/* Row: stage names */}
        <RowLabel>Stage</RowLabel>
        {steps.map((s, i) => (
          <Cell key={`s${i}`} i={i}>
            <span className="t-sub block">{s.name}</span>
            {s.human && <Gate />}
          </Cell>
        ))}

        {hasBefore && (
          <>
            <RowLabel>Before</RowLabel>
            {steps.map((s, i) => (
              <Cell key={`b${i}`} i={i} rule>
                <span className="t-body muted-2 block text-[13px] leading-snug xl:text-[14px]">{s.asIs ?? ""}</span>
              </Cell>
            ))}
          </>
        )}

        <RowLabel>{hasBefore ? "With agents" : "What it does"}</RowLabel>
        {steps.map((s, i) => (
          <Cell key={`a${i}`} i={i} rule>
            <span className="t-body block text-[13px] leading-snug text-[color:var(--fg)] xl:text-[14px]">
              {s.toBe ?? ""}
            </span>
          </Cell>
        ))}

        {hasAgent && (
          <>
            <RowLabel>Agent</RowLabel>
            {steps.map((s, i) => (
              <Cell key={`g${i}`} i={i} rule>
                {s.agent && <AgentTag name={s.agent} human={s.human} />}
              </Cell>
            ))}
          </>
        )}
      </div>

      {/* Phones and tablets: the same stages as a vertical run. */}
      <ol className="relative mt-10 lg:hidden">
        <Draw axis="y" className="left-[0.3rem] top-2 h-[calc(100%-2rem)] w-px" />
        {steps.map((s, i) => (
          <li key={i} className="relative pb-8 pl-8 last:pb-0">
            <span
              aria-hidden
              className="absolute left-0 top-1.5 block h-[0.65rem] w-[0.65rem] rounded-full border border-[color:var(--line)] bg-[color:var(--bg)]"
            />
            <Reveal y={12} delay={0.04 * i}>
              <div className="flex items-baseline gap-3">
                <Num n={i + 1} />
                <span className="t-sub">{s.name}</span>
              </div>
              {s.human && <Gate />}
              {s.asIs && (
                <p className="t-body muted-2 mt-3 text-[14px]">
                  <span className="t-meta mr-2 text-[10px]">Before</span>
                  {s.asIs}
                </p>
              )}
              {s.toBe && <p className="t-body mt-2 text-[14px] text-[color:var(--fg)]">{s.toBe}</p>}
              {s.agent && (
                <div className="mt-3">
                  <AgentTag name={s.agent} human={s.human} />
                </div>
              )}
            </Reveal>
          </li>
        ))}
      </ol>

      {hasHuman && (
        <p className="t-meta muted-2 mt-10 flex items-center gap-3 text-[11px]">
          <GateMark /> Stops for a person to decide
        </p>
      )}
    </>
  );
}

function RowLabel({ children }: { children: React.ReactNode }) {
  return <span className="t-meta muted-2 border-b border-[color:var(--line)] py-4 pr-4 text-[10px]">{children}</span>;
}

function Cell({ children, i }: { children: React.ReactNode; i: number; rule?: boolean }) {
  return (
    <motion.div
      className="border-b border-[color:var(--line)] py-4 pr-4"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.05 * i }}
    >
      {children}
    </motion.div>
  );
}

function AgentTag({ name, human }: { name: string; human?: boolean }) {
  return (
    <span className="t-meta inline-flex items-start gap-2 text-[10px] leading-snug text-[color:var(--fg)] md:text-[11px]">
      <span aria-hidden className={`mt-[0.3em] block h-1.5 w-1.5 shrink-0 ${human ? "border border-current" : "bg-current"} rounded-full`} />
      {name}
    </span>
  );
}

function GateMark() {
  return <span aria-hidden className="block h-2.5 w-2.5 rotate-45 border border-current" />;
}

function Gate() {
  return (
    <span className="t-meta mt-2 inline-flex items-center gap-2 text-[10px] text-[color:var(--fg)]">
      <GateMark /> Human gate
    </span>
  );
}
