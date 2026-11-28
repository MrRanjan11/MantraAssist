/**
 * Interactive controller for the MantraAssist AI Agent Network (.mn-wrap)
 * rendered inside the mirrored Elementor DOM.
 */

export type AgentKey =
  | "interpreter"
  | "triage"
  | "consultant"
  | "coder"
  | "nurse"
  | "pharmacist"
  | "scribe"
  | "receptionist"
  | "researcher";

interface AgentConfig {
  key: AgentKey;
  title: string;
  label: string;
  orbClass: string;
  url: string;
  features: string[];
}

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

const DEFAULT_AGENT: AgentKey = "triage";

const AGENT_ORDER: AgentKey[] = [
  "triage",
  "coder",
  "pharmacist",
  "receptionist",
  "researcher",
  "scribe",
  "nurse",
  "consultant",
  "interpreter",
];

const AGENTS: Record<AgentKey, AgentConfig> = {
  interpreter: {
    key: "interpreter",
    title: "AI Interpreter",
    label: "Language support",
    orbClass: "orb-orange",
    url: "#",
    features: [
      "Medical interpretation",
      "Multilingual patient support",
      "Real-time communication",
    ],
  },
  triage: {
    key: "triage",
    title: "AI Triage Nurse",
    label: "Initial assessment",
    orbClass: "orb-green",
    url: "#",
    features: [
      "Patient triage",
      "Initial assessment",
      "Urgency prioritization",
    ],
  },
  consultant: {
    key: "consultant",
    title: "AI Consultant",
    label: "Specialist advice",
    orbClass: "orb-blue",
    url: "#",
    features: [
      "Specialist recommendations",
      "Case review",
      "Care plan guidance",
    ],
  },
  coder: {
    key: "coder",
    title: "AI Medical Coder",
    label: "Accurate coding",
    orbClass: "orb-purple",
    url: "#",
    features: [
      "Automated ICD-10, CPT & HCC coding",
      "Documentation validation",
      "Revenue optimization & denial prevention",
    ],
  },
  nurse: {
    key: "nurse",
    title: "AI Nurse",
    label: "Patient care",
    orbClass: "orb-gold",
    url: "#",
    features: [
      "Patient monitoring",
      "Care coordination",
      "Clinical support",
    ],
  },
  pharmacist: {
    key: "pharmacist",
    title: "AI Pharmacist",
    label: "Medication support",
    orbClass: "orb-pharma",
    url: "#",
    features: [
      "Medication guidance",
      "Prescription support",
      "Drug information",
    ],
  },
  scribe: {
    key: "scribe",
    title: "AI Scribe",
    label: "Clinical documentation",
    orbClass: "orb-red",
    url: "#",
    features: [
      "Clinical note generation",
      "Visit documentation",
      "Chart preparation",
    ],
  },
  receptionist: {
    key: "receptionist",
    title: "AI Receptionist",
    label: "Front desk & scheduling",
    orbClass: "orb-reception",
    url: "#",
    features: [
      "Appointment scheduling",
      "Patient check-in",
      "Front desk support",
    ],
  },
  researcher: {
    key: "researcher",
    title: "AI Researcher",
    label: "Clinical research",
    orbClass: "orb-pink",
    url: "#",
    features: [
      "Evidence research",
      "Clinical literature review",
      "Knowledge synthesis",
    ],
  },
};

const CONNECTIONS: Record<AgentKey, ("center" | AgentKey)[]> = {
  interpreter: ["center", "consultant", "nurse", "scribe"],
  consultant: ["center", "researcher", "nurse", "scribe", "receptionist", "pharmacist"],
  nurse: ["center", "interpreter", "consultant", "scribe"],
  scribe: ["center", "consultant", "researcher", "nurse", "receptionist"],
  researcher: ["center", "scribe", "nurse", "receptionist"],
  receptionist: ["center", "scribe", "researcher"],
  pharmacist: ["center", "researcher", "consultant"],
  coder: ["center", "consultant", "scribe"],
  triage: ["center", "consultant", "scribe", "pharmacist", "coder"],
};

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
    d += ` Q ${cur.x} ${cur.y} ${cur.x + (dx2 / l2) * r} ${cur.y + (dy2 / l2) * r}`;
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
  bus: { l: number; r: number; t: number; b: number },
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
  bus: { l: number; r: number; t: number; b: number },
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
  return polyLength([a.on, ...cw, b.on]) <= polyLength([a.on, ...ccw, b.on]) ? cw : ccw;
}

function routeToPill(
  a: Port,
  b: Port,
  bus: { l: number; r: number; t: number; b: number },
): Point[] {
  return [a.edge, a.entry, a.on, ...busPath(a, b, bus), b.on, b.entry, b.edge];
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
  el.classList.remove("is-ping");
  void el.offsetWidth;
  el.classList.add("is-ping");
}

