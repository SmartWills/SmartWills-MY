(() => {
  const viewSwitch = document.querySelector(".ps-view-switch");
  const viewToggle = document.querySelector("[data-view-toggle]");
  const viewButtons = Array.from(document.querySelectorAll("[data-view]"));
  const viewPanels = Array.from(document.querySelectorAll("[data-view-panel]"));
  const serviceButtons = Array.from(document.querySelectorAll("[data-service]"));
  const servicePanels = Array.from(document.querySelectorAll("[data-service-panel]"));
  const nationalityButtons = Array.from(document.querySelectorAll("[data-nationality]"));
  const planBrochures = document.querySelectorAll("[data-plan-brochure]");
  const rewriteOffer = document.querySelector("#will-rewriting-special");

  const planData = {
    malaysian: {
      title: "SmartWills Plan",
      intro: "专为希望以简单、有条理的方式准备遗嘱的马来西亚人士而设，让您清楚指定受益人、遗嘱执行人及监护人，并为未来明确表达自己的意愿。",
      note: "遗嘱订立人、遗嘱执行人、监护人、见证人及受益人均须为马来西亚公民。相关人士的身份资料须以马来西亚国民身份证号码（NRIC，即身份证号码）作为识别依据。",
      names: ["SmartWills Basic", "SmartWills Advanced"],
      prices: ["RM 388", "RM 788"],
      summaries: ["简明易懂的遗嘱方案，采用整体资产分配方式，让遗产规划更简单、更清晰。", "更全面的遗嘱方案，采用逐项资产分配方式，让资产安排更具掌控性与灵活性。"],
      best: ["简明直接的遗嘱方案，采用整体资产分配方式，让遗产规划更简单、更清晰", "适合希望列明特定资产，并在遗产规划上拥有更细致安排与更大掌控权的人士。"],
      buttonLabels: ["立即选择方案", "立即选择方案"],
      buttonLinks: ["https://app.mysmartwills.com/?item_id=2", "https://app.mysmartwills.com/?item_id=4"],
      features: [[], []],
      plus: false,
      package: false
    },
    "non-malaysian": {
      title: "SmartWills Plus",
      intro: "专为涉及非马来西亚公民的情况而设。当遗嘱订立人或相关人士中包括非马来西亚公民时，提供更合适的遗嘱规划选择。",
      note: "若遗嘱订立人、遗嘱执行人、监护人、见证人或受益人中的任何一方为非马来西亚公民，则须使用国际护照号码及其所属国家的相关身份证号码，以确认及识别该人士的身份资料。",
      names: ["SmartWills Basic+", "SmartWills Advanced+"],
      prices: ["RM 489", "RM 889"],
      summaries: ["简明直接的遗嘱方案，采用整体资产分配方式，让遗产规划更简单、更清晰。", "专为涉及非马来西亚公民的情况而设的全面遗嘱方案，采用详细的逐项资产分配方式，让遗产规划更清晰、更具弹性"],
      best: ["适合需要简单遗嘱安排的非马来西亚人士或家庭，采用直接的整体资产分配方式，并清楚指定受益人。", "适合需要更全面遗产规划的非马来西亚人士或家庭，可逐项分配资产，并为较复杂的安排提供更高的灵活性。"],
      buttonLabels: ["立即选择方案", "立即选择方案"],
      buttonLinks: ["https://app.mysmartwills.com/?item_id=9", "https://app.mysmartwills.com/?item_id=11"],
      features: [[], []],
      plus: true,
      package: false
    },
    packages: {
      title: "SmartWills Packages",
      intro: "选择适合夫妻、长期灵活规划或更全面遗产规划需求的组合遗嘱方案。",
      note: "选择最符合您需求的方案，或联系 SmartWills 团队获取个性化建议。",
      names: ["Couple Wills", "Lifetime Unlimited Wills", "SmartWills Pro (Comprehensive Plan)"],
      prices: ["RM 1380", "RM 2,500", "RM 1,380"],
      summaries: ["遗产规划为两个个体提供完整的遗嘱解决方案,使家庭规划更加清晰,更有组织。", "提供两种资产规划方式，让您更灵活地保护、安排与分配资产。", "遗产规划解决方案,结合遗嘱和遗嘱信托,为更全面的家庭和资产保护。"],
      best: ["适合希望一起准备两份遗嘱，并可选择 Basic、Advanced、Basic Plus 或 Advanced Plus 遗嘱方案的夫妻。", "适合希望在个人情况发生变化时，可灵活修改遗嘱的人士。", "适合需要更全面遗嘱规划、遗嘱信托安排及 SmartPlanner 专业指导的人士。"],
      buttonLabels: ["立即购买", "立即购买", "立即购买"],
      buttonLinks: ["https://app.mysmartwills.com/event/?id=SMARTWILLSCOUPLE", "https://app.mysmartwills.com/event/?id=SWMYUNLIMITED", "https://app.mysmartwills.com/event/?id=SWMYPROPACKAGE"],
      features: [
        ["适合夫妻", "2 份遗嘱方案", "可选择 Basic 或 Advanced 遗嘱方案", "可选择 Basic Plus 或 Advanced Plus 遗嘱方案", "包含打印服务", "一次性付款"],
        ["终身无限次更新遗嘱", "可根据情况变化随时修改遗嘱", "不包含打印服务", "高级长期规划方案"],
        ["1 份包含遗嘱信托的全面遗嘱方案", "包含打印服务", "由认证 SmartPlanner 提供专业协助"]
      ],
      plus: false,
      package: true
    }
  };

  function selectView(view, updateHash = false) {
    viewButtons.forEach((button) => {
      const selected = button.dataset.view === view;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
    });
    viewPanels.forEach((panel) => {
      panel.hidden = panel.dataset.viewPanel !== view;
    });
    if (viewSwitch) viewSwitch.dataset.active = view;
    if (viewToggle) viewToggle.setAttribute("aria-pressed", String(view === "services"));
    if (updateHash) history.replaceState(null, "", view === "services" ? "#smartgp" : "#plans");
  }

  function selectService(service, updateHash = true) {
    selectView("services");
    serviceButtons.forEach((button) => {
      const selected = button.dataset.service === service;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
      const tabList = button.parentElement;
      if (selected && tabList.scrollWidth > tabList.clientWidth) {
        const tabBounds = button.getBoundingClientRect();
        const listBounds = tabList.getBoundingClientRect();
        tabList.scrollLeft += tabBounds.left + (tabBounds.width - listBounds.width) / 2 - listBounds.left;
      }
    });
    servicePanels.forEach((panel) => {
      panel.hidden = panel.dataset.servicePanel !== service;
    });
    if (updateHash) history.replaceState(null, "", `#${service}`);
  }

  function selectNationality(nationality, updateHash = false) {
    const data = planData[nationality];
    if (!data) return;
    if (rewriteOffer) rewriteOffer.hidden = data.package;
    planBrochures.forEach((brochure) => {
      brochure.hidden = brochure.dataset.planBrochure !== nationality;
    });
    nationalityButtons.forEach((button) => {
      const selected = button.dataset.nationality === nationality;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });

    const title = document.querySelector("[data-plan-title]");
    const intro = document.querySelector("[data-plan-intro]");
    const note = document.querySelector("[data-plan-note]");
    if (title) title.textContent = data.title;
    if (intro) intro.textContent = data.intro;
    if (note) note.textContent = data.note;

    document.querySelectorAll("[data-plan-card]").forEach((card, index) => {
      const cardIsAvailable = index < data.names.length;
      card.hidden = !cardIsAvailable;
      if (!cardIsAvailable) {
        card.classList.remove("is-plus", "is-package");
        card.querySelector(".ps-package-features")?.replaceChildren();
        return;
      }
      card.classList.toggle("is-plus", data.plus);
      card.classList.toggle("is-package", data.package);
      const heading = card.querySelector("h3");
      const price = card.querySelector(".ps-price");
      const summary = card.querySelector(".ps-price-card__summary");
      const best = card.querySelector(".ps-best p");
      const button = card.querySelector(".ps-primary-button");
      const featureGrid = card.querySelector(".ps-feature-grid");
      const packageFeatures = card.querySelector(".ps-package-features");
      if (heading) heading.textContent = data.names[index];
      if (price) price.textContent = data.prices[index];
      if (summary) summary.textContent = data.summaries[index];
      if (best) best.textContent = data.best[index];
      if (featureGrid) featureGrid.hidden = data.package;
      if (packageFeatures) {
        packageFeatures.replaceChildren();
        (data.features[index] || []).forEach((feature) => {
          const item = document.createElement("li");
          item.textContent = feature;
          packageFeatures.append(item);
        });
        packageFeatures.hidden = !data.package;
      }
      if (button) {
        button.textContent = data.buttonLabels[index];
        button.href = data.buttonLinks[index];
        if (data.package) {
          button.target = "_blank";
          button.rel = "noopener noreferrer";
        } else {
          button.removeAttribute("target");
          button.removeAttribute("rel");
        }
      }
    });
    document.querySelector(".ps-pricing-shell")?.classList.toggle("is-packages", data.package);
    if (updateHash) history.replaceState(null, "", `#${nationality}`);
  }

  viewButtons.forEach((button) => button.addEventListener("click", () => selectView(button.dataset.view, true)));
  viewToggle?.addEventListener("click", () => {
    selectView(viewSwitch?.dataset.active === "services" ? "plans" : "services", true);
  });
  serviceButtons.forEach((button, index) => {
    button.addEventListener("click", () => selectService(button.dataset.service));
    button.addEventListener("keydown", (event) => {
      const offsets = { ArrowLeft: -1, ArrowRight: 1 };
      const offset = offsets[event.key];
      if (!offset) return;
      event.preventDefault();
      const next = serviceButtons[(index + offset + serviceButtons.length) % serviceButtons.length];
      selectService(next.dataset.service);
      next.focus({ preventScroll: true });
    });
  });
  nationalityButtons.forEach((button) => button.addEventListener("click", () => selectNationality(button.dataset.nationality, true)));

  document.querySelectorAll("[data-service-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      selectService(link.dataset.serviceLink);
      document.querySelector(".ps-explorer")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-plan-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      selectView("plans");
      selectNationality(link.dataset.planLink, true);
      document.querySelector(".ps-explorer")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll(".site-header__nav-dropdown").forEach((dropdown) => {
    let closeTimer;
    const openMenu = () => { window.clearTimeout(closeTimer); dropdown.open = true; };
    const closeMenu = () => {
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => {
        if (!dropdown.matches(":hover") && !dropdown.matches(":focus-within")) dropdown.open = false;
      }, 120);
    };
    dropdown.addEventListener("mouseenter", openMenu);
    dropdown.addEventListener("mouseleave", closeMenu);
    dropdown.addEventListener("focusin", openMenu);
    dropdown.addEventListener("focusout", closeMenu);
  });

  document.querySelectorAll(".site-header__mobile-menu > summary").forEach((summary) => {
    summary.addEventListener("click", (event) => {
      const details = summary.parentElement;
      if (details instanceof HTMLDetailsElement) {
        event.preventDefault();
        details.open = !details.open;
      }
    });
  });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealSections = Array.from(document.querySelectorAll("main > section, .site-footer"));
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealSections.forEach((section) => section.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries, sectionObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          sectionObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealSections.forEach((section) => observer.observe(section));
  }

  function applyLocationTarget() {
    const target = location.hash.replace("#", "");
    if (servicePanels.some((panel) => panel.dataset.servicePanel === target)) {
      selectService(target, false);
      return;
    }

    selectView("plans");
    selectNationality(planData[target] ? target : "malaysian");
  }

  applyLocationTarget();
  window.requestAnimationFrame(applyLocationTarget);
  window.addEventListener("hashchange", applyLocationTarget);
})();