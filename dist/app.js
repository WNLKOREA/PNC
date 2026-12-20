const $ = (s) => document.querySelector(s);
const lang = document.documentElement.lang.split("-")[0];
const picker = $("#language");
picker.value = lang;
picker.onchange = () => {
  const pages = { ko: "index.html", en: "en.html", zh: "zh.html" };
  location.href = pages[picker.value] + location.hash;
};
const quote = $("#title").textContent;
const actionLabel = $(".quote").textContent.trim();
const routeLabel =
  $("label[for=route]")?.textContent ||
  $("#route").parentElement.textContent.trim();
const cargoLabel = $("#cargo").parentElement.textContent.trim();
const copied = {
  ko: "문의 내용을 복사했습니다.",
  en: "Quote details copied.",
  zh: "已复制询价内容。",
}[lang];
const slides = [
  [
    "00",
    $("h1").innerHTML,
    $("#intro").textContent.trim(),
    $("#more").textContent,
    "#express",
  ],
  ...{
    ko: [
      [
        "2_1",
        "바다와 하늘을 잇는<br>복합 운송",
        "납기와 예산에 맞춰 해상 운송과 항공 운송을 연결합니다.",
        "운송 서비스 보기",
        "#services",
      ],
      [
        "2_3",
        "공장에서 항구까지,<br>내륙·국경 운송",
        "현지 픽업부터 국경을 넘는 트럭 운송까지 지원합니다.",
        "트럭 운송 보기",
        "#services",
      ],
    ],
    en: [
      [
        "2_1",
        "Sea and air<br>freight",
        "We combine sea and air transport to meet your budget and delivery schedule.",
        "Explore services",
        "#services",
      ],
      [
        "2_3",
        "Cross-border<br>trucking",
        "We arrange local pickup and cross-border trucking from factory to port.",
        "Explore trucking",
        "#services",
      ],
    ],
    zh: [
      [
        "2_1",
        "海空联运",
        "根据您的交货期限和预算，灵活组合海运与空运。",
        "查看运输服务",
        "#services",
      ],
      [
        "2_3",
        "从工厂到港口<br>内陆及跨境运输",
        "从当地提货到跨境卡车运输，PNC 全程协调。",
        "查看陆运服务",
        "#services",
      ],
    ],
  }[lang],
];
const tabs = document.querySelectorAll("#slides button");
const details = document.querySelectorAll("details");
tabs.forEach(
  (btn, i) =>
    (btn.onclick = () => {
      tabs.forEach((t) => t.setAttribute("aria-pressed", t === btn));
      const [image, title, intro, action, url] = slides[i];
      $("#photo").classList.toggle("alt", i !== 0);
      $("#photo").style.backgroundImage = "url(" + image + ".webp)";
      $("h1").innerHTML = title;
      $("#intro").textContent = intro;
      $("#more").textContent = action;
      $("#more").href = url;
      details[i === 2 ? 1 : 0].open = true;
    }),
);
details.forEach(
  (item, i) =>
    (item.ontoggle = () => {
      if (item.open)
        $("#freight").src = ["3_3", "2_3", "2_2", "3_4"][i] + ".webp";
      if (item.open)
        $("#freight").alt = item.querySelector("summary").textContent;
    }),
);
function menu(show) {
  $("nav").classList.toggle("open", show);
  $("#menu").setAttribute("aria-expanded", show);
  $("#menu").textContent = show ? "×" : "☰";
}
$("#menu").onclick = () => menu(!$("nav").classList.contains("open"));
$("nav").onclick = () => menu(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
const branches = [
  ["광저우 / Guangzhou", "+86 137 1077 3787", "louis@pnconsol.com"],
  ["선전 / Shenzhen", "+86 158 1385 9455", "annieseo@pnconsol.com"],
  ["상하이 / Shanghai", "+86 185 0302 2637", "den@pnconsol.com"],
  ["홍콩 / Hong Kong", "+86 186 8052 9679", "logan@pnconsol.com"],
  ["베트남 / Vietnam", "+84 76 560 9002", "liam.kang@pncvn.com"],
];
const office = $("#office"),
  modal = $("dialog");
branches.forEach(([city, phone, email], i) => {
  const [ko, en] = city.split(" / ");
  const cn = ["广州", "深圳", "上海", "香港", "越南"][i];
  const label =
    lang === "zh" ? cn + " / " + city : lang === "en" ? en + " / " + ko : city;
  office.add(new Option(label, email));
  $("#offices").insertAdjacentHTML(
    "beforeend",
    `<div><strong>${label}</strong><a href="tel:${phone.replaceAll(" ", "")}">${phone}</a><a href="mailto:${email}">${email}</a><button data-office="${i}" data-quote>${actionLabel}</button></div>`,
  );
});
office.onchange = () => ($("#address").textContent = office.value);
document.querySelectorAll("[data-quote]").forEach(
  (btn) =>
    (btn.onclick = () => {
      menu(false);
      $("#title").textContent = (btn.dataset.quote + " " + quote).trim();
      office.value = branches[Number(btn.dataset.office || 0)][2];
      office.onchange();
      $("output").textContent = "";
      modal.showModal();
    }),
);
$("#close").onclick = () => modal.close();
const message = () =>
  [
    $("#title").textContent,
    routeLabel + " " + $("#route").value,
    cargoLabel,
    $("#cargo").value,
  ].join("\n");
$("form").oninput = () => ($("output").textContent = "");
$("form").onsubmit = (e) => {
  e.preventDefault();
  location.href =
    "mailto:" +
    office.value +
    "?subject=" +
    encodeURIComponent("[PNC] " + $("#title").textContent) +
    "&body=" +
    encodeURIComponent(message());
};
$("#copy").onclick = async () => {
  if (!$("form").reportValidity()) return;
  try {
    await navigator.clipboard.writeText(message());
    $("output").textContent = copied;
  } catch {
    $("output").textContent = message();
  }
};
