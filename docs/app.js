const $ = (id) => document.getElementById(id);
const paths = {
  clock: "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 6v6l4 2",
  theme:
    "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 2v20M15 4v16M18 5v14M20.5 8v8",
  pin: "M19 10Q19 15 12 22Q5 15 5 10A7 7 0 1 1 19 10M15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0",
  bag: "M4 7H20L21 21H3ZM8 9V6a4 4 0 0 1 8 0V9",
  search: "M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15l6 6",
  info: "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 11v5M12 7.5v.3",
  close: "M6 6l12 12M6 18L18 6",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  plus: "M5 12h14M12 5v14",
  minus: "M5 12h14",
};
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
  paths[k] +
  '"/></svg>';
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
const groups = [
  "Cafés",
  "Lanches",
  "Tapiocas",
  "Sucos",
  "Sobremesas",
  "Frapês",
  "Wraps",
  "Bebidas",
  "Especiais",
];
const titles = [
  "Cafés e chocolates",
  "Lanches, pães e salgados",
  "Tapiocas, crepioca e panqueca",
  "Sucos, vitaminas e detox",
  "Frutas e sobremesas",
  "Frapês",
  "Wraps",
  "Água, refri e isotônicos",
  "Especiais e outros",
];
const products = menu.flatMap((g) => g[1]);
const money = (n) =>
  (n / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const clean = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/capp?ucc?ino/g, "capuccino");
let category = 0,
  cart = {},
  total = 0;
const dialog = document.querySelector("dialog");
try {
  let saved = JSON.parse(sessionStorage.getItem("grao"));
  for (const [id] of products)
    if (Number.isInteger(saved?.[id]) && saved[id] > 0 && saved[id] <= 99)
      cart[id] = saved[id];
} catch {}
function controls(id, name) {
  const q = cart[id] || 0;
  return (
    '<div class="controls">' +
    (q
      ? '<button aria-label="Diminuir ' +
        name +
        '" data-minus="' +
        id +
        '">' +
        icon("minus") +
        "</button><b>" +
        q +
        "</b>"
      : "") +
    '<button aria-label="Adicionar ' +
    name +
    '" data-plus="' +
    id +
    '" ' +
    (q === 99 ? "disabled" : "") +
    ">" +
    icon("plus") +
    "</button></div>"
  );
}
function render() {
  const term = clean($("query").value.trim());
  const list = term
    ? products.filter(([id, n, p, d]) =>
        term.split(/\s+/).every((w) => clean([id, n, d].join(" ")).includes(w)),
      )
    : menu[category][1];
  $("title").textContent = term ? "Resultados" : titles[category];
  $("amount").textContent =
    list.length + (list.length === 1 ? " item" : " itens");
  Array.from($("tabs").children).forEach((b, i) =>
    b.setAttribute("aria-pressed", !term && i === category),
  );
  $("items").innerHTML =
    list
      .map(([id, n, p, d]) => {
        let i = [
          "201",
          "202",
          "203",
          "204",
          "205",
          "206",
          "208",
          "209",
          "210",
        ].indexOf(id === "207" ? "206" : id);
        return (
          "<article>" +
          (id === "101"
            ? '<img src="coco.jpg" width="94" height="94" class="photo coconut" loading="lazy" alt="">'
            : id === "617"
              ? '<span class="photo cuscuz"></span>'
              : i < 0
                ? ""
                : '<span class="photo" style="background-position:' +
                  (i % 3) * 50 +
                  "% " +
                  Math.floor(i / 3) * 50 +
                  '%"></span>') +
          '<div class="name"><h3>' +
          n +
          "</h3>" +
          (d ? "<small>" + d + "</small>" : "") +
          "<strong>" +
          money(p) +
          "</strong></div>" +
          controls(id, n) +
          "</article>"
        );
      })
      .join("") ||
    '<div class="empty">Nenhum item encontrado.<br><button id="reset">Limpar busca</button></div>';
  const next = (category + 1) % groups.length;
  $("next").hidden = !!term;
  $("next").dataset.cat = next;
  $("next").textContent =
    "Ver " + titles[next].toLocaleLowerCase("pt-BR") + " →";
  if (!dialog.open)
    $("status").textContent =
      $("amount").textContent + " em " + $("title").textContent;
}
function update() {
  let qty = Object.values(cart).reduce((s, q) => s + q, 0);
  total = products.reduce((s, [id, n, p]) => s + p * (cart[id] || 0), 0);
  $("count").textContent = qty;
  $("bag").setAttribute(
    "aria-label",
    "Minha lista " + qty + (qty === 1 ? " item" : " itens"),
  );
  $("summary").hidden = !qty;
  $("summary").innerHTML =
    icon("bag") + " Ver lista (" + qty + ") <b>" + money(total) + "</b>";
  try {
    sessionStorage.setItem("grao", JSON.stringify(cart));
  } catch {}
}
function openPanel(title, html) {
  $("dialogTitle").textContent = title;
  $("body").innerHTML = html;
  if (!dialog.open) {
    $("dialogStatus").textContent = "";
    dialog.showModal();
    dialog.scrollTop = 0;
  }
}
function showList() {
  const rows = products
    .filter(([id]) => cart[id])
    .map(
      ([id, n, p]) =>
        '<article><div class="name"><h3>' +
        n +
        "</h3><small>" +
        cart[id] +
        " × " +
        money(p) +
        "</small><strong>" +
        money(cart[id] * p) +
        "</strong></div>" +
        controls(id, n) +
        "</article>",
    )
    .join("");
  openPanel(
    "Minha lista",
    "<p>Rascunho nesta aba. Nada será enviado à cafeteria.</p>" +
      (rows
        ? rows +
          '<div class="heading"><b>Total estimado</b><b>' +
          money(total) +
          "</b></div>"
        : "<p>Sua lista está vazia. Use o botão + para adicionar itens.</p>") +
      '<button class="primary" id="back">Voltar ao cardápio</button>',
  );
}
$("tabs").innerHTML = groups
  .map((n, i) => '<button data-cat="' + i + '">' + n + "</button>")
  .join("");
