"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { agentNetworkData, type AgentKey } from "@/data/home";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./AgentNetwork.module.css";

interface Point {
  x: number;
  y: number;
}

interface Box {
  l: number;
  t: number;
  r: number;
  b: number;
  cx: number;
  cy: number;
}

interface Port {
  side: 0 | 1 | 2 | 3;
  edge: Point;
  entry: Point;
  on: Point;
}

interface FlowItem {
  path: SVGPathElement;
  dot: SVGGElement;
  len: number;
  target: HTMLElement;
  lastPing: number;
  duration: number;
  rest: number;
  start: number;
}

const STAGE_W = 760;
const STAGE_H = 740;
const AUTOPLAY_MS = 5500;
const AUTOPLAY_RESUME_MS = 15000;
const BUS_GAP = 17;
const CORNER = 10;
const SPEED = 0.15;
const MAX_CHIPS = 4;
const SVG_NS = "http://www.w3.org/2000/svg";

const orbStyleMap: Record<string, string> = {
  "orb-orange": styles.orbOrange,
  "orb-green": styles.orbGreen,
  "orb-blue": styles.orbBlue,
  "orb-purple": styles.orbPurple,
  "orb-gold": styles.orbGold,
  "orb-pharma": styles.orbPharma,
  "orb-red": styles.orbRed,
  "orb-reception": styles.orbReception,
  "orb-pink": styles.orbPink,
};

const pillPositionMap: Record<AgentKey, string> = {
  interpreter: styles.pillInterpreter,
  triage: styles.pillTriage,
  consultant: styles.pillConsultant,
  coder: styles.pillCoder,
  nurse: styles.pillNurse,
  pharmacist: styles.pillPharmacist,
  scribe: styles.pillScribe,
  receptionist: styles.pillReceptionist,
  researcher: styles.pillResearcher,
};

const PILL_DISPLAY_ORDER: AgentKey[] = [
  "interpreter",
  "triage",
  "consultant",
  "coder",
  "nurse",
  "pharmacist",
  "scribe",
  "receptionist",
  "researcher",
];

function boxOf(el: HTMLElement): Box {
  const l = el.offsetLeft;
  const t = el.offsetTop;
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  return { l, t, r: l + w, b: t + h, cx: l + w / 2, cy: t + h / 2 };
}

function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

function polyLength(pts: Point[]): number {
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    len += Math.abs(pts[i].x - pts[i - 1].x) + Math.abs(pts[i].y - pts[i - 1].y);
  }
  return len;
}

function simplify(pts: Point[]): Point[] {
  const out: Point[] = [];
  pts.forEach((p) => {
    const last = out[out.length - 1];
    if (last && Math.abs(last.x - p.x) < 0.5 && Math.abs(last.y - p.y) < 0.5) {
      return;
    }
    out.push({ x: p.x, y: p.y });
  });
  for (let i = out.length - 2; i > 0; i--) {
    const a = out[i - 1];
    const b = out[i];
    const c = out[i + 1];
    if (
      (Math.abs(a.x - b.x) < 0.5 && Math.abs(b.x - c.x) < 0.5) ||
      (Math.abs(a.y - b.y) < 0.5 && Math.abs(b.y - c.y) < 0.5)
    ) {
      out.splice(i, 1);
    }
  }
  return out;
}

function roundedPath(pts: Point[], radius: number): string {
  if (!pts || pts.length < 2) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const cur = pts[i];
    const next = pts[i + 1];
    if (!next) {
      d += ` L ${cur.x} ${cur.y}`;
      continue;
    }
    const dx1 = cur.x - prev.x;
    const dy1 = cur.y - prev.y;
    const dx2 = next.x - cur.x;
    const dy2 = next.y - cur.y;
    const l1 = Math.hypot(dx1, dy1);
    const l2 = Math.hypot(dx2, dy2);
    if (!l1 || !l2) continue;
    const r = Math.min(radius, l1 / 2, l2 / 2);
    d += ` L ${cur.x - (dx1 / l1) * r} ${cur.y - (dy1 / l1) * r}`;
    d += ` Q ${cur.x} ${cur.y} ${cur.x + (dx2 / l2) * r} ${
      cur.y + (dy2 / l2) * r
    }`;
  }
  return d;
}

function busRect(card: Box) {
  return {
    l: card.l - BUS_GAP,
    r: card.r + BUS_GAP,
    t: card.t - BUS_GAP,
    b: card.b + BUS_GAP,
  };
}

