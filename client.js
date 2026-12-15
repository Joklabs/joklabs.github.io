const $ = (q) => document.querySelector(q),
  many = (q) => [...document.querySelectorAll(q)];
const data = JSON.parse($("#data").textContent);
const store = (k, v) => {
  try {
    return v === undefined
      ? localStorage.getItem("jl-" + k)
      : localStorage.setItem("jl-" + k, v);
  } catch {}
};
if (
  location.pathname === "/" &&
  store("lang") === "en" &&
  !document.referrer.startsWith(location.origin + "/")
)
  location.replace("/en/" + location.search + location.hash);
many(".lang a").forEach((a) => (a.onclick = () => store("lang", a.lang)));
const menu = $("#menu");
function expand(open) {
  menu.setAttribute("aria-expanded", open);
  $("#nav").classList.toggle("open", open);
}
menu.onclick = () => expand(!$("#nav").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("header")) expand(false);
});
function warn(img) {
  if (img.dataset.warned) return;
  img.dataset.warned = 1;
  const msg = document.createElement("span");
  msg.className = "error";
  msg.role = "alert";
  msg.textContent = data.error + " · " + img.src.split("/").pop();
  img.after(msg);
  console.error(img.src);
}
document.addEventListener(
  "error",
  (e) => {
    if (e.target instanceof HTMLImageElement) warn(e.target);
  },
  true,
);
many("img")
  .filter((i) => i.complete && !i.naturalWidth)
  .forEach(warn);
const gallery = $(".gallery + dialog");
many(".zoom").forEach(
  (button) =>
    (button.onclick = () => {
      gallery.querySelector("img")?.remove();
      gallery.append(button.querySelector("img").cloneNode());
      gallery.showModal();
    }),
);
many("dialog").forEach(
  (d) =>
    (d.onclick = (e) => {
      if (e.target === d) d.close();
    }),
);
const search = $("[type=search]"),
  norm = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
if (search) {
  const filter = () => {
    let count = 0;
    for (const card of many(".card")) {
      card.hidden =
        !norm(card.dataset.search).includes(norm(search.value.trim())) ||
        !!($("#category").value && $("#category").value !== card.dataset.id) ||
        !!($("#state").value && $("#state").value !== card.dataset.state);
      if (!card.hidden) count++;
    }
    $("#results").textContent = count
      ? count + " / " + many(".card").length
      : data.empty;
  };
  many(".filters input,.filters select").forEach((el) => (el.oninput = filter));
  filter();
}
const share = $("#share"),
  initial = share.innerHTML;
share.onclick = async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    share.textContent = data.copied;
    setTimeout(() => (share.innerHTML = initial), 2200);
  } catch {
    $("#copy input").value = location.href;
    $("#copy").showModal();
    $("#copy input").select();
  }
};
const dragon = $("#dragon"),
  bubble = $("#bubble"),
  toggle = $("#toggle"),
  aside = $("aside");
let timer,
  clicks = 0;
function hide() {
  bubble.hidden = true;
  dragon.setAttribute("aria-expanded", false);
  clearTimeout(timer);
}
function say(index) {
  hide();
  bubble.hidden = false;
  dragon.setAttribute("aria-expanded", true);
  $("#bubble span").textContent = data.lines[index];
  timer = setTimeout(() => {
    if (!bubble.matches(":focus-within,:hover")) hide();
  }, 6500);
}
function enable(value) {
  aside.hidden = !value;
  toggle.textContent = value ? data.off : data.on;
  hide();
  clicks = 0;
  dragon.classList.add("unread");
  dragon.title = data.lines[data.hint];
}
enable(store("mute") !== "1");
toggle.onclick = () => {
  store("mute", aside.hidden ? "0" : "1");
  enable(aside.hidden);
};
$(".mute").onclick = () => {
  toggle.click();
  toggle.focus({ preventScroll: true });
};
$("#bubble button").onclick = () => {
  hide();
  dragon.focus();
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    hide();
    if ($("#nav").classList.contains("open")) {
      expand(false);
      menu.focus();
    }
  }
});
dragon.onclick = () => {
  dragon.classList.remove("unread");
  if (!clicks) {
    clicks++;
    say(data.hint);
    return;
  }
  clicks++;
  const special = clicks % 10 === 0 ? 36 : clicks % 5 === 0 ? 35 : 0;
  say(special || (data.hint + (clicks - 1) * 13) % 35);
  if (special) {
    document.body.classList.add("gold");
    setTimeout(() => document.body.classList.remove("gold"), 4500);
  }
};
window.addEventListener(
  "scroll",
  () => {
    if (!bubble.matches(":focus-within")) hide();
  },
  { passive: true },
);
const motion = matchMedia("(prefers-reduced-motion: reduce)");
if (!motion.matches) {
  const observer = new IntersectionObserver((entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.remove("waiting");
        observer.unobserve(e.target);
      }
    }),
  );
  many(".split,.join,.plans").forEach((e) => {
    e.classList.add("waiting");
    observer.observe(e);
  });
  const hero = $(".hero");
  if (hero && matchMedia("(pointer:fine)").matches)
    hero.onpointermove = (e) => {
      if (!motion.matches)
        hero.style.setProperty(
          "--shift",
          (e.clientX / innerWidth - 0.5) * 12 + "px",
        );
    };
}
