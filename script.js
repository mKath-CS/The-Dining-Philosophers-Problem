(() => {
  "use strict";

  // Bilingual dictionary (Arabic / English)
  const I18N = {
    ar: {
      dir: "rtl",
      langBtn: "English",
      appTitle: "مختبر الحكماء وملاعق الأرز",
      appSubtitle: "محاكاة تفاعلية لمشكلة التزامن والجمود في نظم التشغيل (Dining Philosophers)",
      lblAlgo: "خوارزمية الحل:",
      lblCount: "عدد الحكماء:",
      lblSpeed: "السرعة:",
      btnStart: "▶ تشغيل",
      btnPause: "⏸ إيقاف مؤقت",
      btnStep: "⏭ خطوة بخطوة",
      btnDeadlock: "⚡ افتعال الجمود",
      btnReset: "↺ إعادة ضبط",
      btnClearLog: "مسح",
      stageHint: "💡 تلميح: يمكنك النقر مباشرة على أي حكيم في حالة \"التفكير\" لجعله جائعاً فوراً.",
      lblLegendTitle: "دلالات الألوان وربطها بنظم التشغيل",
      legThinking: "يفكر (Thinking): تنفيذ مستقل",
      legHungry: "جائع (Hungry): ينتظر الموارد",
      legEating: "يأكل (Eating): حجز الموارد (Critical Section)",
      legDeadlocked: "جمود (Deadlock): انتظار دائري مغلق",
      osMapping: "<strong>التمثيل في النظام:</strong> الحكيم = عملية (Process) &nbsp;|&nbsp; الملعقة = مورد مشترك (Mutex / Resource)",
      lblMetricsTitle: "مقياس العدالة والمجاعة (Starvation Tracker)",
      thPhil: "الحكيم",
      thState: "الحالة",
      thSpoons: "الملاعق",
      thMeals: "الوجبات",
      thWait: "الانتظار",
      lblCodeTitle: "مزامنة الكود البرمجي (Live Pseudocode)",
      lblLogTitle: "سجل الأحداث الحي (Event Log)",
      sagePrefix: "حكيم",
      states: {
        THINKING: "يفكر",
        HUNGRY: "جائع",
        EATING: "يأكل",
        DEADLOCKED: "جمود تام"
      },
      statusReady: "النظام جاهز. اضغط \"تشغيل\" أو انقر على أي حكيم لتحويله إلى حالة الجوع.",
      statusRunning: "المحاكاة قيد التشغيل...",
      statusPaused: "تم إيقاف المحاكاة مؤقتاً. استخدم \"خطوة بخطوة\" للتتبع الدقيق.",
      statusDeadlock: "🚨 وقع الجمود التام (DEADLOCK)! كل حكيم يمسك ملعقة واحدة وينتظر الأخرى إلى الأبد.",
      starveWarning: "⚠️ مجاعة محتملة",
      algos: {
        naive: {
          option: "1. الوضع الساذج (Naive - يسبب الجمود)",
          title: "الوضع الساذج (Naive Approach):",
          desc: "يلتقط كل حكيم الملعقة التي على يمينه أولاً ثم ينتظر اليسرى، مما يؤدي إلى الجمود التام عند تزامن الجوع."
        },
        asymmetric: {
          option: "2. كسر التماثل (Asymmetric)",
          title: "كسر التماثل (Resource Hierarchy):",
          desc: "الحكماء الفرديون يلتقطون الملعقة اليمنى أولاً، والزوجيون يلتقطون اليسرى أولاً؛ مما يكسر حلقة الانتظار الدائري."
        },
        arbitrator: {
          option: "3. تحديد السعة (Arbitrator Max N-1)",
          title: "تحديد السعة (Arbitrator / Max N-1):",
          desc: "يُسمح لعدد (N - 1) من الحكماء فقط بمحاولة الأكل في آنٍ واحد، مما يضمن بقاء ملعقة حرة دائماً."
        },
        monitor: {
          option: "4. الحجز الذري (Monitor / Atomic)",
          title: "الحجز الذري (Monitor / Atomic Check):",
          desc: "لا يلتقط الحكيم أي ملعقة إلا إذا كانت الملعقتان (اليمنى واليسرى) متاحتين معاً في اللحظة نفسها."
        }
      },
      logs: {
        hungry: (id) => `الحكيم ${id + 1} شعر بالجوع وينتظر الملاعق.`,
        pickRight: (id, s) => `الحكيم ${id + 1} التقط الملعقة اليمنى (#${s + 1}).`,
        pickLeft: (id, s) => `الحكيم ${id + 1} التقط الملعقة اليسرى (#${s + 1}).`,
        pickBoth: (id, r, l) => `الحكيم ${id + 1} حجز الملعقتين (#${r + 1} و #${l + 1}) ذرياً وبدأ الأكل.`,
        eat: (id) => `الحكيم ${id + 1} بدأ تناول الأرز 🍚.`,
        finish: (id) => `الحكيم ${id + 1} أنهى وجبته وأعاد الملاعق للطاولة.`,
        deadlock: "🚨 توقف النظام: جميع الحكماء في حالة جمود تام (Deadlock)!",
        forceDeadlock: "⚡ تم افتعال الجمود: جميع الحكماء جائعون وأمسك كلٌّ منهم بملعقته اليمنى!"
      }
    },
    en: {
      dir: "ltr",
      langBtn: "عربي",
      appTitle: "Spoons & Sages Lab",
      appSubtitle: "Interactive Dining Philosophers Concurrency & Deadlock Simulator",
      lblAlgo: "Algorithm:",
      lblCount: "Sages:",
      lblSpeed: "Speed:",
      btnStart: "▶ Start",
      btnPause: "⏸ Pause",
      btnStep: "⏭ Step",
      btnDeadlock: "⚡ Force Deadlock",
      btnReset: "↺ Reset",
      btnClearLog: "Clear",
      stageHint: "💡 Tip: Click directly on any Thinking sage to make them Hungry immediately.",
      lblLegendTitle: "State Legend & OS Mapping",
      legThinking: "Thinking: Independent execution",
      legHungry: "Hungry: Waiting for resources",
      legEating: "Eating: Holding resources (Critical Section)",
      legDeadlocked: "Deadlocked: Circular wait freeze",
      osMapping: "<strong>OS Mapping:</strong> Sage = Process/Thread &nbsp;|&nbsp; Spoon = Shared Resource (Mutex)",
      lblMetricsTitle: "Fairness & Starvation Tracker",
      thPhil: "Sage",
      thState: "State",
      thSpoons: "Spoons",
      thMeals: "Meals",
      thWait: "Wait Time",
      lblCodeTitle: "Live Pseudocode Sync",
      lblLogTitle: "Live Event Log",
      sagePrefix: "Sage",
      states: {
        THINKING: "Thinking",
        HUNGRY: "Hungry",
        EATING: "Eating",
        DEADLOCKED: "Deadlocked"
      },
      statusReady: "System ready. Press Start or click any sage to trigger hunger.",
      statusRunning: "Simulation running...",
      statusPaused: "Simulation paused. Use Step to inspect transitions one by one.",
      statusDeadlock: "🚨 DEADLOCK DETECTED! Every sage holds one spoon and waits forever for the second.",
      starveWarning: "⚠️ Starvation risk",
      algos: {
        naive: {
          option: "1. Naive Approach (Causes Deadlock)",
          title: "Naive Approach:",
          desc: "Every sage picks up their right spoon first and waits for the left, causing circular deadlock."
        },
        asymmetric: {
          option: "2. Asymmetric (Resource Hierarchy)",
          title: "Asymmetric Solution:",
          desc: "Odd-numbered sages pick the right spoon first; even-numbered sages pick the left first, breaking circular wait."
        },
        arbitrator: {
          option: "3. Arbitrator (Max N-1 Sages)",
          title: "Arbitrator (Capacity Limit):",
          desc: "At most N - 1 sages can attempt to pick up spoons simultaneously, guaranteeing at least one free spoon."
        },
        monitor: {
          option: "4. Monitor (Atomic Check)",
          title: "Monitor (Atomic Acquisition):",
          desc: "A sage picks up spoons only when both right and left spoons are simultaneously free."
        }
      },
      logs: {
        hungry: (id) => `Sage ${id + 1} became Hungry and requests spoons.`,
        pickRight: (id, s) => `Sage ${id + 1} picked up right spoon (#${s + 1}).`,
        pickLeft: (id, s) => `Sage ${id + 1} picked up left spoon (#${s + 1}).`,
        pickBoth: (id, r, l) => `Sage ${id + 1} atomically acquired spoons (#${r + 1}, #${l + 1}) and started eating.`,
        eat: (id) => `Sage ${id + 1} started eating rice 🍚.`,
        finish: (id) => `Sage ${id + 1} finished eating and released both spoons.`,
        deadlock: "🚨 SYSTEM FROZEN: Deadlock detected across all sages!",
        forceDeadlock: "⚡ Deadlock forced: All sages turned Hungry and grabbed their right spoon!"
      }
    }
  };

  // Simplified pseudocode for each algorithm
  const PSEUDOCODE = {
    naive: [
      "while (true) { think();",
      "  state = HUNGRY;",
      "  pickUp(rightSpoon);",
      "  pickUp(leftSpoon);",
      "  eat();",
      "  putDown(rightSpoon, leftSpoon); }"
    ],
    asymmetric: [
      "if (sage.id % 2 == 1) {",
      "  pickUp(rightSpoon); pickUp(leftSpoon);",
      "} else {",
      "  pickUp(leftSpoon); pickUp(rightSpoon); }",
      "eat();",
      "putDown(rightSpoon, leftSpoon);"
    ],
    arbitrator: [
      "wait(tableSemaphore); // max N - 1",
      "pickUp(rightSpoon);",
      "pickUp(leftSpoon);",
      "eat();",
      "putDown(rightSpoon, leftSpoon);",
      "signal(tableSemaphore);"
    ],
    monitor: [
      "monitor.enter();",
      "if (rightSpoon.isFree && leftSpoon.isFree) {",
      "  pickUpBoth(rightSpoon, leftSpoon);",
      "  eat(); putDownBoth();",
      "}",
      "monitor.exit();"
    ]
  };

  // Central simulation state
  const state = {
    lang: "ar",
    count: 5,
    algorithm: "naive",
    speed: 1,
    isRunning: false,
    isDeadlocked: false,
    tickCounter: 0,
    timerId: null,
    philosophers: [],
    spoons: [], // null if free, or the ID of the sage holding it
    activeCodeLine: 0
  };

  // DOM element references
  const dom = {
    langToggle: document.getElementById("lang-toggle"),
    algoSelect: document.getElementById("algo-select"),
    countSlider: document.getElementById("count-slider"),
    countValue: document.getElementById("count-value"),
    speedSlider: document.getElementById("speed-slider"),
    speedValue: document.getElementById("speed-value"),
    btnStart: document.getElementById("btn-start"),
    btnPause: document.getElementById("btn-pause"),
    btnStep: document.getElementById("btn-step"),
    btnDeadlock: document.getElementById("btn-deadlock"),
    btnReset: document.getElementById("btn-reset"),
    btnClearLog: document.getElementById("btn-clear-log"),
    statusBanner: document.getElementById("status-banner"),
    statusText: document.getElementById("status-text"),
    algoTitle: document.getElementById("algo-title"),
    algoDesc: document.getElementById("algo-desc"),
    tableSvg: document.getElementById("table-svg"),
    metricsTbody: document.getElementById("metrics-tbody"),
    pseudocodeBox: document.getElementById("pseudocode-box"),
    eventLog: document.getElementById("event-log")
  };

  // Index helper functions
  const rightSpoonIdx = (i) => i;
  const leftSpoonIdx = (i) => (i + 1) % state.count;
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  // Initialize or reset the simulation
  function initSimulation() {
    stopLoop();
    state.isDeadlocked = false;
    state.tickCounter = 0;
    state.activeCodeLine = 0;
    state.spoons = Array(state.count).fill(null);
    state.philosophers = Array.from({ length: state.count }, (_, i) => ({
      id: i,
      state: "THINKING",
      timer: randInt(4, 14),
      maxTimer: 10,
      hasRight: false,
      hasLeft: false,
      meals: 0,
      waitSeconds: 0,
      activeLine: 0
    }));

    dom.eventLog.innerHTML = "";
    setStatusBanner("normal", I18N[state.lang].statusReady);
    buildSVGScene();
    renderPseudocode();
    updateAllUI();
  }

  // Simulation loop controls
  function startLoop() {
    if (state.isDeadlocked) return;
    if (state.isRunning) return;
    state.isRunning = true;
    updateControlButtons();
    setStatusBanner("normal", I18N[state.lang].statusRunning);
    const intervalMs = Math.max(80, Math.round(300 / state.speed));
    state.timerId = setInterval(stepSimulation, intervalMs);
  }

  function stopLoop() {
    state.isRunning = false;
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    updateControlButtons();
  }

  function restartLoopIfRunning() {
    if (state.isRunning) {
      stopLoop();
      startLoop();
    }
  }

  // Append a new entry to the event log
  function addLog(message, isDeadlock = false) {
    const secs = String(Math.floor(state.tickCounter * 0.25)).padStart(2, "0");
    const entry = document.createElement("div");
    entry.className = isDeadlock ? "log-entry log-deadlock" : "log-entry";
    entry.innerHTML = `<strong>[00:${secs}]</strong> ${message}`;
    dom.eventLog.prepend(entry);
    if (dom.eventLog.children.length > 60) {
      dom.eventLog.removeChild(dom.eventLog.lastChild);
    }
  }

  // Execute a single simulation tick
  function stepSimulation() {
    if (state.isDeadlocked) return;
    state.tickCounter += 1;
    const t = I18N[state.lang];
    const order = Array.from({ length: state.count }, (_, i) => i).sort(() => Math.random() - 0.5);

    for (const id of order) {
      const p = state.philosophers[id];
      const rIdx = rightSpoonIdx(id);
      const lIdx = leftSpoonIdx(id);

      if (p.state === "THINKING") {
        p.activeLine = 0;
        p.timer -= 1;
        if (p.timer <= 0) {
          p.state = "HUNGRY";
          p.activeLine = 1;
          state.activeCodeLine = 1;
          addLog(t.logs.hungry(id));
        }
      } else if (p.state === "HUNGRY") {
        p.waitSeconds += 0.25;
        handleHungryPhilosopher(p, rIdx, lIdx, t);
      } else if (p.state === "EATING") {
        p.timer -= 1;
        if (p.timer <= 0) {
          // Return both spoons to the table
          state.spoons[rIdx] = null;
          state.spoons[lIdx] = null;
          p.hasRight = false;
          p.hasLeft = false;
          p.meals += 1;
          p.state = "THINKING";
          p.timer = randInt(6, 15);
          p.activeLine = state.algorithm === "monitor" ? 4 : 5;
          state.activeCodeLine = p.activeLine;
          addLog(t.logs.finish(id));
        }
      }
    }

    checkDeadlock();
    updateAllUI();
  }

  // Execute the selected algorithm logic for a hungry sage
  function handleHungryPhilosopher(p, rIdx, lIdx, t) {
    const algo = state.algorithm;

    if (algo === "naive") {
      if (!p.hasRight) {
        p.activeLine = 2;
        if (state.spoons[rIdx] === null) {
          state.spoons[rIdx] = p.id;
          p.hasRight = true;
          state.activeCodeLine = 2;
          addLog(t.logs.pickRight(p.id, rIdx));
        }
      } else if (!p.hasLeft) {
        p.activeLine = 3;
        if (state.spoons[lIdx] === null) {
          state.spoons[lIdx] = p.id;
          p.hasLeft = true;
          startEating(p, 4, t);
        }
      }
    } else if (algo === "asymmetric") {
      const isOdd = p.id % 2 === 1;
      const firstIdx = isOdd ? rIdx : lIdx;
      const secondIdx = isOdd ? lIdx : rIdx;
      const hasFirst = isOdd ? p.hasRight : p.hasLeft;
      const codeLine = isOdd ? 1 : 3;

      if (!hasFirst) {
        p.activeLine = codeLine;
        if (state.spoons[firstIdx] === null) {
          state.spoons[firstIdx] = p.id;
          if (isOdd) {
            p.hasRight = true;
            addLog(t.logs.pickRight(p.id, rIdx));
          } else {
            p.hasLeft = true;
            addLog(t.logs.pickLeft(p.id, lIdx));
          }
          state.activeCodeLine = codeLine;
        }
      } else {
        p.activeLine = codeLine;
        if (state.spoons[secondIdx] === null) {
          state.spoons[secondIdx] = p.id;
          if (isOdd) p.hasLeft = true;
          else p.hasRight = true;
          startEating(p, 4, t);
        }
      }
    } else if (algo === "arbitrator") {
      const activeEatersOrHolders = state.philosophers.filter(
        (ph) => ph.hasRight || ph.hasLeft || ph.state === "EATING"
      ).length;

      if (!p.hasRight && !p.hasLeft) {
        p.activeLine = 0;
        if (activeEatersOrHolders >= state.count - 1) {
          state.activeCodeLine = 0;
          return;
        }
        if (state.spoons[rIdx] === null) {
          state.spoons[rIdx] = p.id;
          p.hasRight = true;
          p.activeLine = 1;
          state.activeCodeLine = 1;
          addLog(t.logs.pickRight(p.id, rIdx));
        }
      } else if (p.hasRight && !p.hasLeft) {
        p.activeLine = 2;
        if (state.spoons[lIdx] === null) {
          state.spoons[lIdx] = p.id;
          p.hasLeft = true;
          startEating(p, 3, t);
        }
      }
    } else if (algo === "monitor") {
      p.activeLine = 1;
      if (state.spoons[rIdx] === null && state.spoons[lIdx] === null) {
        state.spoons[rIdx] = p.id;
        state.spoons[lIdx] = p.id;
        p.hasRight = true;
        p.hasLeft = true;
        p.state = "EATING";
        p.maxTimer = randInt(7, 12);
        p.timer = p.maxTimer;
        p.activeLine = 3;
        state.activeCodeLine = 3;
        addLog(t.logs.pickBoth(p.id, rIdx, lIdx));
      }
    }
  }

  function startEating(p, eatCodeLine, t) {
    p.state = "EATING";
    p.maxTimer = randInt(7, 12);
    p.timer = p.maxTimer;
    p.activeLine = eatCodeLine;
    state.activeCodeLine = eatCodeLine;
    addLog(t.logs.eat(p.id));
  }

  // Automatic deadlock detector
  function checkDeadlock() {
    const allHoldingOne = state.philosophers.every(
      (p) =>
        (p.state === "HUNGRY" || p.state === "DEADLOCKED") &&
        ((p.hasRight && !p.hasLeft) || (!p.hasRight && p.hasLeft))
    );

    if (allHoldingOne) {
      state.isDeadlocked = true;
      state.philosophers.forEach((p) => {
        p.state = "DEADLOCKED";
      });
      stopLoop();
      const t = I18N[state.lang];
      setStatusBanner("deadlock", t.statusDeadlock);
      addLog(t.logs.deadlock, true);
    }
  }

  // Force immediate deadlock state for demonstration
  function triggerForceDeadlock() {
    if (state.algorithm !== "naive") {
      state.algorithm = "naive";
      dom.algoSelect.value = "naive";
      updateAlgoDescription();
      renderPseudocode();
    }
    stopLoop();
    state.isDeadlocked = false;
    state.spoons = Array(state.count).fill(null);

    state.philosophers.forEach((p, i) => {
      const rIdx = rightSpoonIdx(i);
      state.spoons[rIdx] = i;
      p.state = "HUNGRY";
      p.hasRight = true;
      p.hasLeft = false;
      p.activeLine = 3;
    });

    state.activeCodeLine = 3;
    addLog(I18N[state.lang].logs.forceDeadlock, true);
    checkDeadlock();
    updateAllUI();
  }

  // Build circular table SVG elements
  function buildSVGScene() {
    const svg = dom.tableSvg;
    svg.innerHTML = "";
    const ns = "http://www.w3.org/2000/svg";
    const cx = 300;
    const cy = 260;
    const tableR = 148;
    const philR = 208;
    const bowlR = 110;
    const N = state.count;

    // Circular dining table
    const tableCircle = document.createElementNS(ns, "circle");
    tableCircle.setAttribute("cx", cx);
    tableCircle.setAttribute("cy", cy);
    tableCircle.setAttribute("r", tableR);
    tableCircle.setAttribute("fill", "#1e293b");
    tableCircle.setAttribute("stroke", "#475569");
    tableCircle.setAttribute("stroke-width", "4");
    svg.appendChild(tableCircle);

    // Central rice pot
    const centerPot = document.createElementNS(ns, "circle");
    centerPot.setAttribute("cx", cx);
    centerPot.setAttribute("cy", cy);
    centerPot.setAttribute("r", "34");
    centerPot.setAttribute("fill", "#0f172a");
    centerPot.setAttribute("stroke", "#64748b");
    centerPot.setAttribute("stroke-width", "2");
    svg.appendChild(centerPot);

    const centerEmoji = document.createElementNS(ns, "text");
    centerEmoji.setAttribute("x", cx);
    centerEmoji.setAttribute("y", cy + 8);
    centerEmoji.setAttribute("text-anchor", "middle");
    centerEmoji.setAttribute("font-size", "24");
    centerEmoji.textContent = "🍲";
    svg.appendChild(centerEmoji);

    // Render sages and rice bowls
    for (let i = 0; i < N; i++) {
      const angle = (2 * Math.PI * i) / N - Math.PI / 2;
      const px = cx + philR * Math.cos(angle);
      const py = cy + philR * Math.sin(angle);
      const bx = cx + bowlR * Math.cos(angle);
      const by = cy + bowlR * Math.sin(angle);

      // Rice bowl in front of the sage
      const bowl = document.createElementNS(ns, "circle");
      bowl.setAttribute("cx", bx);
      bowl.setAttribute("cy", by);
      bowl.setAttribute("r", "16");
      bowl.setAttribute("fill", "#f8fafc");
      bowl.setAttribute("stroke", "#94a3b8");
      bowl.setAttribute("stroke-width", "2.5");
      svg.appendChild(bowl);

      // Sage node group
      const pGroup = document.createElementNS(ns, "g");
      pGroup.setAttribute("id", `phil-node-${i}`);
      pGroup.setAttribute("class", "philosopher-node phil-thinking");
      pGroup.setAttribute("transform", `translate(${px}, ${py})`);

      pGroup.addEventListener("click", () => {
        const phil = state.philosophers[i];
        if (!state.isDeadlocked && phil.state === "THINKING") {
          phil.state = "HUNGRY";
          phil.activeLine = 1;
          addLog(I18N[state.lang].logs.hungry(i));
          updateAllUI();
        }
      });

      const ring = document.createElementNS(ns, "circle");
      ring.setAttribute("class", "phil-ring");
      ring.setAttribute("r", "32");
      ring.setAttribute("stroke-width", "3.5");
      pGroup.appendChild(ring);

      const titleTxt = document.createElementNS(ns, "text");
      titleTxt.setAttribute("id", `phil-label-${i}`);
      titleTxt.setAttribute("y", "-4");
      titleTxt.setAttribute("text-anchor", "middle");
      titleTxt.setAttribute("fill", "#f8fafc");
      titleTxt.setAttribute("font-size", "12");
      titleTxt.setAttribute("font-weight", "700");
      pGroup.appendChild(titleTxt);

      const stateTxt = document.createElementNS(ns, "text");
      stateTxt.setAttribute("id", `phil-state-${i}`);
      stateTxt.setAttribute("y", "13");
      stateTxt.setAttribute("text-anchor", "middle");
      stateTxt.setAttribute("fill", "#cbd5e1");
      stateTxt.setAttribute("font-size", "10.5");
      pGroup.appendChild(stateTxt);

      // Eating progress bar
      const progBg = document.createElementNS(ns, "rect");
      progBg.setAttribute("x", "-22");
      progBg.setAttribute("y", "21");
      progBg.setAttribute("width", "44");
      progBg.setAttribute("height", "4");
      progBg.setAttribute("rx", "2");
      progBg.setAttribute("fill", "#0f172a");
      pGroup.appendChild(progBg);

      const progFill = document.createElementNS(ns, "rect");
      progFill.setAttribute("id", `phil-prog-${i}`);
      progFill.setAttribute("x", "-22");
      progFill.setAttribute("y", "21");
      progFill.setAttribute("width", "0");
      progFill.setAttribute("height", "4");
      progFill.setAttribute("rx", "2");
      progFill.setAttribute("fill", "#10b981");
      pGroup.appendChild(progFill);

      svg.appendChild(pGroup);
    }

    // Render spoons placed between bowls
    for (let s = 0; s < N; s++) {
      const sGroup = document.createElementNS(ns, "g");
      sGroup.setAttribute("id", `spoon-node-${s}`);
      sGroup.setAttribute("class", "spoon-group");

      const handle = document.createElementNS(ns, "rect");
      handle.setAttribute("x", "-2.5");
      handle.setAttribute("y", "-16");
      handle.setAttribute("width", "5");
      handle.setAttribute("height", "24");
      handle.setAttribute("rx", "2.5");
      handle.setAttribute("fill", "#cbd5e1");
      sGroup.appendChild(handle);

      const head = document.createElementNS(ns, "ellipse");
      head.setAttribute("cx", "0");
      head.setAttribute("cy", "-19");
      head.setAttribute("rx", "5.5");
      head.setAttribute("ry", "8");
      head.setAttribute("fill", "#f8fafc");
      sGroup.appendChild(head);

      const numTxt = document.createElementNS(ns, "text");
      numTxt.setAttribute("y", "19");
      numTxt.setAttribute("text-anchor", "middle");
      numTxt.setAttribute("fill", "#94a3b8");
      numTxt.setAttribute("font-size", "10");
      numTxt.setAttribute("font-weight", "700");
      numTxt.textContent = `${s + 1}`;
      sGroup.appendChild(numTxt);

      svg.appendChild(sGroup);
    }
  }

  // Update spoon positions and sage states in the SVG scene
  function updateSVGScene() {
    const cx = 300;
    const cy = 260;
    const N = state.count;
    const t = I18N[state.lang];

    state.philosophers.forEach((p, i) => {
      const node = document.getElementById(`phil-node-${i}`);
      const labelEl = document.getElementById(`phil-label-${i}`);
      const stateEl = document.getElementById(`phil-state-${i}`);
      const progEl = document.getElementById(`phil-prog-${i}`);
      if (!node) return;

      node.setAttribute("class", `philosopher-node phil-${p.state.toLowerCase()}`);
      labelEl.textContent = `${t.sagePrefix} ${i + 1}`;
      stateEl.textContent = t.states[p.state];

      if (p.state === "EATING" && p.maxTimer > 0) {
        const ratio = Math.max(0, Math.min(1, p.timer / p.maxTimer));
        progEl.setAttribute("width", String(44 * ratio));
      } else {
        progEl.setAttribute("width", "0");
      }
    });

    // Move spoons toward the holding sage or return them to the table
    state.spoons.forEach((holderId, s) => {
      const sNode = document.getElementById(`spoon-node-${s}`);
      if (!sNode) return;

      let targetAngle;
      let targetRadius;

      if (holderId === null) {
        targetAngle = (2 * Math.PI * s) / N - Math.PI / 2 - Math.PI / N;
        targetRadius = 114;
      } else {
        const philAngle = (2 * Math.PI * holderId) / N - Math.PI / 2;
        const isRightHand = holderId === s;
        targetAngle = philAngle + (isRightHand ? -0.17 : 0.17);
        targetRadius = 165;
      }

      const sx = cx + targetRadius * Math.cos(targetAngle);
      const sy = cy + targetRadius * Math.sin(targetAngle);
      const deg = (targetAngle * 180) / Math.PI + 90;
      sNode.setAttribute("transform", `translate(${sx.toFixed(1)}, ${sy.toFixed(1)}) rotate(${deg.toFixed(1)})`);
    });
  }

  // Update the fairness and starvation metrics table
  function updateMetricsTable() {
    const t = I18N[state.lang];
    const avgMeals =
      state.philosophers.reduce((sum, p) => sum + p.meals, 0) / Math.max(1, state.count);

    dom.metricsTbody.innerHTML = state.philosophers
      .map((p) => {
        const spoonsHeld = [
          p.hasRight ? `R(#${rightSpoonIdx(p.id) + 1})` : null,
          p.hasLeft ? `L(#${leftSpoonIdx(p.id) + 1})` : null
        ]
          .filter(Boolean)
          .join(" + ") || "-";

        const isStarving =
          !state.isDeadlocked &&
          p.state === "HUNGRY" &&
          p.waitSeconds >= 6 &&
          p.meals < avgMeals;

        return `
          <tr>
            <td><strong>${t.sagePrefix} ${p.id + 1}</strong></td>
            <td><span class="state-pill pill-${p.state}">${t.states[p.state]}</span></td>
            <td dir="ltr">${spoonsHeld}</td>
            <td>${p.meals}</td>
            <td>
              ${p.waitSeconds.toFixed(1)}s
              ${isStarving ? `<span class="starve-warn">${t.starveWarning}</span>` : ""}
            </td>
          </tr>
        `;
      })
      .join("");
  }

  // Render and highlight active lines in the pseudocode box
  function renderPseudocode() {
    const lines = PSEUDOCODE[state.algorithm];
    dom.pseudocodeBox.innerHTML = lines
      .map(
        (line, idx) =>
          `<div class="code-line ${idx === state.activeCodeLine ? "active" : ""}">${line}</div>`
      )
      .join("");
  }

  function updatePseudocodeHighlight() {
    const lineEls = dom.pseudocodeBox.querySelectorAll(".code-line");
    lineEls.forEach((el, idx) => {
      el.classList.toggle("active", idx === state.activeCodeLine);
    });
  }

  function setStatusBanner(type, text) {
    dom.statusBanner.className = `status-banner status-${type}`;
    dom.statusText.textContent = text;
  }

  function updateControlButtons() {
    dom.btnStart.disabled = state.isRunning || state.isDeadlocked;
    dom.btnPause.disabled = !state.isRunning;
    dom.btnStep.disabled = state.isRunning || state.isDeadlocked;
  }

  function updateAlgoDescription() {
    const info = I18N[state.lang].algos[state.algorithm];
    dom.algoTitle.textContent = info.title;
    dom.algoDesc.textContent = info.desc;
  }

  function updateAllUI() {
    updateSVGScene();
    updateMetricsTable();
    updatePseudocodeHighlight();
    updateControlButtons();
  }

  // Switch UI language between Arabic and English
  function applyLanguage() {
    const t = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = t.dir;

    dom.langToggle.textContent = t.langBtn;
    document.getElementById("app-title").textContent = t.appTitle;
    document.getElementById("app-subtitle").textContent = t.appSubtitle;
    document.getElementById("lbl-algo").textContent = t.lblAlgo;
    document.getElementById("lbl-count").textContent = t.lblCount;
    document.getElementById("lbl-speed").textContent = t.lblSpeed;
    dom.btnStart.textContent = t.btnStart;
    dom.btnPause.textContent = t.btnPause;
    dom.btnStep.textContent = t.btnStep;
    dom.btnDeadlock.textContent = t.btnDeadlock;
    dom.btnReset.textContent = t.btnReset;
    dom.btnClearLog.textContent = t.btnClearLog;
    document.getElementById("stage-hint").textContent = t.stageHint;
    document.getElementById("lbl-legend-title").textContent = t.lblLegendTitle;
    document.getElementById("leg-thinking").textContent = t.legThinking;
    document.getElementById("leg-hungry").textContent = t.legHungry;
    document.getElementById("leg-eating").textContent = t.legEating;
    document.getElementById("leg-deadlocked").textContent = t.legDeadlocked;
    document.getElementById("os-mapping-text").innerHTML = t.osMapping;
    document.getElementById("lbl-metrics-title").textContent = t.lblMetricsTitle;
    document.getElementById("th-phil").textContent = t.thPhil;
    document.getElementById("th-state").textContent = t.thState;
    document.getElementById("th-spoons").textContent = t.thSpoons;
    document.getElementById("th-meals").textContent = t.thMeals;
    document.getElementById("th-wait").textContent = t.thWait;
    document.getElementById("lbl-code-title").textContent = t.lblCodeTitle;
    document.getElementById("lbl-log-title").textContent = t.lblLogTitle;

    // Update dropdown menu options
    Array.from(dom.algoSelect.options).forEach((opt) => {
      opt.textContent = t.algos[opt.value].option;
    });

    updateAlgoDescription();
    if (state.isDeadlocked) {
      setStatusBanner("deadlock", t.statusDeadlock);
    } else if (state.isRunning) {
      setStatusBanner("normal", t.statusRunning);
    } else {
      setStatusBanner("normal", t.statusReady);
    }
    updateAllUI();
  }

  // Bind UI event listeners
  dom.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    applyLanguage();
  });

  dom.algoSelect.addEventListener("change", (e) => {
    state.algorithm = e.target.value;
    updateAlgoDescription();
    if (state.isDeadlocked) {
      initSimulation();
    } else {
      renderPseudocode();
    }
  });

  dom.countSlider.addEventListener("input", (e) => {
    state.count = Number(e.target.value);
    dom.countValue.textContent = state.count;
    initSimulation();
  });

  dom.speedSlider.addEventListener("input", (e) => {
    state.speed = Number(e.target.value);
    dom.speedValue.textContent = `${state.speed}x`;
    restartLoopIfRunning();
  });

  dom.btnStart.addEventListener("click", startLoop);

  dom.btnPause.addEventListener("click", () => {
    stopLoop();
    setStatusBanner("normal", I18N[state.lang].statusPaused);
  });

  dom.btnStep.addEventListener("click", () => {
    stopLoop();
    stepSimulation();
    if (!state.isDeadlocked) {
      setStatusBanner("normal", I18N[state.lang].statusPaused);
    }
  });

  dom.btnDeadlock.addEventListener("click", triggerForceDeadlock);
  dom.btnReset.addEventListener("click", initSimulation);
  dom.btnClearLog.addEventListener("click", () => {
    dom.eventLog.innerHTML = "";
  });

  // Initial setup on page load
  applyLanguage();
  initSimulation();
})();