export function initMantraNetwork(target: HTMLElement): () => void {
  const wrap = target.classList.contains("mn-wrap")
    ? target
    : target.querySelector<HTMLElement>(".mn-wrap");
  if (!wrap) return () => {};

  const stage = wrap.querySelector<HTMLElement>(".mantra-network");
  const busEl = wrap.querySelector<SVGPathElement>(".mn-bus");
  const lineLayer = wrap.querySelector<SVGGElement>(".mn-lines");
  const dotLayer = wrap.querySelector<SVGGElement>(".mn-dots");
  const cardEl = wrap.querySelector<HTMLElement>(".mn-card");
  const cardBody = wrap.querySelector<HTMLElement>(".mn-card-body");
  const cardOrb = wrap.querySelector<HTMLElement>(".mn-card-orb");
  const cardTitle = wrap.querySelector<HTMLElement>(".mn-card-title");
  const cardEyebrow = wrap.querySelector<HTMLElement>(".mn-eyebrow");
  const featuresList = wrap.querySelector<HTMLElement>(".mn-features");
  const collaboratorsEl = wrap.querySelector<HTMLElement>(".mn-collaborators");
  const exploreLink = wrap.querySelector<HTMLAnchorElement>(".mn-explore");
  const exploreText = wrap.querySelector<HTMLElement>(".mn-explore-text");
  const progressBar = wrap.querySelector<HTMLElement>(".mn-progress span");
  const pillButtons = Array.from(wrap.querySelectorAll<HTMLButtonElement>(".mn-pill"));

  if (!stage || !busEl || !lineLayer || !dotLayer || !cardEl || !cardBody) {
    return () => {};
  }

  const pillMap = new Map<AgentKey, HTMLButtonElement>();
  pillButtons.forEach((btn) => {
    const key = btn.dataset.agent as AgentKey | undefined;
    if (key && AGENTS[key]) pillMap.set(key, btn);
  });

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  let activeAgent: AgentKey = DEFAULT_AGENT;
  let flows: FlowItem[] = [];
  let inView = false;
  let hovering = false;
  let focused = false;
  let idleUntil = 0;
  let apElapsed = 0;
  let lastFrame = 0;
  let rafId = 0;
  let swapTimer = 0;
  let swipeStart = { x: 0, y: 0, active: false };
  const cleanups: Array<() => void> = [];

  const fitStage = () => {
    const w = wrap.clientWidth || STAGE_W;
    const scale = Math.min(1, w / STAGE_W);
    stage.style.transform = `translateX(-50%) scale(${scale})`;
    wrap.style.height = `${Math.ceil(STAGE_H * scale)}px`;
  };

  const setHintKeys = (keys: AgentKey[]) => {
    pillMap.forEach((btn, key) => {
      if (keys.includes(key) && key !== activeAgent) {
        btn.classList.add("is-hint");
      } else {
        btn.classList.remove("is-hint");
      }
    });
  };

  const renderCardContent = (agentKey: AgentKey) => {
    const data = AGENTS[agentKey];
    if (cardOrb) {
      cardOrb.className = `mn-card-orb ${data.orbClass}`;
    }
    if (cardTitle) {
      cardTitle.textContent = data.title;
    }
    if (cardEyebrow) {
      cardEyebrow.textContent = data.label;
    }
    if (featuresList) {
      featuresList.innerHTML = "";
      data.features.forEach((feat) => {
        const li = document.createElement("li");
        li.className = "mn-feature";
        const icon = document.createElement("span");
        icon.className = "mn-feature-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "✦";
        const text = document.createElement("span");
        text.textContent = feat;
        li.appendChild(icon);
        li.appendChild(text);
        featuresList.appendChild(li);
      });
    }
    if (collaboratorsEl) {
      collaboratorsEl.innerHTML = "";
      const peers = (CONNECTIONS[agentKey] || []).filter(
        (k): k is AgentKey => k !== "center" && Boolean(AGENTS[k]),
      );
      const shown = peers.slice(0, MAX_CHIPS);
      const hidden = peers.slice(MAX_CHIPS);

      shown.forEach((peerKey) => {
        const peer = AGENTS[peerKey];
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "mn-chip";
        chip.setAttribute("aria-label", `Show ${peer.title}`);

        const dot = document.createElement("span");
        dot.className = `mn-chip-dot ${peer.orbClass}`;
        chip.appendChild(dot);
        chip.appendChild(document.createTextNode(peer.title.replace(/^AI /, "")));

        chip.addEventListener("click", () => {
          markUserAction();
          selectAgent(peerKey, true);
          pillMap.get(peerKey)?.focus({ preventScroll: true });
        });
        chip.addEventListener("mouseenter", () => setHintKeys([peerKey]));
        chip.addEventListener("mouseleave", () => setHintKeys([]));

        collaboratorsEl.appendChild(chip);
      });

      if (hidden.length > 0) {
        const more = document.createElement("span");
        more.className = "mn-chip is-more";
        more.title = hidden.map((k) => AGENTS[k].title).join(", ");
        more.textContent = `+${hidden.length}`;
        more.addEventListener("mouseenter", () => setHintKeys(hidden));
        more.addEventListener("mouseleave", () => setHintKeys([]));
        collaboratorsEl.appendChild(more);
      }
    }
    if (exploreLink) {
      exploreLink.setAttribute("href", data.url);
    }
    if (exploreText) {
      exploreText.textContent = `Explore ${data.title}`;
    }
  };

  const updatePillClasses = (agentKey: AgentKey) => {
    const linked = CONNECTIONS[agentKey] || [];
    pillMap.forEach((btn, key) => {
      const isActive = key === agentKey;
      const isLinked = linked.includes(key);
      btn.setAttribute("aria-pressed", String(isActive));
      btn.classList.toggle("is-active", isActive);
      btn.classList.toggle("is-linked", !isActive && isLinked);
      btn.classList.toggle("is-muted", !isActive && !isLinked);
      btn.classList.remove("is-hint");
    });
  };

  const drawConnections = (agentKey: AgentKey, animate: boolean) => {
    lineLayer.textContent = "";
    dotLayer.textContent = "";
    flows = [];

    const srcEl = pillMap.get(agentKey);
    if (!srcEl) return;

    const cardBox = boxOf(cardEl);
    const bus = busRect(cardBox);
    busEl.setAttribute("d", roundedPath(closedBus(bus), CORNER + 2));

    const src = portFor(boxOf(srcEl), cardBox, bus);
    const now = performance.now();
    const connections = CONNECTIONS[agentKey] || [];

    connections.forEach((dest, i) => {
      let pts: Point[];
      let targetEl: HTMLElement | null = null;
      if (dest === "center") {
        pts = routeToCard(src, cardBox);
        targetEl = cardEl;
      } else {
        targetEl = pillMap.get(dest) || null;
        if (!targetEl) return;
        pts = routeToPill(src, portFor(boxOf(targetEl), cardBox, bus), bus);
      }

      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", roundedPath(simplify(pts), CORNER));
      path.setAttribute("class", dest === "center" ? "mn-line is-center" : "mn-line");
      lineLayer.appendChild(path);

      const len = path.getTotalLength();
      if (animate && !reducedMotion && len > 0) {
        path.style.strokeDasharray = `${len} ${len}`;
        path.style.strokeDashoffset = String(len);
        path.getBoundingClientRect();
        path.style.transition = `stroke-dashoffset 650ms cubic-bezier(.4,0,.2,1) ${i * 60}ms`;
        path.style.strokeDashoffset = "0";
      }

      if (reducedMotion || !targetEl || len <= 0) return;

      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("opacity", "0");
      const c1 = document.createElementNS(SVG_NS, "circle");
      c1.setAttribute("r", dest === "center" ? "3.4" : "3");
      c1.setAttribute("class", "mn-dot");
      const c2 = document.createElementNS(SVG_NS, "circle");
      c2.setAttribute("r", "1.1");
      c2.setAttribute("class", "mn-dot-core");
      g.appendChild(c1);
      g.appendChild(c2);
      dotLayer.appendChild(g);

      flows.push({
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
  };

  const markUserAction = () => {
    if (reducedMotion) return;
    idleUntil = performance.now() + AUTOPLAY_RESUME_MS;
  };

  const selectAgent = (next: AgentKey, animate: boolean) => {
    if (next === activeAgent) return;
    apElapsed = 0;
    activeAgent = next;
    updatePillClasses(next);
    drawConnections(next, animate);

    if (swapTimer) {
      window.clearTimeout(swapTimer);
      swapTimer = 0;
    }

    if (!animate || reducedMotion) {
      cardBody.classList.remove("is-out");
      renderCardContent(next);
      return;
    }

    cardBody.classList.add("is-out");
    swapTimer = window.setTimeout(() => {
      renderCardContent(next);
      cardBody.classList.remove("is-out");
      swapTimer = 0;
    }, 170);
  };

  const stepAgent = (dir: 1 | -1, moveFocus: boolean) => {
    const idx = AGENT_ORDER.indexOf(activeAgent);
    const next = AGENT_ORDER[(idx + dir + AGENT_ORDER.length) % AGENT_ORDER.length];
    selectAgent(next, true);
    if (moveFocus) {
      pillMap.get(next)?.focus({ preventScroll: true });
    }
  };

  // Initial state & layout
  fitStage();
  updatePillClasses(activeAgent);
  renderCardContent(activeAgent);
  drawConnections(activeAgent, true);

  // Resize listener
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      fitStage();
      drawConnections(activeAgent, false);
    });
    ro.observe(wrap);
    cleanups.push(() => ro.disconnect());
  } else {
    const onResize = () => {
      fitStage();
      drawConnections(activeAgent, false);
    };
    window.addEventListener("resize", onResize);
    cleanups.push(() => window.removeEventListener("resize", onResize));
  }

  // Pill clicks
  pillMap.forEach((btn, key) => {
    const onClick = () => {
      markUserAction();
      selectAgent(key, true);
    };
    btn.addEventListener("click", onClick);
    cleanups.push(() => btn.removeEventListener("click", onClick));
  });

  // Keyboard navigation on stage
  const onStageKeyDown = (e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target || !target.classList.contains("mn-pill")) return;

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
      selectAgent(AGENT_ORDER[0], true);
      pillMap.get(AGENT_ORDER[0])?.focus({ preventScroll: true });
    } else if (e.key === "End") {
      e.preventDefault();
      markUserAction();
      const last = AGENT_ORDER[AGENT_ORDER.length - 1];
      selectAgent(last, true);
      pillMap.get(last)?.focus({ preventScroll: true });
    }
  };
  stage.addEventListener("keydown", onStageKeyDown);
  cleanups.push(() => stage.removeEventListener("keydown", onStageKeyDown));

  // Hover & focus pause
  const onMouseEnter = () => {
    hovering = true;
  };
  const onMouseLeave = () => {
    hovering = false;
  };
  const onFocusIn = () => {
    focused = true;
  };
  const onFocusOut = (e: FocusEvent) => {
    if (!wrap.contains(e.relatedTarget as Node | null)) {
      focused = false;
    }
  };
  wrap.addEventListener("mouseenter", onMouseEnter);
  wrap.addEventListener("mouseleave", onMouseLeave);
  wrap.addEventListener("focusin", onFocusIn);
  wrap.addEventListener("focusout", onFocusOut);
  cleanups.push(() => {
    wrap.removeEventListener("mouseenter", onMouseEnter);
    wrap.removeEventListener("mouseleave", onMouseLeave);
    wrap.removeEventListener("focusin", onFocusIn);
    wrap.removeEventListener("focusout", onFocusOut);
  });

  // Touch swipe on card
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse") return;
    swipeStart = { x: e.clientX, y: e.clientY, active: true };
  };
  const onPointerUp = (e: PointerEvent) => {
    if (!swipeStart.active) return;
    swipeStart.active = false;
    const dx = e.clientX - swipeStart.x;
    const dy = e.clientY - swipeStart.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      markUserAction();
      stepAgent(dx < 0 ? 1 : -1, false);
    }
  };
  const onPointerCancel = () => {
    swipeStart.active = false;
  };
  cardEl.addEventListener("pointerdown", onPointerDown);
  cardEl.addEventListener("pointerup", onPointerUp);
  cardEl.addEventListener("pointercancel", onPointerCancel);
  cleanups.push(() => {
    cardEl.removeEventListener("pointerdown", onPointerDown);
    cardEl.removeEventListener("pointerup", onPointerUp);
    cardEl.removeEventListener("pointercancel", onPointerCancel);
  });

  // Animation loop for travelling dots & autoplay
  const tick = (now: number) => {
    rafId = 0;
    if (!inView) {
      lastFrame = 0;
      return;
    }

    const dt = lastFrame ? Math.min(now - lastFrame, 100) : 0;
    lastFrame = now;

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
      const paused = hovering || focused || now < idleUntil || document.hidden;
      wrap.classList.toggle("is-autoplay", !paused);
      if (!paused) {
        apElapsed += dt;
        if (apElapsed >= AUTOPLAY_MS) {
          apElapsed = 0;
          stepAgent(1, false);
        }
      }
      if (progressBar) {
        progressBar.style.transform = `scaleX(${Math.min(1, apElapsed / AUTOPLAY_MS).toFixed(4)})`;
      }
    }

    rafId = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (!rafId && inView) {
      rafId = requestAnimationFrame(tick);
    }
  };

  if (typeof IntersectionObserver !== "undefined" && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        inView = Boolean(entries[0]?.isIntersecting);
        if (inView) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.2 },
    );
    io.observe(wrap);
    cleanups.push(() => io.disconnect());
  } else {
    inView = true;
    startLoop();
  }

  cleanups.push(() => {
    if (rafId) cancelAnimationFrame(rafId);
    if (swapTimer) window.clearTimeout(swapTimer);
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
