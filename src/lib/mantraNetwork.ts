export interface MantraAgent {
  id: string;
  name: string;
  shortName: string;
  orbClass: string;
  eyebrow: string;
  features: [string, string, string];
  collaborators: string[];
  href: string;
}

export const MANTRA_AGENTS: MantraAgent[] = [
  {
    id: "interpreter",
    name: "AI Interpreter",
    shortName: "Interpreter",
    orbClass: "orb-orange",
    eyebrow: "MULTILINGUAL CARE",
    features: [
      "Real-time clinical translation",
      "30+ supported languages",
      "Culturally accurate phrasing",
    ],
    collaborators: ["triage", "receptionist"],
    href: "/voice-ai",
  },
  {
    id: "triage",
    name: "AI Triage Nurse",
    shortName: "Triage Nurse",
    orbClass: "orb-green",
    eyebrow: "INITIAL ASSESSMENT",
    features: [
      "Patient triage",
      "Initial assessment",
      "Urgency prioritization",
    ],
    collaborators: ["nurse", "consultant"],
    href: "/call-center-automation",
  },
  {
    id: "consultant",
    name: "AI Consultant",
    shortName: "Consultant",
    orbClass: "orb-blue",
    eyebrow: "CLINICAL GUIDANCE",
    features: [
      "Specialist routing",
      "Pre-visit preparation",
      "Follow-up care plans",
    ],
    collaborators: ["triage", "scribe"],
    href: "/value-based-care",
  },
  {
    id: "coder",
    name: "AI Medical Coder",
    shortName: "Medical Coder",
    orbClass: "orb-purple",
    eyebrow: "ACCURATE CODING",
    features: [
      "Automated ICD-10, CPT & HCC coding",
      "Documentation validation",
      "Revenue optimization & denial prevention",
    ],
    collaborators: ["consultant", "scribe"],
    href: "/revenue-cycle-management",
  },
  {
    id: "nurse",
    name: "AI Nurse",
    shortName: "Nurse",
    orbClass: "orb-gold",
    eyebrow: "CARE COORDINATION",
    features: [
      "Post-visit check-ins",
      "Symptom monitoring",
      "Care gap outreach",
    ],
    collaborators: ["triage", "pharmacist"],
    href: "/value-based-care",
  },
  {
    id: "pharmacist",
    name: "AI Pharmacist",
    shortName: "Pharmacist",
    orbClass: "orb-pharma",
    eyebrow: "MEDICATION SUPPORT",
    features: [
      "Medication guidance",
      "Prescription support",
      "Drug information",
    ],
    collaborators: ["researcher", "consultant"],
    href: "/call-center-automation",
  },
  {
    id: "scribe",
    name: "AI Scribe",
    shortName: "Scribe",
    orbClass: "orb-red",
    eyebrow: "CLINICAL NOTES",
    features: [
      "Ambient encounter capture",
      "Structured SOAP notes",
      "Instant EHR sync",
    ],
    collaborators: ["coder", "consultant"],
    href: "/revenue-cycle-management",
  },
  {
    id: "receptionist",
    name: "AI Receptionist",
    shortName: "Receptionist",
    orbClass: "orb-reception",
    eyebrow: "FRONT DESK 24/7",
    features: [
      "Instant call answering",
      "Smart appointment booking",
      "Zero hold times",
    ],
    collaborators: ["interpreter", "triage"],
    href: "/appointment-automation",
  },
  {
    id: "researcher",
    name: "AI Researcher",
    shortName: "Researcher",
    orbClass: "orb-pink",
    eyebrow: "EVIDENCE INSIGHTS",
    features: [
      "Clinical literature lookup",
      "Protocol summaries",
      "Trial eligibility matching",
    ],
    collaborators: ["pharmacist", "consultant"],
    href: "/value-based-care",
  },
];

const STAGE_W = 760;
const STAGE_H = 740;
const SVG_NS = "http://www.w3.org/2000/svg";
const AUTOPLAY_MS = 4500;

