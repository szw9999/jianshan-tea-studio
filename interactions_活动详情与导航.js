/* 茶会详情与移动端导航。使用原生对话框处理焦点和 Escape，无需外部依赖。 */
const sessions = {
  "first-pour": {
    title: "First Pour",
    meta: "Guided brewing · 60 min",
    intro: "A starting point for anyone who wants to learn gongfu brewing, one small cup at a time.",
    steps: [
      "Meet the gaiwan, sharing pitcher, and tasting cups. Practise the grip with cool water.",
      "Watch a host brew an oolong, then take a turn pouring with the gaiwan.",
      "Compare the first few infusions and see how steeping time changes the cup.",
    ],
  },
  "three-teas": {
    title: "Three Teas, Three Places",
    meta: "Comparative tasting · 75 min",
    intro: "A guided tasting of Longjing green tea, Wuyi rock oolong, and ripe pu’er from Yunnan.",
    steps: [
      "Handle the dry leaves and compare their shape, colour, and aroma.",
      "Taste the brewed teas in small cups and describe the differences in your own words.",
      "Return to your favourite tea for another infusion and compare it with the first.",
    ],
  },
  "seasonal-table": {
    title: "The Seasonal Tea Table",
    meta: "Hands-on workshop · 90 min",
    intro: "Create a tea setting that gives guests room to watch the pour, pass their cups, and talk.",
    steps: [
      "Choose a piece of linen, a brewing vessel, and a few cups to work with.",
      "Arrange a seasonal branch and adjust the setting from a guest’s seat.",
      "Use your finished arrangement to serve tea, then take a photo to remember it.",
    ],
  },
};

const nav = document.querySelector("#site-nav");
const menu = document.querySelector(".menu-toggle");

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
}

menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
window.matchMedia("(max-width: 760px)").addEventListener("change", () => setMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

const dialog = document.querySelector("#session-dialog");
const sessionTitle = document.querySelector("#session-title");
const sessionMeta = document.querySelector("#session-meta");
const sessionIntro = document.querySelector("#session-intro");
const sessionSteps = document.querySelector("#session-steps");

for (const button of document.querySelectorAll("[data-session]")) {
  button.addEventListener("click", () => {
    const session = sessions[button.dataset.session];
    sessionTitle.textContent = session.title;
    sessionMeta.textContent = session.meta;
    sessionIntro.textContent = session.intro;
    sessionSteps.replaceChildren(...session.steps.map((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));
    dialog.showModal();
  });
}

dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
