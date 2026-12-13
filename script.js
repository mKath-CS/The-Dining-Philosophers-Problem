(() => {
  "use strict";

  // Bilingual dictionary (Arabic / English)
  const I18N = {
    ar: {
      dir: "rtl",
      langBtn: "English",
      langButtonAria: "التبديل إلى الإنجليزية",
      companionLabel: "افتح رفيق المختبر",
      companionCloseLabel: "أغلق رفيق المختبر",
      companionNudge: "أنا هنا إن احتجت إلى تلميح. اضغط على علامة الاستفهام لأشرح لك ما يحدث حول الطاولة.",
      companionTitle: "رفيق المختبر",
      companionTips: {
        paused: "المحاكاة متوقفة مؤقتًا. استخدم «خطوة بخطوة» لتتبع طلب الموارد التالي.",
        deadlock: "هذا جمود: كل فيلسوف يمسك ملعقة وينتظر الثانية، فتوقّف التقدم. بدّل الخوارزمية لكسر حلقة الانتظار."
      },
      companionAlgorithmTips: {
        naive: "الملاعق موارد حصرية دائمًا. في الوضع الساذج يلتقط الجميع اليمنى أولًا؛ وقد ينتظر كل فيلسوف اليسرى فتتشكل حلقة جمود.",
        asymmetric: "الملاعق موارد حصرية دائمًا. يتبادل الفلاسفة ترتيب التقاط اليمنى واليسرى، فيُكسر الانتظار الدائري.",
        arbitrator: "في تحديد السعة، يسمح المحكّم لما يصل إلى N−1 فيلسوفًا فقط بطلب الملاعق؛ فيبقى واحد خارج المنافسة وتنكسر حلقة الجمود. وتظل كل ملعقة حصرية.",
        monitor: "الملاعق موارد حصرية دائمًا. يمنح المراقب الملعقتين معًا فقط؛ فلا ينتظر فيلسوف وهو ممسك بواحدة."
      },
      welcomeKicker: "مختبر التزامن",
      welcomeTitle: "خمسة فلاسفة.<br><em>موارد مشتركة.</em><br>هل ينتظر النظام إلى الأبد؟",
      welcomeDescription: "على طاولة واحدة، لكل مفكر جاران وملعقتان فقط. راقب كيف تتحول محاولة التعاون إلى انتظار دائري، واكتشف كيف تكسر الخوارزميات الحلقة.",
      welcomeEntering: "جارٍ تهيئة المختبر",
      welcomeSkip: "تخطّي المقدمة",
      brandOverline: "مختبر التزامن",
      liveLabel: "محاكاة حية",
      appTitle: "عشاء الفلاسفة",
      appSubtitle: "مختبر تفاعلي لمشكلة التزامن والجمود في نظم التشغيل",
      controlsKicker: "لوحة التجربة",
      controlsTitle: "اضبط شروط الطاولة",
      controlReadout: "النظام مستعد للاستكشاف",
      controlReadouts: { ready: "النظام مستعد للاستكشاف", running: "تُراقب حركة الموارد الآن", paused: "المحاكاة متوقفة مؤقتاً", deadlock: "رُصد انتظار دائري مغلق" },
      ariaControls: "عناصر التحكم في المحاكاة",
      ariaTelemetry: "مؤشرات المحاكاة",
      ariaBrand: "مختبر عشاء الفلاسفة",
      lblAlgo: "خوارزمية الحل",
      lblCount: "الفلاسفة",
      lblSpeed: "سرعة الزمن",
      countAria: "عدد الفلاسفة",
      speedAria: "سرعة المحاكاة",
      btnStart: "تشغيل",
      btnPause: "إيقاف مؤقت",
      btnStep: "خطوة بخطوة",
      btnDeadlock: "افتعال الجمود",
      btnReset: "إعادة ضبط",
      btnClearLog: "مسح السجل",
      stageKicker: "منظور علوي · موارد مشتركة",
      stageTitle: "الطاولة الدائرية",
      stageLive: "مباشر",
      svgLabel: "مشهد تفاعلي لطاولة الفلاسفة",
      stageHint: "انقر على أي فيلسوف يفكر ليطلب الملاعق، أو استخدم مفتاح الإدخال.",
      centerLabel: "مجمع الموارد",
      philosopherAction: "اضغط لتحويله إلى جائع.",
      philosopherUnavailable: "حالته لا تقبل التغيير الآن.",
      spoonFree: (number) => `الملعقة ${number} متاحة على الطاولة`,
      spoonHeld: (number, philosopher) => `الملعقة ${number} يحملها الفيلسوف ${philosopher}`,
      resourceNote: (count) => `${count} عمليات · ${count} موارد`,
      legendKicker: "مفتاح المشهد",
      lblLegendTitle: "حالات التنفيذ",
      legendThinkingName: "يفكر",
      legendHungryName: "جائع",
      legendEatingName: "يأكل",
      legendDeadlockedName: "جمود",
      legThinking: "تنفيذ مستقل · لا يحجز مورداً",
      legHungry: "ينتظر الحصول على الموارد",
      legEating: "يحجز الموردين · Critical Section",
      legDeadlocked: "انتظار دائري مغلق · Deadlock",
      osMapping: "<span class=\"mapping-label\">في نظام التشغيل</span><span>الفيلسوف <b>عملية (Process)</b> <i>·</i> الملعقة <b>مورد مشترك (Mutex)</b></span>",
      metricsKicker: "إنصاف الموارد",
      metricsLive: "حي",
      metricsFootnote: "تتبع زمن انتظار كل عملية لاكتشاف خطر Starvation.",
      lblMetricsTitle: "مؤشرات الانتظار",
      thPhil: "الفيلسوف",
      thState: "الحالة",
      thSpoons: "الملاعق",
      thMeals: "وجبات",
      thWait: "انتظار",
      codeKicker: "منطق التنفيذ",
      codeLanguage: "شيفرة كاذبة",
      pseudocodeLabel: "الشيفرة التوضيحية للخوارزمية المختارة",
      lblCodeTitle: "شيفرة توضيحية حية",
      logKicker: "أثر زمني",
      lblLogTitle: "سجل الأحداث",
      footerCaption: "مختبر عشاء الفلاسفة",
      footerNote: "دراسة تفاعلية لمشكلة التزامن · نظم التشغيل",
      sceneCoordinate: "مختبر التزامن",
      speedUnit: "×",
      sagePrefix: "فيلسوف",
      statusTags: { ready: "مستعد", running: "يعمل", paused: "متوقف", deadlock: "جمود" },
      states: {
        THINKING: "يفكر",
        HUNGRY: "جائع",
        EATING: "يأكل",
        DEADLOCKED: "جمود تام"
      },
      statusReady: "النظام جاهز. اضغط تشغيل أو انقر على فيلسوف ليبدأ طلب الموارد.",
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
        hungry: (id) => `الفيلسوف ${id + 1} جاع وبدأ طلب الملاعق.`,
        pickRight: (id, s) => `الفيلسوف ${id + 1} التقط الملعقة اليمنى (#${s + 1}).`,
        pickLeft: (id, s) => `الفيلسوف ${id + 1} التقط الملعقة اليسرى (#${s + 1}).`,
        pickBoth: (id, r, l) => `الفيلسوف ${id + 1} حجز الملعقتين (#${r + 1} و #${l + 1}) ذرياً وبدأ الأكل.`,
        eat: (id) => `الفيلسوف ${id + 1} بدأ تناول الأرز.`,
        finish: (id) => `الفيلسوف ${id + 1} أنهى وجبته وأعاد الملاعق للطاولة.`,
        deadlock: "🚨 توقف النظام: جميع الحكماء في حالة جمود تام (Deadlock)!",
        forceDeadlock: "⚡ تم افتعال الجمود: جميع الحكماء جائعون وأمسك كلٌّ منهم بملعقته اليمنى!"
      }
    },
    en: {
      dir: "ltr",
      langBtn: "عربي",
      langButtonAria: "Switch to Arabic",
      companionLabel: "Open the lab companion",
      companionCloseLabel: "Close the lab companion",
      companionNudge: "Need a hint? Tap the question mark and I’ll explain what is happening around the table.",
      companionTitle: "LAB COMPANION",
      companionTips: {
        paused: "The simulation is paused. Use Step to follow the next resource request.",
        deadlock: "Deadlock: every philosopher holds one spoon and waits for another, so no one can proceed. Switch algorithms to break the cycle."
      },
      companionAlgorithmTips: {
        naive: "Spoons stay exclusive resources. In the naive approach, everyone picks up the right spoon first, so all can wait in a deadlock cycle.",
        asymmetric: "Spoons stay exclusive resources. Philosophers alternate pickup order, breaking the circular-wait cycle.",
        arbitrator: "Capacity limit: the arbitrator lets at most N−1 philosophers request spoons at once, keeping a full deadlock cycle from forming. Each spoon remains exclusive.",
        monitor: "Spoons stay exclusive resources. The monitor grants both spoons together, so nobody waits while holding just one."
      },
      welcomeKicker: "CONCURRENCY LAB",
      welcomeTitle: "Five philosophers.<br><em>Shared resources.</em><br>Will the system wait forever?",
      welcomeDescription: "At one table, each thinker has two neighbors and only two spoons. Watch cooperation turn into circular waiting, then see how algorithms break the loop.",
      welcomeEntering: "PREPARING THE LAB",
      welcomeSkip: "Skip introduction",
      brandOverline: "CONCURRENCY LAB",
      liveLabel: "LIVE SIMULATION",
      appTitle: "Dining Philosophers",
      appSubtitle: "An interactive lab for concurrency and deadlock in operating systems",
      controlsKicker: "EXPERIMENT CONTROLS",
      controlsTitle: "Set the table conditions",
      controlReadout: "Ready to explore",
      controlReadouts: { ready: "Ready to explore", running: "Watching resources move", paused: "Simulation paused", deadlock: "Circular wait detected" },
      ariaControls: "Simulation controls",
      ariaTelemetry: "Simulation telemetry",
      ariaBrand: "Dining Philosophers Lab",
      lblAlgo: "Solution algorithm",
      lblCount: "Philosophers",
      lblSpeed: "Simulation speed",
      countAria: "Number of philosophers",
      speedAria: "Simulation speed",
      btnStart: "Start",
      btnPause: "Pause",
      btnStep: "Step",
      btnDeadlock: "Force deadlock",
      btnReset: "Reset",
      btnClearLog: "Clear log",
      stageKicker: "TOP VIEW · SHARED RESOURCES",
      stageTitle: "The round table",
      stageLive: "LIVE",
      svgLabel: "Interactive scene of the philosophers' table",
      stageHint: "Select any thinking philosopher to request the spoons, or press Enter.",
      centerLabel: "RESOURCE POOL",
      philosopherAction: "Activate to become hungry.",
      philosopherUnavailable: "This state cannot be changed now.",
      spoonFree: (number) => `Spoon ${number} is available on the table`,
      spoonHeld: (number, philosopher) => `Spoon ${number} is held by philosopher ${philosopher}`,
      resourceNote: (count) => `${count} processes · ${count} resources`,
      legendKicker: "SCENE KEY",
      lblLegendTitle: "Execution states",
      legendThinkingName: "Thinking",
      legendHungryName: "Hungry",
      legendEatingName: "Eating",
      legendDeadlockedName: "Deadlocked",
      legThinking: "Independent execution · no resource held",
      legHungry: "Waiting to acquire resources",
      legEating: "Resources held · Critical Section",
      legDeadlocked: "Circular wait · Deadlock",
      osMapping: "<span class=\"mapping-label\">OPERATING SYSTEM</span><span>Philosopher <b>Process</b> <i>·</i> Spoon <b>Shared resource (Mutex)</b></span>",
      metricsKicker: "RESOURCE FAIRNESS",
      metricsLive: "LIVE",
      metricsFootnote: "Track each process's wait time to spot Starvation risk.",
      lblMetricsTitle: "Wait metrics",
      thPhil: "Philosopher",
      thState: "State",
      thSpoons: "Spoons",
      thMeals: "Meals",
      thWait: "Wait Time",
      codeKicker: "EXECUTION LOGIC",
      codeLanguage: "PSEUDOCODE",
      pseudocodeLabel: "Pseudocode for the selected algorithm",
      lblCodeTitle: "Live pseudocode",
      logKicker: "EVENT TRACE",
      lblLogTitle: "Event log",
      footerCaption: "Dining Philosophers Lab",
      footerNote: "Interactive study of concurrency · Operating systems",
      sceneCoordinate: "SYNC LAB",
      speedUnit: "×",
      sagePrefix: "Philosopher",
      statusTags: { ready: "READY", running: "RUNNING", paused: "PAUSED", deadlock: "DEADLOCK" },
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

  function loadSavedLanguage() {
    try {
      return localStorage.getItem("dining-philosophers-language") === "en" ? "en" : "ar";
    } catch (error) {
      return "ar";
    }
  }

  // Central simulation state
  const state = {
    lang: loadSavedLanguage(),
    count: 5,
    algorithm: "naive",
    speed: 1,
    isRunning: false,
    isDeadlocked: false,
    statusMode: "ready",
    tickCounter: 0,
    timerId: null,
    philosophers: [],
    spoons: [], // null if free, or the ID of the sage holding it
    activeCodeLine: 0,
    eventEntries: []
  };

  // DOM element references
  const dom = {
    welcomeScreen: document.getElementById("welcome-screen"),
    welcomeSkip: document.getElementById("welcome-skip"),
    companion: document.getElementById("lab-companion"),
    companionToggle: document.getElementById("companion-toggle"),
    companionPanel: document.getElementById("companion-panel"),
    companionMessage: document.getElementById("companion-message"),
    companionPrompt: document.getElementById("companion-prompt"),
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
    state.statusMode = "ready";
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
      activeLine: 0,
      successPulse: false
    }));

    state.eventEntries = [];
    dom.eventLog.innerHTML = "";
    setStatusBanner("normal", I18N[state.lang].statusReady, "ready");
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
    setStatusBanner("normal", I18N[state.lang].statusRunning, "running");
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
  function addLog(message, isDeadlock = false, localization = null) {
    const record = { message, isDeadlock, localization, tick: state.tickCounter };
    state.eventEntries.push(record);
    if (state.eventEntries.length > 60) state.eventEntries.shift();
    dom.eventLog.prepend(createLogElement(record));
    while (dom.eventLog.children.length > 60) dom.eventLog.removeChild(dom.eventLog.lastChild);
  }

  function createLogElement(record) {
    const t = I18N[state.lang];
    const secs = String(Math.floor(record.tick * 0.25)).padStart(2, "0");
    let message = record.message;
    if (record.localization) {
      const localized = t.logs[record.localization.key];
      message = typeof localized === "function" ? localized(...record.localization.args) : localized;
    }
    const entry = document.createElement("div");
    entry.className = record.isDeadlock ? "log-entry log-deadlock" : "log-entry";
    const time = document.createElement("strong");
    time.textContent = `[00:${secs}]`;
    const content = document.createElement("span");
    content.textContent = message;
    entry.append(time, content);
    return entry;
  }

  function renderEventLog() {
    const liveMode = dom.eventLog.getAttribute("aria-live") || "polite";
    dom.eventLog.setAttribute("aria-live", "off");
    dom.eventLog.replaceChildren(...state.eventEntries.slice().reverse().map(createLogElement));
    dom.eventLog.setAttribute("aria-live", liveMode);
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
          addLog(t.logs.hungry(id), false, { key: "hungry", args: [id] });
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
          p.successPulse = true;
          window.setTimeout(() => {
            p.successPulse = false;
            updateSVGScene();
          }, 1100);
          p.timer = randInt(6, 15);
          p.activeLine = state.algorithm === "monitor" ? 4 : 5;
          state.activeCodeLine = p.activeLine;
          addLog(t.logs.finish(id), false, { key: "finish", args: [id] });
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
          addLog(t.logs.pickRight(p.id, rIdx), false, { key: "pickRight", args: [p.id, rIdx] });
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
            addLog(t.logs.pickRight(p.id, rIdx), false, { key: "pickRight", args: [p.id, rIdx] });
          } else {
            p.hasLeft = true;
            addLog(t.logs.pickLeft(p.id, lIdx), false, { key: "pickLeft", args: [p.id, lIdx] });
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
          addLog(t.logs.pickRight(p.id, rIdx), false, { key: "pickRight", args: [p.id, rIdx] });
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
        addLog(t.logs.pickBoth(p.id, rIdx, lIdx), false, { key: "pickBoth", args: [p.id, rIdx, lIdx] });
      }
    }
  }

  function startEating(p, eatCodeLine, t) {
    p.state = "EATING";
    p.maxTimer = randInt(7, 12);
    p.timer = p.maxTimer;
    p.activeLine = eatCodeLine;
    state.activeCodeLine = eatCodeLine;
    addLog(t.logs.eat(p.id), false, { key: "eat", args: [p.id] });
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
      setStatusBanner("deadlock", t.statusDeadlock, "deadlock");
      addLog(t.logs.deadlock, true, { key: "deadlock", args: [] });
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
    addLog(I18N[state.lang].logs.forceDeadlock, true, { key: "forceDeadlock", args: [] });
    checkDeadlock();
    updateAllUI();
  }

  // Build the illustrated table and its featureless, masked philosophers.
  function buildSVGScene() {
    const svg = dom.tableSvg;
    const ns = "http://www.w3.org/2000/svg";
    const cx = 300;
    const cy = 260;
    const N = state.count;
    const make = (tag, attrs = {}, parent = svg) => {
      const el = document.createElementNS(ns, tag);
      Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
      parent.appendChild(el);
      return el;
    };
    svg.innerHTML = "";

    const defs = make("defs");
    const gradient = (id, type, attrs, stops) => {
      const grad = make(type, { id, ...attrs }, defs);
      stops.forEach(([offset, color, opacity]) => make("stop", { offset, "stop-color": color, ...(opacity ? { "stop-opacity": opacity } : {}) }, grad));
    };
    gradient("tableFill", "radialGradient", { cx: "48%", cy: "42%", r: "72%" }, [["0%", "#163d55"], ["72%", "#0b263a"], ["100%", "#081a2b"]]);
    gradient("centerFill", "radialGradient", { cx: "38%", cy: "30%", r: "78%" }, [["0%", "#163b50"], ["100%", "#071827"]]);
    gradient("maskFill", "radialGradient", { cx: "38%", cy: "26%", r: "78%" }, [["0%", "#35576b"], ["100%", "#081722"]]);
    gradient("spoonMetal", "linearGradient", { x1: "0", y1: "0", x2: "1", y2: "0" }, [["0%", "#5f9caf"], ["38%", "#d7f6fb"], ["100%", "#75b4c7"]]);
    [["softGlow", 2.1], ["tinyGlow", 1.5], ["cyanGlow", 4], ["goldGlow", 3.5], ["redGlow", 4.5]].forEach(([id, blur]) => {
      const filter = make("filter", { id, x: "-60%", y: "-60%", width: "220%", height: "220%" }, defs);
      const gaussian = make("feGaussianBlur", { stdDeviation: blur }, filter);
      gaussian.setAttribute("result", "glow");
      const merge = make("feMerge", {}, filter);
      make("feMergeNode", { in: "glow" }, merge);
      make("feMergeNode", { in: "SourceGraphic" }, merge);
    });

    make("ellipse", { cx, cy: cy + 7, rx: 185, ry: 173, class: "table-aura" });
    make("circle", { cx, cy, r: 151, class: "table-rim" });
    make("circle", { cx, cy, r: 143, class: "table-inner-rim" });
    make("circle", { cx, cy, r: 131, class: "table-inlay" });
    make("circle", { cx, cy, r: 147, class: "table-highlight" });

    for (let i = 0; i < N; i++) {
      const angle = (2 * Math.PI * i) / N - Math.PI / 2;
      make("line", {
        x1: (cx + 147 * Math.cos(angle)).toFixed(2), y1: (cy + 147 * Math.sin(angle)).toFixed(2),
        x2: (cx + 196 * Math.cos(angle)).toFixed(2), y2: (cy + 196 * Math.sin(angle)).toFixed(2),
        class: "spoon-connection"
      });
    }

    const deadlockLayer = make("g", { id: "deadlock-loop-layer", display: "none", "aria-hidden": "true" });
    make("circle", { cx, cy, r: 174, class: "deadlock-loop" }, deadlockLayer);
    for (let i = 0; i < N; i++) {
      const angle = (2 * Math.PI * i) / N - Math.PI / 2;
      const x = cx + 174 * Math.cos(angle);
      const y = cy + 174 * Math.sin(angle);
      make("path", { d: "M -5 -4 L 5 0 L -5 4 Z", transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${((angle * 180) / Math.PI) + 90})`, class: "deadlock-arrow" }, deadlockLayer);
    }

    // Central shared-resource pool.
    make("circle", { cx, cy, r: 42, class: "table-center" });
    make("path", { d: `M ${cx - 13} ${cy - 5} Q ${cx} ${cy + 2} ${cx + 13} ${cy - 5} L ${cx + 10} ${cy + 7} Q ${cx} ${cy + 13} ${cx - 10} ${cy + 7} Z`, class: "center-rice" });
    make("path", { d: `M ${cx - 10} ${cy - 6} Q ${cx} ${cy - 1} ${cx + 10} ${cy - 6}`, fill: "none", stroke: "#f4d9a4", "stroke-width": "1.5", "stroke-linecap": "round" });
    make("path", { d: `M ${cx - 4} ${cy - 15} Q ${cx - 8} ${cy - 20} ${cx - 3} ${cy - 23} M ${cx + 4} ${cy - 15} Q ${cx + 8} ${cy - 20} ${cx + 3} ${cy - 23}`, fill: "none", stroke: "#75cbdc", "stroke-width": "1.1", "stroke-linecap": "round", opacity: ".7" });
    const centerLabel = make("text", { id: "center-label", x: cx, y: cy + 27, class: "center-label", "text-anchor": "middle" });

    // Distinct, upright philosophers with featureless masks and individual hats.
    const hats = [
      {
        crown: "M -13 -15 C -12 -24 -10 -34 -7 -36 C -3 -38 -2 -32 0 -32 C 2 -32 3 -38 7 -36 C 10 -34 12 -24 13 -15 Q 0 -12 -13 -15 Z",
        brim: "M -13 -16 C -24 -18 -36 -17 -39 -13 C -42 -9 -28 -6 -15 -8 Q 0 -4 15 -8 C 28 -6 42 -9 39 -13 C 36 -17 24 -18 13 -16 Q 0 -12 -13 -16 Z",
        band: "M -12 -20 Q 0 -16 12 -20",
        fold: "M -9 -34 Q -6 -28 -3 -22 M 9 -34 Q 6 -28 3 -22",
        brimLine: "M -33 -10 Q 0 -1 33 -10"
      },
      {
        crown: "M -12 -15 C -11 -25 -9 -36 -6 -39 Q -2 -41 0 -34 Q 3 -41 7 -38 C 10 -34 12 -24 13 -15 Q 0 -12 -12 -15 Z",
        brim: "M -12 -16 C -25 -19 -38 -17 -40 -13 C -42 -9 -28 -6 -15 -8 Q 0 -5 15 -8 C 28 -6 42 -9 40 -13 C 38 -17 25 -19 12 -16 Z",
        band: "M -11 -21 Q 0 -17 11 -21",
        fold: "M -8 -36 Q -5 -28 -2 -22 M 8 -35 Q 5 -28 2 -22",
        brimLine: "M -35 -10 Q 0 -2 35 -10"
      },
      {
        crown: "M -14 -15 Q -12 -25 -9 -34 Q -5 -39 -1 -33 Q 1 -31 4 -34 Q 8 -39 11 -34 Q 14 -25 14 -15 Q 0 -11 -14 -15 Z",
        brim: "M -14 -16 C -24 -18 -35 -17 -38 -13 Q -41 -8 -26 -6 Q 0 -3 26 -6 Q 41 -8 38 -13 C 35 -17 24 -18 14 -16 Q 0 -12 -14 -16 Z",
        band: "M -12 -20 Q -5 -17 0 -19 Q 6 -16 12 -20",
        fold: "M -10 -32 Q -6 -26 -4 -21 M 10 -32 Q 6 -26 4 -21",
        brimLine: "M -31 -9 Q 0 -1 31 -9"
      },
      {
        crown: "M -13 -15 L -11 -31 Q -9 -37 -3 -36 Q 0 -34 2 -36 Q 9 -38 11 -31 L 14 -15 Q 0 -12 -13 -15 Z",
        brim: "M -13 -16 C -24 -18 -37 -17 -39 -13 Q -42 -8 -28 -7 Q -15 -8 0 -4 Q 15 -8 28 -7 Q 42 -8 39 -13 C 37 -17 24 -18 13 -16 Z",
        band: "M -11 -21 Q 0 -18 11 -21",
        fold: "M -8 -33 Q -5 -27 -3 -22 M 9 -33 Q 5 -27 3 -22",
        brimLine: "M -32 -10 Q -14 -6 0 -7 Q 14 -6 32 -10"
      },
      {
        crown: "M -14 -15 C -13 -25 -12 -34 -8 -37 Q -3 -39 0 -33 Q 4 -39 9 -36 C 12 -32 13 -23 15 -15 Q 1 -12 -14 -15 Z",
        brim: "M -14 -16 C -25 -18 -37 -17 -40 -13 Q -42 -8 -27 -6 Q 0 -3 27 -6 Q 42 -8 40 -13 C 37 -17 25 -18 14 -16 Z",
        band: "M -12 -20 Q 0 -17 12 -20",
        fold: "M -10 -34 Q -6 -27 -3 -21 M 10 -33 Q 6 -27 3 -21",
        brimLine: "M -34 -9 Q 0 -1 34 -9"
      }
    ];

    for (let i = 0; i < N; i++) {
      const angle = (2 * Math.PI * i) / N - Math.PI / 2;
      const px = cx + 208 * Math.cos(angle);
      const py = cy + 208 * Math.sin(angle);
      const variant = i % hats.length;
      const hat = hats[variant];
      const node = make("g", {
        id: `phil-node-${i}`,
        class: `philosopher-node phil-thinking identity-${variant}`,
        transform: `translate(${px.toFixed(1)}, ${py.toFixed(1)})`,
        role: "button",
        tabindex: "0",
        "aria-disabled": "false"
      });
      const title = make("title", {}, node);
      title.setAttribute("id", `phil-title-${i}`);
      make("circle", { r: 43, class: "phil-ring" }, node);

      const character = make("g", { class: `character identity-${variant}` }, node);
      make("path", { d: "M -20 20 Q -19 7 -11 3 L -8 -3 Q 0 -8 8 -3 L 11 3 Q 19 7 20 20 Q 0 26 -20 20 Z", class: "character-cloak" }, character);
      make("path", { d: "M -12 3 Q 0 11 12 3 L 8 11 Q 0 16 -8 11 Z", class: "character-collar" }, character);
      make("path", { d: "M -14 -8 Q -16 -23 -10 -27 Q 0 -33 10 -27 Q 16 -22 14 -8 L 10 1 Q 0 7 -10 1 Z", class: "character-hood" }, character);
      make("ellipse", { cx: 0, cy: -12, rx: 8.5, ry: 10.5, class: "character-mask" }, character);
      make("path", { d: "M -6 -18 Q 0 -22 6 -18", class: "mask-glint" }, character);
      make("path", { d: hat.brim, class: "hat-brim" }, character);
      make("path", { d: hat.brimLine, class: "hat-brim-line" }, character);
      make("path", { d: hat.crown, class: "hat-crown" }, character);
      make("path", { d: hat.fold, class: "hat-fold" }, character);
      make("path", { d: hat.band, class: "hat-band" }, character);
      make("circle", { cx: variant % 2 === 0 ? 10 : -10, cy: -20, r: 1.8, class: "hat-jewel" }, character);
      make("path", { d: "M -8 14 Q 0 18 8 14", class: "robe-stitch" }, character);

      make("text", { id: `phil-label-${i}`, y: 29, class: "phil-label" }, node);
      make("text", { id: `phil-state-${i}`, y: 39, class: "phil-state" }, node);
      make("rect", { x: -22, y: 43, width: 44, height: 3.5, rx: 1.75, class: "phil-progress-track" }, node);
      make("rect", { id: `phil-prog-${i}`, x: -22, y: 43, width: 0, height: 3.5, rx: 1.75, class: "phil-progress" }, node);

      const activate = () => {
        const philosopher = state.philosophers[i];
        if (!state.isDeadlocked && philosopher.state === "THINKING") {
          philosopher.state = "HUNGRY";
          philosopher.activeLine = 1;
          addLog(I18N[state.lang].logs.hungry(i), false, { key: "hungry", args: [i] });
          updateAllUI();
        }
      };
      node.addEventListener("click", (event) => {
        activate();
        if (event.detail > 0 && document.activeElement === node && typeof node.blur === "function") {
          node.blur();
        }
      });
      node.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate();
        }
      });
    }

    // Each spoon is an actual shared resource that travels to its holder.
    for (let s = 0; s < N; s++) {
      const spoon = make("g", { id: `spoon-node-${s}`, class: "spoon-group", role: "img" });
      make("rect", { x: -1.6, y: -15, width: 3.2, height: 23, rx: 1.6, class: "spoon-handle" }, spoon);
      make("ellipse", { cx: 0, cy: -18, rx: 4.5, ry: 6.5, class: "spoon-head" }, spoon);
      make("text", { y: 17, class: "spoon-number" }, spoon).textContent = `${s + 1}`;
    }
    updateSVGScene();
  }

  // Update labels, access names, the deadlock cycle, and animated spoon positions.
  function updateSVGScene() {
    const cx = 300;
    const cy = 260;
    const N = state.count;
    const t = I18N[state.lang];
    const centerLabel = document.getElementById("center-label");
    if (centerLabel) centerLabel.textContent = t.centerLabel;
    dom.tableSvg.setAttribute("aria-label", t.svgLabel);

    state.philosophers.forEach((p, i) => {
      const node = document.getElementById(`phil-node-${i}`);
      const labelEl = document.getElementById(`phil-label-${i}`);
      const stateEl = document.getElementById(`phil-state-${i}`);
      const progEl = document.getElementById(`phil-prog-${i}`);
      const titleEl = document.getElementById(`phil-title-${i}`);
      if (!node) return;

      node.setAttribute("class", `philosopher-node phil-${p.state.toLowerCase()} identity-${i % 5}${p.successPulse ? " phil-success" : ""}`);
      node.setAttribute("aria-label", `${t.sagePrefix} ${i + 1}: ${t.states[p.state]}. ${p.state === "THINKING" ? t.philosopherAction : t.philosopherUnavailable}`);
      node.setAttribute("aria-disabled", String(p.state !== "THINKING" || state.isDeadlocked));
      labelEl.textContent = `${t.sagePrefix} ${i + 1}`;
      stateEl.textContent = t.states[p.state];
      titleEl.textContent = `${t.sagePrefix} ${i + 1} · ${t.states[p.state]}`;

      if (p.state === "EATING" && p.maxTimer > 0) {
        const ratio = Math.max(0, Math.min(1, p.timer / p.maxTimer));
        progEl.setAttribute("width", String(44 * ratio));
      } else {
        progEl.setAttribute("width", "0");
      }
    });

    const deadlockLayer = document.getElementById("deadlock-loop-layer");
    if (deadlockLayer) {
      deadlockLayer.setAttribute("display", state.isDeadlocked ? "inline" : "none");
    }

    state.spoons.forEach((holderId, s) => {
      const spoonNode = document.getElementById(`spoon-node-${s}`);
      if (!spoonNode) return;
      spoonNode.classList.toggle("spoon-held", holderId !== null);
      spoonNode.setAttribute("aria-label", holderId === null ? t.spoonFree(s + 1) : t.spoonHeld(s + 1, holderId + 1));

      let targetAngle;
      let targetRadius;
      if (holderId === null) {
        targetAngle = (2 * Math.PI * s) / N - Math.PI / 2 - Math.PI / N;
        targetRadius = 119;
      } else {
        const philAngle = (2 * Math.PI * holderId) / N - Math.PI / 2;
        const isRightHand = holderId === s;
        targetAngle = philAngle + (isRightHand ? -0.17 : 0.17);
        targetRadius = 168;
      }
      const sx = cx + targetRadius * Math.cos(targetAngle);
      const sy = cy + targetRadius * Math.sin(targetAngle);
      const deg = (targetAngle * 180) / Math.PI + 90;
      spoonNode.setAttribute("transform", `translate(${sx.toFixed(1)}, ${sy.toFixed(1)}) rotate(${deg.toFixed(1)})`);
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
            <td dir="ltr">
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

  let companionTypingTimer = null;
  let companionGestureTimer = null;
  let companionAttentionTimer = null;
  let companionHasBeenSeen = false;

  function typeCompanionMessage(message) {
    if (companionTypingTimer) {
      clearTimeout(companionTypingTimer);
      companionTypingTimer = null;
    }

    const messageNode = dom.companionMessage;
    messageNode.dataset.fullMessage = message;
    messageNode.setAttribute("aria-live", "off");
    messageNode.classList.remove("is-typing");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      messageNode.textContent = message;
      messageNode.setAttribute("aria-live", "polite");
      return;
    }

    const characters = typeof Intl.Segmenter === "function"
      ? Array.from(new Intl.Segmenter(state.lang, { granularity: "grapheme" }).segment(message), (part) => part.segment)
      : Array.from(message);
    let index = 0;
    messageNode.textContent = "";
    messageNode.classList.add("is-typing");

    const typeNextCharacter = () => {
      messageNode.textContent += characters[index];
      index += 1;
      if (index < characters.length) {
        companionTypingTimer = window.setTimeout(typeNextCharacter, 24);
      } else {
        companionTypingTimer = null;
        messageNode.classList.remove("is-typing");
        messageNode.setAttribute("aria-live", "polite");
      }
    };

    companionTypingTimer = window.setTimeout(typeNextCharacter, 24);
  }

  function setCompanionMessage(message) {
    if (dom.companionPanel.hidden) {
      if (companionTypingTimer) {
        clearTimeout(companionTypingTimer);
        companionTypingTimer = null;
      }
      dom.companionMessage.dataset.fullMessage = message;
      dom.companionMessage.textContent = message;
      dom.companionMessage.classList.remove("is-typing");
      dom.companionMessage.setAttribute("aria-live", "polite");
      return;
    }
    typeCompanionMessage(message);
  }

  function getCompanionMessage(mode = state.statusMode) {
    const t = I18N[state.lang];
    if (mode === "deadlock") return t.companionTips.deadlock;

    const algorithmTip = t.companionAlgorithmTips[state.algorithm];
    return mode === "paused" ? `${algorithmTip} ${t.companionTips.paused}` : algorithmTip;
  }

  function updateCompanionToggleLabel(isOpen) {
    const t = I18N[state.lang];
    dom.companionToggle.setAttribute("aria-label", isOpen ? t.companionCloseLabel : t.companionLabel);
    dom.companionPrompt.textContent = isOpen ? "×" : "?";
  }

  function showCompanionInvitation() {
    companionAttentionTimer = null;
    if (companionHasBeenSeen || !dom.companionPanel.hidden) return;

    companionHasBeenSeen = true;
    dom.companionPanel.hidden = false;
    dom.companionToggle.setAttribute("aria-expanded", "true");
    dom.companion.classList.add("is-open", "is-inviting");
    updateCompanionToggleLabel(true);
    typeCompanionMessage(I18N[state.lang].companionNudge);
    companionGestureTimer = window.setTimeout(() => {
      dom.companion.classList.remove("is-inviting");
      companionGestureTimer = null;
    }, 1550);
  }

  function setStatusBanner(type, text, mode = null) {
    const t = I18N[state.lang];
    state.statusMode = mode || (type === "deadlock" ? "deadlock" : state.isRunning ? "running" : "ready");
    dom.statusBanner.className = `status-banner status-${type}`;
    dom.statusText.textContent = text;
    document.getElementById("status-tag").textContent = t.statusTags[state.statusMode];
    document.getElementById("control-readout-text").textContent = t.controlReadouts[state.statusMode];
    dom.companion.dataset.mood = state.statusMode;
    setCompanionMessage(getCompanionMessage(state.statusMode));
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
    document.getElementById("resource-note").textContent = I18N[state.lang].resourceNote(state.count);
  }

  // Switch UI language between Arabic and English
  function applyLanguage() {
    const t = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = t.dir;
    document.title = state.lang === "ar" ? "مختبر عشاء الفلاسفة" : "Dining Philosophers Lab";

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };
    document.getElementById("welcome-title").innerHTML = t.welcomeTitle;
    setText("welcome-kicker", t.welcomeKicker);
    setText("welcome-description", t.welcomeDescription);
    setText("welcome-entering", t.welcomeEntering);
    setText("welcome-skip-label", t.welcomeSkip);
    setText("brand-overline", t.brandOverline);
    setText("live-label", t.liveLabel);
    setText("controls-kicker", t.controlsKicker);
    setText("controls-title", t.controlsTitle);
    setText("stage-kicker", t.stageKicker);
    setText("stage-title", t.stageTitle);
    setText("stage-live-label", t.stageLive);
    setText("stage-hint-copy", t.stageHint);
    setText("legend-kicker", t.legendKicker);
    setText("legend-thinking-name", t.legendThinkingName);
    setText("legend-hungry-name", t.legendHungryName);
    setText("legend-eating-name", t.legendEatingName);
    setText("legend-deadlocked-name", t.legendDeadlockedName);
    setText("metrics-kicker", t.metricsKicker);
    setText("metrics-live-label", t.metricsLive);
    setText("metrics-footnote", t.metricsFootnote);
    setText("code-kicker", t.codeKicker);
    setText("code-language-label", t.codeLanguage);
    setText("log-kicker", t.logKicker);
    setText("footer-caption", t.footerCaption);
    setText("footer-note", t.footerNote);
    setText("scene-coordinate-left", t.sceneCoordinate);
    setText("control-readout-text", t.controlReadouts[state.statusMode]);
    document.getElementById("controls-region").setAttribute("aria-label", t.ariaControls);
    document.getElementById("telemetry-region").setAttribute("aria-label", t.ariaTelemetry);
    document.getElementById("brand-link").setAttribute("aria-label", t.ariaBrand);
    dom.countSlider.setAttribute("aria-label", t.countAria);
    dom.speedSlider.setAttribute("aria-label", t.speedAria);
    dom.pseudocodeBox.setAttribute("aria-label", t.pseudocodeLabel);
    dom.langToggle.textContent = t.langBtn;
    dom.langToggle.setAttribute("aria-label", t.langButtonAria);
    setText("companion-title", t.companionTitle);
    updateCompanionToggleLabel(dom.companionToggle.getAttribute("aria-expanded") === "true");
    document.getElementById("app-title").textContent = t.appTitle;
    document.getElementById("app-subtitle").textContent = t.appSubtitle;
    document.getElementById("lbl-algo").textContent = t.lblAlgo;
    document.getElementById("lbl-count").textContent = t.lblCount;
    document.getElementById("lbl-speed").textContent = t.lblSpeed;
    setText("btn-start-label", t.btnStart);
    setText("btn-pause-label", t.btnPause);
    setText("btn-step-label", t.btnStep);
    setText("btn-deadlock-label", t.btnDeadlock);
    setText("btn-reset-label", t.btnReset);
    dom.btnClearLog.textContent = t.btnClearLog;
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
    dom.speedValue.textContent = `${state.speed}${t.speedUnit}`;
    document.getElementById("os-mapping-text").innerHTML = t.osMapping;

    // Update dropdown menu options
    Array.from(dom.algoSelect.options).forEach((opt) => {
      opt.textContent = t.algos[opt.value].option;
    });

    updateAlgoDescription();
    const mode = state.isDeadlocked ? "deadlock" : state.isRunning ? "running" : state.statusMode;
    const statusText = { ready: t.statusReady, running: t.statusRunning, paused: t.statusPaused, deadlock: t.statusDeadlock }[mode];
    setStatusBanner(mode === "deadlock" ? "deadlock" : "normal", statusText, mode);
    updateAllUI();
    renderEventLog();
  }

  // Bind UI event listeners
  dom.companionToggle.addEventListener("click", () => {
    companionHasBeenSeen = true;
    if (companionAttentionTimer) {
      clearTimeout(companionAttentionTimer);
      companionAttentionTimer = null;
    }
    const isOpen = dom.companionToggle.getAttribute("aria-expanded") === "true";
    dom.companionToggle.setAttribute("aria-expanded", String(!isOpen));
    dom.companionPanel.hidden = isOpen;
    dom.companion.classList.toggle("is-open", !isOpen);
    updateCompanionToggleLabel(!isOpen);

    if (!isOpen) {
      typeCompanionMessage(getCompanionMessage(state.statusMode));
    } else {
      setCompanionMessage(getCompanionMessage(state.statusMode));
    }

    dom.companion.classList.remove("is-hat-tip", "is-inviting");
    void dom.companion.offsetWidth;
    dom.companion.classList.add("is-hat-tip");
    if (companionGestureTimer) clearTimeout(companionGestureTimer);
    companionGestureTimer = window.setTimeout(() => {
      dom.companion.classList.remove("is-hat-tip");
      companionGestureTimer = null;
    }, 1550);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dom.companionPanel.hidden) {
      dom.companionPanel.hidden = true;
      dom.companion.classList.remove("is-open");
      dom.companionToggle.setAttribute("aria-expanded", "false");
      updateCompanionToggleLabel(false);
      setCompanionMessage(getCompanionMessage(state.statusMode));
      dom.companionToggle.focus();
    }
  });

  dom.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    try {
      localStorage.setItem("dining-philosophers-language", state.lang);
    } catch (error) {
      // The current session still switches language when storage is unavailable.
    }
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
    setCompanionMessage(getCompanionMessage(state.statusMode));
  });

  dom.countSlider.addEventListener("input", (e) => {
    state.count = Number(e.target.value);
    dom.countValue.textContent = state.count;
    initSimulation();
  });

  dom.speedSlider.addEventListener("input", (e) => {
    state.speed = Number(e.target.value);
    dom.speedValue.textContent = `${state.speed}${I18N[state.lang].speedUnit}`;
    restartLoopIfRunning();
  });

  dom.btnStart.addEventListener("click", startLoop);

  dom.btnPause.addEventListener("click", () => {
    stopLoop();
    setStatusBanner("normal", I18N[state.lang].statusPaused, "paused");
  });

  dom.btnStep.addEventListener("click", () => {
    stopLoop();
    stepSimulation();
    if (!state.isDeadlocked) {
      setStatusBanner("normal", I18N[state.lang].statusPaused, "paused");
    }
  });

  dom.btnDeadlock.addEventListener("click", triggerForceDeadlock);
  dom.btnReset.addEventListener("click", initSimulation);
  dom.btnClearLog.addEventListener("click", () => {
    state.eventEntries = [];
    dom.eventLog.innerHTML = "";
  });

  function finishWelcome() {
    if (dom.welcomeScreen.classList.contains("is-leaving")) return;
    const returnFocus = dom.welcomeScreen.contains(document.activeElement);
    dom.welcomeScreen.classList.add("is-leaving");
    dom.welcomeScreen.setAttribute("aria-hidden", "true");
    dom.welcomeScreen.inert = true;
    document.getElementById("app-container").inert = false;
    if (returnFocus) dom.btnStart.focus({ preventScroll: true });
    if (!companionHasBeenSeen) {
      if (companionAttentionTimer) clearTimeout(companionAttentionTimer);
      companionAttentionTimer = window.setTimeout(showCompanionInvitation, 11500);
    }
  }

  dom.welcomeSkip.addEventListener("click", finishWelcome);

  // Initial setup on page load
  applyLanguage();
  initSimulation();
  dom.welcomeSkip.focus({ preventScroll: true });
  window.setTimeout(finishWelcome, 5000);
})();
/* How-to guide + "who is waiting for whom" view.
   Runs after the simulation; it only reads what the page already shows. */
(() => {
  "use strict";

  const TEXT = {
    ar: {
      help: "كيف أستخدمه؟",
      close: "فهمت، لنبدأ",
      guideTitle: "كيف تستخدم المختبر",
      steps: [
        ["اضبط الطاولة", "اختر الخوارزمية وعدد الفلاسفة وسرعة الزمن."],
        ["شغّل أو تقدّم خطوة", "اضغط «تشغيل»، أو «خطوة بخطوة» لمتابعة كل طلب على مهل."],
        ["اجعل فيلسوفًا يجوع", "انقر على أي فيلسوف يفكر ليطلب الملاعق."],
        ["اتبع الأسهم", "السهم يبدأ من المنتظِر ويشير إلى من يحمل الملعقة التي يريدها. الرقم على السهم هو رقم الملعقة."],
        ["ركّز على سلسلة واحدة", "مرّر المؤشر على فيلسوف أو على سطر في قائمة الانتظار لإبراز سلسلة انتظاره."],
        ["اصنع الجمود ثم اكسره", "اضغط «افتعال الجمود» وشاهد الأسهم تغلق حلقة، ثم اختر خوارزمية أخرى."]
      ],
      kicker: "مخطط الانتظار",
      title: "من ينتظر من؟",
      arrows: "إظهار الأسهم",
      none: "لا أحد ينتظر الآن.",
      p: (n) => `الفيلسوف ${n}`,
      waits: (a, b, s) => `الفيلسوف ${a} ينتظر الفيلسوف ${b} (الذي يحمل الملعقة ${s})`,
      free: (a, s) => `الفيلسوف ${a}: الملعقة ${s} متاحة، وسيلتقطها في خطوة قادمة`,
      seat: (a) => `الفيلسوف ${a} ينتظر إذن المحكّم`,
      chain: "السلسلة",
      cycle: "حلقة انتظار مغلقة، أي جمود:"
    },
    en: {
      help: "How to use",
      close: "Got it, let's start",
      guideTitle: "How to use the lab",
      steps: [
        ["Set the table", "Pick an algorithm, the number of philosophers and the speed."],
        ["Run or step", "Press Start, or use Step to follow one request at a time."],
        ["Make someone hungry", "Click any thinking philosopher to request the spoons."],
        ["Follow the arrows", "An arrow starts at the one waiting and points to whoever holds the spoon they need. The number on it is the spoon."],
        ["Focus on one chain", "Hover a philosopher, or a line in the waiting list, to highlight that chain."],
        ["Cause a deadlock, then break it", "Press Force deadlock and watch the arrows close into a ring. Then pick another algorithm."]
      ],
      kicker: "WAIT-FOR GRAPH",
      title: "Who is waiting for whom?",
      arrows: "Show arrows",
      none: "Nobody is waiting right now.",
      p: (n) => `Philosopher ${n}`,
      waits: (a, b, s) => `Philosopher ${a} is waiting for Philosopher ${b} (who holds spoon ${s})`,
      free: (a, s) => `Philosopher ${a}: spoon ${s} is free and will be picked up in a coming step`,
      seat: (a) => `Philosopher ${a} is waiting for the arbitrator's permission`,
      chain: "Chain",
      cycle: "Closed waiting ring, so this is deadlock:"
    }
  };

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.getElementById("table-svg");
  const tbody = document.getElementById("metrics-tbody");
  const algo = document.getElementById("algo-select");
  const t = () => TEXT[document.documentElement.lang === "en" ? "en" : "ar"];
  let focused = null;

  function el(tag, attrs = {}, parent) {
    const node = tag.startsWith("svg:")
      ? document.createElementNS(NS, tag.slice(4))
      : document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    if (parent) parent.appendChild(node);
    return node;
  }

  // ---------- Guide dialog ----------
  const helpBtn = el("button", { type: "button", class: "btn btn-outline guide-open" });
  document.querySelector(".header-actions").prepend(helpBtn);
  const dialog = el("dialog", { class: "guide-dialog", "aria-labelledby": "guide-title" }, document.body);

  function renderGuide() {
    const s = t();
    helpBtn.textContent = `? ${s.help}`;
    dialog.innerHTML = `
      <h2 id="guide-title">${s.guideTitle}</h2>
      <ol>${s.steps.map(([h, d]) => `<li><strong>${h}</strong><span>${d}</span></li>`).join("")}</ol>
      <form method="dialog"><button class="btn btn-primary">${s.close}</button></form>`;
  }
  helpBtn.addEventListener("click", () => dialog.showModal());

  // Open once for first-time visitors, after the welcome screen.
  const app = document.getElementById("app-container");
  function firstVisit() {
    try {
      if (localStorage.getItem("dp-guide-seen")) return;
      localStorage.setItem("dp-guide-seen", "1");
    } catch (e) { return; }
    dialog.showModal();
  }
  if (app.inert) {
    const watch = new MutationObserver(() => {
      if (!app.inert) { watch.disconnect(); firstVisit(); }
    });
    watch.observe(app, { attributes: true, attributeFilter: ["inert"] });
  }

  // ---------- Waiting panel ----------
  const panel = el("section", { class: "telemetry-panel wait-panel", "aria-labelledby": "wait-title" });
  panel.innerHTML = `
    <div class="panel-heading">
      <span class="section-index" aria-hidden="true">⇢</span>
      <div><p class="eyebrow" id="wait-kicker"></p><h2 id="wait-title"></h2></div>
      <label class="wait-toggle"><input type="checkbox" id="wait-arrows" checked><span></span></label>
    </div>
    <div class="wait-cycle" role="status" hidden></div>
    <ul class="wait-list"></ul>`;
  document.querySelector(".stage-card").after(panel);
  const list = panel.querySelector(".wait-list");
  const cycleBox = panel.querySelector(".wait-cycle");
  const arrowsToggle = panel.querySelector("#wait-arrows");

  // ---------- Read the table and work out who waits for whom ----------
  function readRows() {
    return Array.from(tbody.querySelectorAll("tr"), (tr) => {
      const state = (tr.querySelector(".state-pill").className.match(/pill-([A-Z]+)/) || [])[1];
      const held = Array.from(tr.cells[2].textContent.matchAll(/#(\d+)/g), (m) => Number(m[1]) - 1);
      return { state, held };
    });
  }

  function analyse() {
    const rows = readRows();
    const n = rows.length;
    const holder = {};
    rows.forEach((r, i) => r.held.forEach((s) => { holder[s] = i; }));
    const busy = rows.filter((r) => r.held.length || r.state === "EATING").length;
    const edges = [];
    const notes = [];

    rows.forEach((r, i) => {
      if (r.state !== "HUNGRY" && r.state !== "DEADLOCKED") return;
      const right = i;
      const left = (i + 1) % n;
      const order = algo.value === "asymmetric" && i % 2 === 0 ? [left, right] : [right, left];
      const missing = order.filter((s) => holder[s] !== i);
      if (!missing.length) return;
      if (algo.value === "arbitrator" && !r.held.length && busy >= n - 1) {
        notes.push({ from: i, type: "seat" });
        return;
      }
      const wanted = algo.value === "monitor" ? missing : [missing[0]];
      const blocked = wanted.filter((s) => holder[s] !== undefined);
      if (!blocked.length) notes.push({ from: i, type: "free", spoon: wanted[0] });
      blocked.forEach((s) => edges.push({ from: i, to: holder[s], spoon: s }));
    });
    return { n, rows, edges, notes };
  }

  function findCycle(edges) {
    const path = [];
    const done = new Set();
    function visit(i) {
      const at = path.indexOf(i);
      if (at >= 0) return path.slice(at);
      if (done.has(i)) return null;
      path.push(i);
      for (const e of edges.filter((x) => x.from === i)) {
        const found = visit(e.to);
        if (found) return found;
      }
      path.pop();
      done.add(i);
      return null;
    }
    for (const e of edges) {
      const found = visit(e.from);
      if (found) return found;
    }
    return null;
  }

  // Everyone reachable by following arrows from one philosopher.
  function chainFrom(start, edges) {
    const seen = [start];
    for (let k = 0; k < seen.length; k += 1) {
      edges.forEach((e) => {
        if (e.from === seen[k] && !seen.includes(e.to)) seen.push(e.to);
      });
    }
    return seen;
  }

  // ---------- Drawing ----------
  function drawArrows({ n, edges }, cycle) {
    svg.querySelector("#wait-layer")?.remove();
    if (!arrowsToggle.checked || !edges.length) return;
    const layer = el("svg:g", { id: "wait-layer", "aria-hidden": "true" });
    svg.insertBefore(layer, svg.querySelector(".philosopher-node"));
    const chain = focused === null ? null : chainFrom(focused, edges);
    const at = (angle, radius) => [300 + radius * Math.cos(angle), 260 + radius * Math.sin(angle)];
    const angleOf = (i) => (2 * Math.PI * i) / n - Math.PI / 2;
    const toward = ([x1, y1], [x2, y2], d) => {
      const len = Math.hypot(x2 - x1, y2 - y1);
      return [x1 + ((x2 - x1) / len) * d, y1 + ((y2 - y1) / len) * d];
    };

    edges.forEach((e) => {
      const a = at(angleOf(e.from), 208);
      const b = at(angleOf(e.to), 208);
      const midAngle = Math.atan2((a[1] + b[1]) / 2 - 260, (a[0] + b[0]) / 2 - 300);
      const c = at(midAngle, 98);
      const start = toward(a, c, 47);
      const end = toward(b, c, 50);
      const inCycle = cycle && cycle.includes(e.from) && cycle[(cycle.indexOf(e.from) + 1) % cycle.length] === e.to;
      const dim = chain && !chain.includes(e.from);
      const g = el("svg:g", { class: `wait-edge${inCycle ? " in-cycle" : ""}${dim ? " dim" : ""}` }, layer);
      el("svg:path", { d: `M ${start} Q ${c} ${end}`, class: "wait-line" }, g);
      const tip = Math.atan2(end[1] - c[1], end[0] - c[0]) * 180 / Math.PI;
      el("svg:path", { d: "M -9 -6 L 3 0 L -9 6 Z", class: "wait-head", transform: `translate(${end}) rotate(${tip})` }, g);
      const x = 0.25 * start[0] + 0.5 * c[0] + 0.25 * end[0];
      const y = 0.25 * start[1] + 0.5 * c[1] + 0.25 * end[1];
      el("svg:circle", { cx: x, cy: y, r: 8, class: "wait-badge" }, g);
      el("svg:text", { x, y: y + 3, class: "wait-num" }, g).textContent = e.spoon + 1;
    });
  }

  function renderPanel({ rows, edges, notes }, cycle) {
    const s = t();
    panel.querySelector("#wait-kicker").textContent = s.kicker;
    panel.querySelector("#wait-title").textContent = s.title;
    panel.querySelector(".wait-toggle span").textContent = s.arrows;

    const ring = (ids) => `<bdi dir="ltr">${ids.map((i) => i + 1).join(" → ")}</bdi>`;
    const cycleHtml = cycle ? `${s.cycle} ${ring([...cycle, cycle[0]])}` : "";
    cycleBox.hidden = !cycle;
    if (cycleBox.innerHTML !== cycleHtml) cycleBox.innerHTML = cycleHtml;

    const items = rows.map((_, i) => {
      const lines = [
        ...edges.filter((e) => e.from === i).map((e) => s.waits(i + 1, e.to + 1, e.spoon + 1)),
        ...notes.filter((x) => x.from === i).map((x) => x.type === "seat" ? s.seat(i + 1) : s.free(i + 1, x.spoon + 1))
      ];
      if (!lines.length) return "";
      // Follow the first arrow each time to show the chain.
      const path = [i];
      let next = edges.find((e) => e.from === i);
      while (next) {
        const repeat = path.includes(next.to);
        path.push(next.to);
        next = repeat ? null : edges.find((e) => e.from === path[path.length - 1]);
      }
      const chain = path.length > 2 ? `<small>${s.chain}: ${ring(path)}</small>` : "";
      return `<li data-i="${i}" tabindex="0"${focused === i ? ' class="is-focused"' : ""}>${lines.join("<br>")}${chain}</li>`;
    }).join("");

    const html = items || `<li class="wait-empty">${s.none}</li>`;
    // Rewrite only when something changed, so hover and focus stay put.
    const key = html.replace(/ class="is-focused"/g, "");
    if (list.dataset.key !== key) {
      list.dataset.key = key;
      list.innerHTML = html;
    }
    list.querySelectorAll("li[data-i]").forEach((li) => {
      li.classList.toggle("is-focused", Number(li.dataset.i) === focused);
    });
  }

  function refresh() {
    const data = analyse();
    const cycle = findCycle(data.edges);
    drawArrows(data, cycle);
    renderPanel(data, cycle);
  }

  function setFocus(i) {
    if (focused === i) return;
    focused = i;
    refresh();
  }

  const indexFrom = (event) => {
    const li = event.target.closest("li[data-i]");
    if (li) return Number(li.dataset.i);
    const node = event.target.closest(".philosopher-node");
    return node ? Number(node.id.replace("phil-node-", "")) : null;
  };
  [svg, list].forEach((area) => {
    area.addEventListener("pointerover", (e) => setFocus(indexFrom(e)));
    area.addEventListener("pointerleave", () => setFocus(null));
    area.addEventListener("focusin", (e) => setFocus(indexFrom(e)));
    area.addEventListener("focusout", () => setFocus(null));
  });

  arrowsToggle.addEventListener("change", refresh);
  algo.addEventListener("change", refresh);
  new MutationObserver(refresh).observe(tbody, { childList: true });
  new MutationObserver(() => { renderGuide(); refresh(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  renderGuide();
  refresh();
})();