export function initMantraNetwork(root: HTMLElement): () => void {
  const wrap = root.querySelector<HTMLElement>(".mn-wrap");
  const stage = root.querySelector<HTMLElement>(".mantra-network");
  if (!wrap || !stage) return () => {};

  const pills = Array.from(stage.querySelectorAll<HTMLButtonElement>(".mn-pill"));
  const card = stage.querySelector<HTMLElement>(".mn-card");
  const cardOrb = stage.querySelector<HTMLElement>(".mn-card-orb");
  const cardTitle = stage.querySelector<HTMLElement>(".mn-card-title");
  const eyebrow = stage.querySelector<HTMLElement>(".mn-eyebrow");
  const featuresList = stage.querySelector<HTMLElement>(".mn-features");
  const collabWrap = stage.querySelector<HTMLElement>(".mn-collaborators");
  const exploreLink = stage.querySelector<HTMLAnchorElement>(".mn-explore");
  const exploreText = stage.querySelector<HTMLElement>(".mn-explore-text");
  const progressBar = stage.querySelector<HTMLElement>(".mn-progress > span");
  const busPath = stage.querySelector<SVGPathElement>(".mn-bus");
  const linesGroup = stage.querySelector<SVGGElement>(".mn-lines");
  const dotsGroup = stage.querySelector<SVGGElement>(".mn-dots");

  wrap.classList.add("is-autoplay");

  let currentScale = 1;
  const updateScale = () => {
    const availableW = wrap.clientWidth || STAGE_W;
    const scale = Math.min(1, availableW / STAGE_W);
    currentScale = scale;
    stage.style.transform = `translateX(-50%) scale(${scale})`;
    wrap.style.height = `${Math.round(STAGE_H * scale)}px`;
  };

  updateScale();
  const resizeObserver =
    typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateScale) : null;
  resizeObserver?.observe(wrap);

  // Compute stage-coordinate center & edge points of an element inside .mantra-network
  const getBox = (el: HTMLElement) => {
    const stageRect = stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const x = (r.left - stageRect.left) / currentScale;
    const y = (r.top - stageRect.top) / currentScale;
    const w = r.width / currentScale;
    const h = r.height / currentScale;
    return { x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
  };

  const drawConnections = (activeId: string, collabIds: string[]) => {
    if (!linesGroup || !dotsGroup || !card) return;
    linesGroup.innerHTML = "";
    dotsGroup.innerHTML = "";

    const cardBox = getBox(card);

    if (busPath) {
      const pad = 26;
      const bx1 = cardBox.x - pad;
      const by1 = cardBox.y - pad;
      const bx2 = cardBox.x + cardBox.w + pad;
      const by2 = cardBox.y + cardBox.h + pad;
      busPath.setAttribute(
        "d",
        `M ${bx1} ${by1} H ${bx2} V ${by2} H ${bx1} Z`,
      );
    }

    const targets = [activeId, ...collabIds];
    targets.forEach((agentId, idx) => {
      const pill = pills.find((p) => p.dataset.agent === agentId);
      if (!pill) return;
      const pb = getBox(pill);
      const isPrimary = idx === 0;

      // Connect pill edge nearest the card to the card edge
      let startX = pb.cx;
      let startY = pb.cy;
      let endX = cardBox.cx;
      let endY = cardBox.cy;
      let d = "";

      if (pb.cx < cardBox.x) {
        startX = pb.x + pb.w;
        endX = cardBox.x;
        endY = Math.min(Math.max(pb.cy, cardBox.y + 30), cardBox.y + cardBox.h - 30);
        const midX = (startX + endX) / 2;
        d = `M ${startX} ${startY} H ${midX} V ${endY} H ${endX}`;
      } else if (pb.cx > cardBox.x + cardBox.w) {
        startX = pb.x;
        endX = cardBox.x + cardBox.w;
        endY = Math.min(Math.max(pb.cy, cardBox.y + 30), cardBox.y + cardBox.h - 30);
        const midX = (startX + endX) / 2;
        d = `M ${startX} ${startY} H ${midX} V ${endY} H ${endX}`;
      } else if (pb.cy < cardBox.y) {
        startY = pb.y + pb.h;
        endY = cardBox.y;
        endX = Math.min(Math.max(pb.cx, cardBox.x + 30), cardBox.x + cardBox.w - 30);
        const midY = (startY + endY) / 2;
        d = `M ${startX} ${startY} V ${midY} H ${endX} V ${endY}`;
      } else {
        startY = pb.y;
        endY = cardBox.y + cardBox.h;
        endX = Math.min(Math.max(pb.cx, cardBox.x + 30), cardBox.x + cardBox.w - 30);
        const midY = (startY + endY) / 2;
        d = `M ${startX} ${startY} V ${midY} H ${endX} V ${endY}`;
      }

      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", d);
      path.setAttribute("class", isPrimary ? "mn-line is-center" : "mn-line");
      linesGroup.appendChild(path);

      if (isPrimary) {
        const dot = document.createElementNS(SVG_NS, "circle");
        dot.setAttribute("cx", String(endX));
        dot.setAttribute("cy", String(endY));
        dot.setAttribute("r", "4");
        dot.setAttribute("class", "mn-dot");
        dotsGroup.appendChild(dot);

        const core = document.createElementNS(SVG_NS, "circle");
        core.setAttribute("cx", String(endX));
        core.setAttribute("cy", String(endY));
        core.setAttribute("r", "1.6");
        core.setAttribute("class", "mn-dot-core");
        dotsGroup.appendChild(core);
      }
    });
  };

  let activeIndex = MANTRA_AGENTS.findIndex((a) => a.id === "triage");
  if (activeIndex < 0) activeIndex = 0;

  const renderAgent = (index: number) => {
    activeIndex = ((index % MANTRA_AGENTS.length) + MANTRA_AGENTS.length) % MANTRA_AGENTS.length;
    const agent = MANTRA_AGENTS[activeIndex];

    pills.forEach((p) => {
      const isAct = p.dataset.agent === agent.id;
      p.classList.toggle("is-active", isAct);
      p.setAttribute("aria-pressed", String(isAct));
    });

    if (cardOrb) {
      cardOrb.className = `mn-card-orb ${agent.orbClass}`;
    }
    if (cardTitle) cardTitle.textContent = agent.name;
    if (eyebrow) eyebrow.textContent = agent.eyebrow;

    if (featuresList) {
      featuresList.innerHTML = "";
      agent.features.forEach((feat) => {
        const li = document.createElement("li");
        li.className = "mn-feature";
        const icon = document.createElement("span");
        icon.className = "mn-feature-icon";
        icon.textContent = "✦";
        const txt = document.createElement("span");
        txt.textContent = feat;
        li.appendChild(icon);
        li.appendChild(txt);
        featuresList.appendChild(li);
      });
    }

    if (collabWrap) {
      collabWrap.innerHTML = "";
      agent.collaborators.forEach((cid) => {
        const target = MANTRA_AGENTS.find((a) => a.id === cid);
        if (!target) return;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "mn-chip";
        const orb = document.createElement("span");
        orb.className = `mn-orb ${target.orbClass}`;
        orb.style.width = "14px";
        orb.style.height = "14px";
        const label = document.createElement("span");
        label.textContent = target.shortName;
        chip.appendChild(orb);
        chip.appendChild(label);
        chip.addEventListener("click", () => {
          const idx = MANTRA_AGENTS.findIndex((a) => a.id === target.id);
          if (idx >= 0) {
            renderAgent(idx);
            restartAutoplay();
          }
        });
        collabWrap.appendChild(chip);
      });
    }

    if (exploreText) exploreText.textContent = `Explore ${agent.name}`;
    if (exploreLink) exploreLink.setAttribute("href", agent.href);

    if (progressBar) {
      progressBar.style.transition = "none";
      progressBar.style.transform = "scaleX(0)";
      void progressBar.offsetWidth;
      progressBar.style.transition = `transform ${AUTOPLAY_MS}ms linear`;
      progressBar.style.transform = "scaleX(1)";
    }

    requestAnimationFrame(() => drawConnections(agent.id, agent.collaborators));
  };

  let timer: ReturnType<typeof setInterval> | null = null;
  const restartAutoplay = () => {
    if (timer) clearInterval(timer);
    timer = setInterval(() => {
      renderAgent(activeIndex + 1);
    }, AUTOPLAY_MS);
  };

  const pillCleanups: Array<() => void> = [];
  pills.forEach((pill) => {
    const onClick = () => {
      const idx = MANTRA_AGENTS.findIndex((a) => a.id === pill.dataset.agent);
      if (idx >= 0) {
        renderAgent(idx);
        restartAutoplay();
      }
    };
    pill.addEventListener("click", onClick);
    pillCleanups.push(() => pill.removeEventListener("click", onClick));
  });

  renderAgent(activeIndex);
  restartAutoplay();

  return () => {
    if (timer) clearInterval(timer);
    resizeObserver?.disconnect();
    pillCleanups.forEach((fn) => fn());
  };
}
