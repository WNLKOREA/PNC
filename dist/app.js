const $ = (s) => document.querySelector(s);
const slides = [
  [
    "00",
    "중국에서 인천까지,<br>3·4일 특송",
    "현지 픽업부터 웨이하이 선적, 인천 도착까지 PNC가 함께합니다.",
    "특송 노선 비교",
    "#express",
  ],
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
  ["광저우", "+86 137 1077 3787", "louis@pnconsol.com"],
  ["선전", "+86 158 1385 9455", "ANNIESEO@PNCONSOL.COM"],
  ["상하이", "+86 185 0302 2637", "bella@pnconsol.com"],
  ["홍콩", "+86 186 8052 9679", "logan@pnconsol.com"],
  ["베트남", "+84 76 560 9002", "LIAM.KANG@PNCSCM.COM"],
];
const office = $("#office"),
  modal = $("dialog");
branches.forEach(([city, phone, email], i) => {
  office.add(new Option(city, email));
  $("#offices").insertAdjacentHTML(
    "beforeend",
    `<div><strong>${city}</strong><a href="tel:${phone.replaceAll(" ", "")}">${phone}</a><a href="mailto:${email}">${email}</a><button data-office="${i}" data-quote>견적 문의</button></div>`,
  );
});
office.onchange = () => ($("#address").textContent = office.value);
document.querySelectorAll("[data-quote]").forEach(
  (btn) =>
    (btn.onclick = () => {
      menu(false);
      $("#title").textContent = (btn.dataset.quote + " 견적 문의").trim();
      office.selectedIndex = Number(btn.dataset.office || 0);
      office.onchange();
      $("output").textContent = "";
      modal.showModal();
    }),
);
$("#close").onclick = () => modal.close();
const message = () =>
  [
    $("#title").textContent,
    "운송 구간 " + $("#route").value,
    "화물 및 요청사항",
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
    $("output").textContent = "문의 내용을 복사했습니다.";
  } catch {
    $("output").textContent = message();
  }
};
