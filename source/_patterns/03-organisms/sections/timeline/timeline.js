document.querySelectorAll(".jcc-timeline__wrapper").forEach(function(wrapper) {
  const list = wrapper.querySelector(".jcc-timeline");
  if (!list || list.children.length <= 4) {
    return;
  }

  const viewport = wrapper.querySelector(".jcc-timeline__viewport");
  const left = wrapper.querySelector(".jcc-timeline__scroller--left");
  const right = wrapper.querySelector(".jcc-timeline__scroller--right");

  function updateControls() {
    const styles = getComputedStyle(viewport);
    const overflow = viewport.scrollWidth - viewport.clientWidth;
    const scrollable = overflow > 1 && styles.overflowX === "auto";
    const rtl = styles.direction === "rtl";
    const offset = Math.abs(viewport.scrollLeft);
    const atStart = offset <= 1;
    const atEnd = offset >= overflow - 1;

    wrapper.classList.toggle("jcc-timeline__wrapper--scrollable", scrollable);
    left.setAttribute("aria-disabled", String(rtl ? atEnd : atStart));
    right.setAttribute("aria-disabled", String(rtl ? atStart : atEnd));
  }

  function scrollStep(button, direction) {
    if (button.getAttribute("aria-disabled") !== "true") {
      viewport.scrollLeft += direction * list.firstElementChild.getBoundingClientRect().width;
      updateControls();
    }
  }

  left.addEventListener("click", function() {
    scrollStep(left, -1);
  });
  right.addEventListener("click", function() {
    scrollStep(right, 1);
  });

  viewport.addEventListener("scroll", updateControls);
  window.addEventListener("resize", updateControls);
  updateControls();
});
