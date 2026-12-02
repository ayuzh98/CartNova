(() => {
  if (window.CartNovaMotion) return;

  const config = Object.freeze({
    transitionDuration: 380,
    modalDuration: 450,
    tabDuration: 180,
    easing: "cubic-bezier(0.32, 0.72, 0, 1)",
    parallaxDistance: 30,
    overlayOpacity: 0.12,
    sheetScale: 0.94,
    sheetRadius: 12
  });
  const rootStyle = document.documentElement.style;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const tabScrollPositions = new WeakMap();
  const sheetIntentKey = "cartnova:navigation-presentation";
  let announcedActivation = "";

  rootStyle.setProperty("--ios-transition-duration", `${config.transitionDuration}ms`);
  rootStyle.setProperty("--ios-modal-duration", `${config.modalDuration}ms`);
  rootStyle.setProperty("--ios-tab-duration", `${config.tabDuration}ms`);
  rootStyle.setProperty("--ios-ease", config.easing);
  rootStyle.setProperty("--ios-parallax-left", `-${config.parallaxDistance}vw`);
  rootStyle.setProperty("--ios-overlay-opacity", String(config.overlayOpacity));
  rootStyle.setProperty("--ios-sheet-scale", String(config.sheetScale));
  rootStyle.setProperty("--ios-sheet-radius", `${config.sheetRadius}px`);

  function recordSheetNavigation(event) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element)
    ) return;

    const link = event.target.closest('a[data-navigation-presentation="sheet"]');
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin) return;

    try {
      sessionStorage.setItem(sheetIntentKey, JSON.stringify({
        href: destination.href,
        expiresAt: Date.now() + 5000
      }));
    } catch (error) {
      console.error("Could not prepare the optional sheet transition; using standard navigation.", error);
    }
  }

  function consumeSheetIntent(destination) {
    try {
      const value = sessionStorage.getItem(sheetIntentKey);
      if (!value) return false;
      sessionStorage.removeItem(sheetIntentKey);

      const intent = JSON.parse(value);
      return intent.href === destination && intent.expiresAt >= Date.now();
    } catch (error) {
      console.error("Could not read the optional sheet transition; using standard navigation.", error);
      return false;
    }
  }

  function setNavigationTransitionType(event) {
    const transition = event.viewTransition;
    const activation = event.activation;
    if (!transition?.types || !activation?.entry?.url) return;

    if (consumeSheetIntent(activation.entry.url)) {
      transition.types.add("cartnova-sheet");
      return;
    }

    if (activation.navigationType === "push") {
      transition.types.add("cartnova-push");
      return;
    }

    if (activation.navigationType !== "traverse" || !activation.from) return;

    const fromIndex = activation.from.index;
    const destinationIndex = activation.entry.index;
    if (!Number.isInteger(fromIndex) || !Number.isInteger(destinationIndex)) return;

    if (destinationIndex < fromIndex) transition.types.add("cartnova-pop");
    else if (destinationIndex > fromIndex) transition.types.add("cartnova-push");
  }

  function announceNavigation() {
    const activation = window.navigation?.activation;
    if (
      !activation?.from ||
      !activation.entry ||
      !["push", "traverse", "replace"].includes(activation.navigationType)
    ) return;

    const activationKey = [
      activation.entry.key || activation.entry.url,
      activation.from.key || activation.from.url,
      activation.navigationType
    ].join("|");
    if (activationKey === announcedActivation) return;

    const main = document.querySelector("main");
    if (!main) return;

    announcedActivation = activationKey;
    const heading = main.querySelector("h1");
    const destination = heading || main;
    if (!destination.hasAttribute("tabindex")) destination.setAttribute("tabindex", "-1");
    destination.focus({ preventScroll: true });

    let announcer = document.querySelector("[data-motion-announcer]");
    if (!announcer) {
      announcer = document.createElement("div");
      announcer.className = "sr-only";
      announcer.dataset.motionAnnouncer = "";
      announcer.setAttribute("aria-live", "polite");
      announcer.setAttribute("aria-atomic", "true");
      document.body.appendChild(announcer);
    }

    announcer.textContent = "";
    requestAnimationFrame(() => {
      announcer.textContent = (heading?.textContent || document.title).trim();
    });
  }

  function scheduleNavigationAnnouncement() {
    requestAnimationFrame(announceNavigation);
  }

  function panelForTab(root, key) {
    return [...root.querySelectorAll("[data-panel], [data-tab-panel]")]
      .find((panel) => panel.dataset.panel === key || panel.dataset.tabPanel === key);
  }

  function handleTabClick(event) {
    if (!(event.target instanceof Element)) return;

    const trigger = event.target.closest("[data-profile-tab], [data-tab]");
    const root = trigger?.closest(".profile-layout");
    if (!trigger || !root) return;

    const key = trigger.dataset.profileTab || trigger.dataset.tab;
    const activeTrigger = [...root.querySelectorAll("[data-profile-tab], [data-tab]")]
      .find((item) => item.classList.contains("active"));
    const activeKey = activeTrigger?.dataset.profileTab || activeTrigger?.dataset.tab;
    if (!key || key === activeKey) return;

    let positions = tabScrollPositions.get(root);
    if (!positions) {
      positions = new Map();
      tabScrollPositions.set(root, positions);
    }
    if (activeKey) positions.set(activeKey, window.scrollY);

    requestAnimationFrame(() => {
      const panel = panelForTab(root, key);
      if (!panel || panel.classList.contains("hidden")) return;

      const scrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, positions.has(key) ? positions.get(key) : 0);
      document.documentElement.style.scrollBehavior = scrollBehavior;

      if (typeof panel.animate !== "function") return;

      panel.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: reducedMotion.matches ? 150 : config.tabDuration,
        easing: config.easing
      });
    });
  }

  if ("scrollRestoration" in history) history.scrollRestoration = "auto";
  document.addEventListener("click", recordSheetNavigation, true);
  document.addEventListener("click", handleTabClick, true);
  window.addEventListener("pageswap", setNavigationTransitionType);
  window.addEventListener("pagereveal", scheduleNavigationAnnouncement);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) scheduleNavigationAnnouncement();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleNavigationAnnouncement, { once: true });
  } else {
    scheduleNavigationAnnouncement();
  }

  window.CartNovaMotion = Object.freeze({ config });
})();