function busCorners(bus: { l: number; r: number; t: number; b: number }): Point[] {
  return [
    { x: bus.l, y: bus.t },
    { x: bus.r, y: bus.t },
    { x: bus.r, y: bus.b },
    { x: bus.l, y: bus.b },
  ];
}

function portFor(
  r: Box,
  card: Box,
  bus: { l: number; r: number; t: number; b: number }
): Port {
  if (r.b <= card.t) {
    return {
      side: 0,
      edge: { x: r.cx, y: r.b },
      entry: { x: r.cx, y: bus.t },
      on: { x: clamp(r.cx, bus.l, bus.r), y: bus.t },
    };
  }
  if (r.t >= card.b) {
    return {
      side: 2,
      edge: { x: r.cx, y: r.t },
      entry: { x: r.cx, y: bus.b },
      on: { x: clamp(r.cx, bus.l, bus.r), y: bus.b },
    };
  }
  if (r.cx < card.cx) {
    return {
      side: 3,
      edge: { x: r.r, y: r.cy },
      entry: { x: bus.l, y: r.cy },
      on: { x: bus.l, y: clamp(r.cy, bus.t, bus.b) },
    };
  }
  return {
    side: 1,
    edge: { x: r.l, y: r.cy },
    entry: { x: bus.r, y: r.cy },
    on: { x: bus.r, y: clamp(r.cy, bus.t, bus.b) },
  };
}

function busPath(
  a: Port,
  b: Port,
  bus: { l: number; r: number; t: number; b: number }
): Point[] {
  if (a.side === b.side) return [];
  const corners = busCorners(bus);
  const cw: Point[] = [];
  const ccw: Point[] = [];
  let k = a.side;
  while (k !== b.side) {
    k = ((k + 1) % 4) as 0 | 1 | 2 | 3;
    cw.push(corners[k]);
  }
  k = a.side;
  while (k !== b.side) {
    ccw.push(corners[k]);
    k = ((k + 3) % 4) as 0 | 1 | 2 | 3;
  }
  return polyLength([a.on, ...cw, b.on]) <= polyLength([a.on, ...ccw, b.on])
    ? cw
    : ccw;
}

function routeToPill(
  a: Port,
  b: Port,
  bus: { l: number; r: number; t: number; b: number }
): Point[] {
  return [
    a.edge,
    a.entry,
    a.on,
    ...busPath(a, b, bus),
    b.on,
    b.entry,
    b.edge,
  ];
}

function routeToCard(a: Port, card: Box): Point[] {
  const inset = 26;
  const p = a.edge;
  if (a.side === 0 || a.side === 2) {
    const x = clamp(p.x, card.l + inset, card.r - inset);
    return [p, a.entry, { x, y: a.entry.y }, { x, y: a.side === 0 ? card.t : card.b }];
  }
  const y = clamp(p.y, card.t + inset, card.b - inset);
  return [p, a.entry, { x: a.entry.x, y }, { x: a.side === 3 ? card.l : card.r, y }];
}

function closedBus(bus: { l: number; r: number; t: number; b: number }): Point[] {
  const midX = (bus.l + bus.r) / 2;
  return [
    { x: midX, y: bus.t },
    { x: bus.r, y: bus.t },
    { x: bus.r, y: bus.b },
    { x: bus.l, y: bus.b },
    { x: bus.l, y: bus.t },
    { x: midX, y: bus.t },
  ];
}

function triggerPing(el: HTMLElement | null) {
  if (!el) return;
  el.classList.remove(styles.isPing);
  void el.offsetWidth;
  el.classList.add(styles.isPing);
}

