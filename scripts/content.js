(() => {
let blurEnabled = true;

chrome.storage.sync.get("blurEnabled", (data) => {
  blurEnabled = data.blurEnabled !== false;
  if (!blurEnabled) removeBlurOverlay();
  else render_blur();
});

chrome.storage.onChanged.addListener((changes) => {
  if (changes.blurEnabled) {
    blurEnabled = changes.blurEnabled.newValue;
    if (!blurEnabled) {
      removeBlurOverlay();
    } else {
      is_clicked = false;
      render_blur();
    }
  }
});

function removeBlurOverlay() {
  const existing = document.querySelector("#BlurredRating");
  if (existing) existing.remove();
}

function render_blur() {
  if (!blurEnabled) {
    removeBlurOverlay();
    return;
  }

  const target = document.querySelector("section.ratings-histogram-chart");

  if (!target) {
    return;
  }

  const is_watched = document.querySelector(".sidebar .action.-watch.ajax-click-action.-on");
  const existingOverlay = target.querySelector("#BlurredRating");


  if (is_watched) {
    if (existingOverlay) {
      existingOverlay.remove();
    }
    return;
  }

  if (existingOverlay || is_clicked) {
    return;
  }


  target.style.position = "relative";

  const sectionHeading = target.querySelector(".section-heading");
  if (sectionHeading) {
    sectionHeading.style.position = "relative";
    sectionHeading.style.zIndex = "1000";
  }


  console.log("Target:", target);



  const blurred_rating = document.createElement("div");
    blurred_rating.id = "BlurredRating";
    blurred_rating.className = "blurred-rating";

  blurred_rating.addEventListener("click", () => {
    blurred_rating.classList.add("fade-out");

  blurred_rating.addEventListener("transitionend", () => {
    blurred_rating.remove();
    is_clicked = true;
  }, { once: true });
  });

  target.appendChild(blurred_rating);
}
function injectStyles() {
  if (document.getElementById("letterboxd-blur-styles")) return;

  const style = document.createElement("style");
  style.id = "letterboxd-blur-styles";
  style.textContent = `
    .blurred-rating {
      background: rgba(20, 24, 28, 0.63);
      border-radius: 16px;
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid rgba(20, 24, 28, 0.78);
      width: 100%;
      height: 100%;
      position: absolute;
      inset: 0;
      z-index: 999;
      scale: 1.1;
      overflow: hidden;
      transition: all 0.4s ease-out;
    }
    .blurred-rating.fade-out {
      opacity: 0;
      backdrop-filter: blur(0px);
      -webkit-backdrop-filter: blur(0px);
      pointer-events: none;
    }
  `;
  document.head.appendChild(style);
}


function init() {
    injectStyles();
    render_blur();
    is_clicked = false;

    const targetNode = document.querySelector(".sidebar");
    if (!targetNode) return; 

    const observer = new MutationObserver(render_blur);
    observer.observe(targetNode, { childList: true, subtree: true, attributes: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();