$("all").onclick = () =>
  openPanel(
    "Categorias",
    titles
      .map(
        (t, i) =>
          '<button class="option" data-cat="' +
          i +
          '">' +
          t +
          "<span>" +
          menu[i][1].length +
          "</span></button>",
      )
      .join(""),
  );
const themes = {
  auto: "Usar tema do aparelho",
  light: "Claro",
  dark: "Escuro",
};
$("theme").onclick = () => {
  const selected = document.documentElement.dataset.theme || "auto";
  openPanel(
    "Aparência",
    Object.entries(themes)
      .map(
        ([mode, name]) =>
          '<button class="option" data-theme-choice="' +
          mode +
          '" aria-pressed="' +
          (selected === mode) +
          '">' +
          name +
          (selected === mode ? '<span aria-hidden="true">✓</span>' : "") +
          "</button>",
      )
      .join(""),
  );
};
$("info").onclick = () =>
  openPanel(
    "Divino Grão",
    $("details").innerHTML +
      '<p>Horário informado no Instagram da cafeteria. Confirme feriados e informações sobre alergênicos com a equipe.</p><hr><p>Projeto independente, sem vínculo oficial. Capa e imagens de cafés ilustrativas, geradas com IA. Dados de 26/12/2026.</p><a href="https://admin.pdvlegal.com.br/food/divino-grao-cafeteria" rel="noreferrer">Consultar cardápio original</a>',
  );
$("bag").onclick = $("summary").onclick = showList;
$("closeDialog").onclick = () => dialog.close();
function align() {
  if (document.querySelector("header").getBoundingClientRect().bottom <= 1)
    window.scrollTo(0, document.querySelector("header").offsetHeight);
}
$("query").oninput = () => {
  align();
  render();
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const { plus, minus, cat, themeChoice } = b.dataset;
  if (themeChoice) {
    if (themeChoice === "auto") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = themeChoice;
    try {
      localStorage.setItem("grao-theme", themeChoice);
    } catch {}
    dialog.close();
    $("status").textContent = themes[themeChoice];
    return;
  }
  if (b.id === "back") dialog.close();
  if (cat !== undefined || b.id === "reset") {
    dialog.close();
    $("query").value = "";
    category = Number(cat ?? category);
    render();
    const tab = $("tabs").children[category];
    const strip = $("tabs");
    const left = tab.offsetLeft - 5;
    const right = tab.offsetLeft + tab.offsetWidth + 5;
    if (left < strip.scrollLeft) strip.scrollLeft = left;
    else if (right > strip.scrollLeft + strip.clientWidth)
      strip.scrollLeft = right - strip.clientWidth;
    tab.focus({ preventScroll: true });
    align();
  } else if (plus || minus) {
    const id = plus || minus;
    const active = dialog.open;
    cart[id] = (cart[id] || 0) + (plus ? 1 : -1);
    if (!cart[id]) delete cart[id];
    update();
    render();
    if (active) showList();
    const root = active ? dialog : $("items");
    const target =
      root.querySelector(
        "[data-" +
          ((minus && cart[id]) || cart[id] === 99 ? "minus" : "plus") +
          '="' +
          id +
          '"]',
      ) || $("back");
    target?.focus();
    $(active ? "dialogStatus" : "status").textContent =
      products.find((p) => p[0] === id)[1] +
      ", quantidade " +
      (cart[id] || 0) +
      ", total " +
      money(total);
  }
});
update();
render();
$("textMenu").open=false;
for (const el of document.querySelectorAll(
  ".tools,.actions,#interactiveHeading",
))
  el.hidden = false;
dialog.addEventListener("close", () => {
  if (document.activeElement === document.body) $("bag").focus();
});