export function AgentNetwork() {
  const reducedMotion = useReducedMotion();
  const [activeAgent, setActiveAgent] = useState<AgentKey>(
    agentNetworkData.defaultAgent
  );
  const [displayedAgent, setDisplayedAgent] = useState<AgentKey>(
    agentNetworkData.defaultAgent
  );
  const [cardOut, setCardOut] = useState(false);
  const [hintKeys, setHintKeys] = useState<AgentKey[]>([]);
  const [isAutoplayActive, setIsAutoplayActive] = useState(false);
  const [scale, setScale] = useState(1);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const busRef = useRef<SVGPathElement | null>(null);
  const linesRef = useRef<SVGGElement | null>(null);
  const dotsRef = useRef<SVGGElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const pillRefs = useRef<Partial<Record<AgentKey, HTMLButtonElement | null>>>(
    {}
  );

  const flowsRef = useRef<FlowItem[]>([]);
  const inViewRef = useRef(false);
  const hoveringRef = useRef(false);
  const focusedRef = useRef(false);
  const idleUntilRef = useRef(0);
  const apElapsedRef = useRef(0);
  const lastFrameRef = useRef(0);
  const rafRef = useRef(0);
  const swipeStartRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const activeData = agentNetworkData.agents[displayedAgent];
  const linkedToActive = useMemo(
    () => agentNetworkData.connections[activeAgent] || [],
    [activeAgent]
  );

  const peersForCard = useMemo(
    () =>
      (agentNetworkData.connections[displayedAgent] || []).filter(
        (k): k is AgentKey => k !== "center" && Boolean(agentNetworkData.agents[k])
      ),
    [displayedAgent]
  );

  const shownPeers = peersForCard.slice(0, MAX_CHIPS);
  const hiddenPeers = peersForCard.slice(MAX_CHIPS);

  const fitStage = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const w = wrap.clientWidth || STAGE_W;
    const s = Math.min(1, w / STAGE_W);
    setScale(s);
  }, []);

  const drawConnections = useCallback(
    (agent: AgentKey, animate: boolean) => {
      const busEl = busRef.current;
      const lineLayer = linesRef.current;
      const dotLayer = dotsRef.current;
      const cardEl = cardRef.current;
      const srcEl = pillRefs.current[agent];
      if (!busEl || !lineLayer || !dotLayer || !cardEl || !srcEl) return;

      lineLayer.textContent = "";
      dotLayer.textContent = "";
      flowsRef.current = [];

      const cardBox = boxOf(cardEl);
      const bus = busRect(cardBox);
      busEl.setAttribute("d", roundedPath(closedBus(bus), CORNER + 2));

      const src = portFor(boxOf(srcEl), cardBox, bus);
      const now = performance.now();
      const connections = agentNetworkData.connections[agent] || [];

      connections.forEach((dest, i) => {
        let pts: Point[];
        let targetEl: HTMLElement | null = null;
        if (dest === "center") {
          pts = routeToCard(src, cardBox);
          targetEl = cardEl;
        } else {
          targetEl = pillRefs.current[dest] || null;
          if (!targetEl) return;
          pts = routeToPill(src, portFor(boxOf(targetEl), cardBox, bus), bus);
        }

        const path = document.createElementNS(SVG_NS, "path");
        path.setAttribute("d", roundedPath(simplify(pts), CORNER));
        path.setAttribute(
          "class",
          dest === "center"
            ? `${styles.mnLine} ${styles.mnLineCenter}`
            : styles.mnLine
        );
        lineLayer.appendChild(path);

        const len = path.getTotalLength();
        if (animate && !reducedMotion) {
          path.style.strokeDasharray = `${len} ${len}`;
          path.style.strokeDashoffset = String(len);
          path.getBoundingClientRect();
          path.style.transition = `stroke-dashoffset 650ms cubic-bezier(.4,0,.2,1) ${
            i * 60
          }ms`;
          path.style.strokeDashoffset = "0";
        }

        if (reducedMotion || !targetEl) return;

        const g = document.createElementNS(SVG_NS, "g");
        g.setAttribute("opacity", "0");
        const c1 = document.createElementNS(SVG_NS, "circle");
        c1.setAttribute("r", dest === "center" ? "3.4" : "3");
        c1.setAttribute("class", styles.mnDot);
        const c2 = document.createElementNS(SVG_NS, "circle");
        c2.setAttribute("r", "1.1");
        c2.setAttribute("class", styles.mnDotCore);
        g.appendChild(c1);
        g.appendChild(c2);
        dotLayer.appendChild(g);

        flowsRef.current.push({
          path,
          dot: g,
          len,
          target: targetEl,
          lastPing: -1,
          duration: Math.max(900, len / SPEED),
          rest: 450,
          start: now + (animate ? 550 : 0) + i * 160,
        });
      });
    },
    [reducedMotion]
  );

  const selectAgent = useCallback(
    (next: AgentKey, animate: boolean) => {
      if (next === activeAgent) return;
      apElapsedRef.current = 0;
      setActiveAgent(next);

      if (!animate || reducedMotion) {
        setDisplayedAgent(next);
        setCardOut(false);
        return;
      }

      setCardOut(true);
      window.setTimeout(() => {
        setDisplayedAgent(next);
        setCardOut(false);
      }, 170);
    },
    [activeAgent, reducedMotion]
  );

  const stepAgent = useCallback(
    (dir: 1 | -1, moveFocus: boolean) => {
      const order = agentNetworkData.order;
      const idx = order.indexOf(activeAgent);
      const next = order[(idx + dir + order.length) % order.length];
      selectAgent(next, true);
      if (moveFocus) {
        pillRefs.current[next]?.focus({ preventScroll: true });
      }
    },
    [activeAgent, selectAgent]
  );

  const markUserAction = useCallback(() => {
    if (reducedMotion) return;
    idleUntilRef.current = performance.now() + AUTOPLAY_RESUME_MS;
  }, [reducedMotion]);

  // Fit stage on mount and container resize
  useEffect(() => {
    fitStage();
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(fitStage);
      ro.observe(wrap);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", fitStage);
    return () => window.removeEventListener("resize", fitStage);
  }, [fitStage]);

  // Redraw SVG lines whenever activeAgent or scale changes
  useEffect(() => {
    drawConnections(activeAgent, true);
  }, [activeAgent, scale, drawConnections]);

  // IntersectionObserver + animation loop for dots & autoplay
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const tick = (now: number) => {
      rafRef.current = 0;
      if (!inViewRef.current) {
        lastFrameRef.current = 0;
        return;
      }

      const dt = lastFrameRef.current ? Math.min(now - lastFrameRef.current, 100) : 0;
      lastFrameRef.current = now;

      const flows = flowsRef.current;
      for (let i = 0; i < flows.length; i++) {
        const f = flows[i];
        const e = now - f.start;
        if (e < 0) {
          f.dot.setAttribute("opacity", "0");
          continue;
        }
        const cycle = f.duration + f.rest;
        const n = Math.floor(e / cycle);
        const t = e - n * cycle;
        if (t > f.duration) {
          f.dot.setAttribute("opacity", "0");
          if (f.lastPing !== n) {
            f.lastPing = n;
            triggerPing(f.target);
          }
          continue;
        }
        const p = t / f.duration;
        const pt = f.path.getPointAtLength(p * f.len);
        const fade = Math.min(1, p / 0.08, (1 - p) / 0.08);
        f.dot.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
        f.dot.setAttribute("opacity", fade.toFixed(3));
      }

      if (!reducedMotion) {
        const paused =
          hoveringRef.current ||
          focusedRef.current ||
          now < idleUntilRef.current ||
          document.hidden;
        setIsAutoplayActive(!paused);
        if (!paused) {
          apElapsedRef.current += dt;
          if (apElapsedRef.current >= AUTOPLAY_MS) {
            apElapsedRef.current = 0;
            stepAgent(1, false);
          }
        }
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${Math.min(
            1,
            apElapsedRef.current / AUTOPLAY_MS
          ).toFixed(4)})`;
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafRef.current && inViewRef.current) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    if (typeof IntersectionObserver === "undefined" || reducedMotion) {
      inViewRef.current = true;
      startLoop();
      return () => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = Boolean(entries[0]?.isIntersecting);
        if (inViewRef.current) {
          startLoop();
        } else if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        }
      },
      { threshold: 0.2 }
    );
    io.observe(wrap);

    return () => {
      io.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion, stepAgent]);

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement;
    if (!target.classList.contains(styles.mnPill)) return;

    const order = agentNetworkData.order;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      markUserAction();
      stepAgent(1, true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      markUserAction();
      stepAgent(-1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      markUserAction();
      selectAgent(order[0], true);
      pillRefs.current[order[0]]?.focus({ preventScroll: true });
    } else if (e.key === "End") {
      e.preventDefault();
      markUserAction();
      const last = order[order.length - 1];
      selectAgent(last, true);
      pillRefs.current[last]?.focus({ preventScroll: true });
    }
  }

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse") return;
    swipeStartRef.current = { x: e.clientX, y: e.clientY, active: true };
  }

  function handlePointerUp(e: PointerEvent<HTMLDivElement>) {
    if (!swipeStartRef.current.active) return;
    swipeStartRef.current.active = false;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      markUserAction();
      stepAgent(dx < 0 ? 1 : -1, false);
    }
  }

  return (
    <div
      ref={wrapRef}
      className={`${styles.mnWrap} ${isAutoplayActive ? styles.isAutoplay : ""}`}
      style={{ height: `${Math.ceil(STAGE_H * scale)}px` }}
      onMouseEnter={() => {
        hoveringRef.current = true;
      }}
      onMouseLeave={() => {
        hoveringRef.current = false;
      }}
      onFocus={() => {
        focusedRef.current = true;
      }}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node | null)) {
          focusedRef.current = false;
        }
      }}
    >
      <div
        ref={stageRef}
        className={styles.mantraNetwork}
        style={{ transform: `translateX(-50%) scale(${scale})` }}
        onKeyDown={handleKeyDown}
      >
        <div className={styles.mnGlow} />
        <div className={`${styles.mnRing} ${styles.mnRing1}`} />
        <div className={`${styles.mnRing} ${styles.mnRing2}`} />
        <div className={`${styles.mnRing} ${styles.mnRing3}`} />

        <svg
          className={styles.mnConnections}
          viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <path ref={busRef} className={styles.mnBus} />
          <g ref={linesRef} />
          <g ref={dotsRef} />
        </svg>

        {PILL_DISPLAY_ORDER.map((key) => {
          const agent = agentNetworkData.agents[key];
          const isActive = activeAgent === key;
          const isLinked = linkedToActive.includes(key);
          const isMuted = !isActive && !isLinked;
          const isHint = hintKeys.includes(key) && !isActive;

          return (
            <button
              key={key}
              ref={(el) => {
                pillRefs.current[key] = el;
              }}
              type="button"
              data-agent={key}
              aria-pressed={isActive}
              className={[
                styles.mnPill,
                pillPositionMap[key],
                isActive ? styles.isActive : "",
                isLinked ? styles.isLinked : "",
                isMuted ? styles.isMuted : "",
                isHint ? styles.isHint : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => {
                markUserAction();
                selectAgent(key, true);
              }}
            >
              <span
                className={`${styles.mnOrb} ${orbStyleMap[agent.orbClass] || ""}`}
              />
              <span className={styles.mnPillText}>{agent.title}</span>
            </button>
          );
        })}

        <div
          ref={cardRef}
          className={styles.mnCard}
          aria-live="polite"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            swipeStartRef.current.active = false;
          }}
        >
          <div className={styles.mnCardInner}>
            <div className={styles.mnProgress} aria-hidden="true">
              <span ref={progressRef} />
            </div>

            <div
              className={`${styles.mnCardBody} ${
                cardOut ? styles.mnCardBodyOut : ""
              }`}
            >
              <div className={styles.mnCardHeading}>
                <span
                  className={`${styles.mnCardOrb} ${
                    orbStyleMap[activeData.orbClass] || ""
                  }`}
                />
                <h2 className={styles.mnCardTitle}>{activeData.title}</h2>
              </div>

              <div className={`${styles.mnSectionLabel} ${styles.mnEyebrow}`}>
                {activeData.label}
              </div>

              <ul className={styles.mnFeatures}>
                {activeData.features.map((feat) => (
                  <li key={feat} className={styles.mnFeature}>
                    <span className={styles.mnFeatureIcon} aria-hidden="true">
                      ✦
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.mnDivider} />

              <div className={styles.mnSectionLabel}>Collaborates with</div>

              <div className={styles.mnCollaborators}>
                {shownPeers.map((peerKey) => {
                  const peer = agentNetworkData.agents[peerKey];
                  return (
                    <button
                      key={peerKey}
                      type="button"
                      className={styles.mnChip}
                      aria-label={`Show ${peer.title}`}
                      onClick={() => {
                        markUserAction();
                        selectAgent(peerKey, true);
                        pillRefs.current[peerKey]?.focus({ preventScroll: true });
                      }}
                      onMouseEnter={() => setHintKeys([peerKey])}
                      onMouseLeave={() => setHintKeys([])}
                    >
                      <span
                        className={`${styles.mnChipDot} ${
                          orbStyleMap[peer.orbClass] || ""
                        }`}
                      />
                      {peer.title.replace(/^AI /, "")}
                    </button>
                  );
                })}
                {hiddenPeers.length > 0 ? (
                  <span
                    className={`${styles.mnChip} ${styles.mnChipMore}`}
                    title={hiddenPeers
                      .map((k) => agentNetworkData.agents[k].title)
                      .join(", ")}
                    onMouseEnter={() => setHintKeys(hiddenPeers)}
                    onMouseLeave={() => setHintKeys([])}
                  >
                    +{hiddenPeers.length}
                  </span>
                ) : null}
              </div>
            </div>

            <a className={styles.mnExplore} href={activeData.url}>
              <span>Explore {activeData.title}</span>
              <b aria-hidden="true">✦</b>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
