// Atualiza o HTML legível sem JavaScript e o JSON-LD usando o mesmo catálogo.
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";
const read = (name) => readFileSync("docs/" + name, "utf8");
const menu = vm.runInNewContext(read("menu.js") + ";menu");
const titles = JSON.parse(
  read("app.js")
    .match(/const titles = (\[[^;]+\]);/)[1]
    .replace(/,\s*]/, "]"),
);
if (menu.length !== titles.length)
  throw new Error("Confira a ordem das categorias");
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const content = menu
  .map(
    ([, products], i) =>
      "<section><h2>" +
      escape(titles[i]) +
      "</h2><ul>" +
      products
        .map(
          ([, name, price, info]) =>
            "<li><span>" +
            escape(name) +
            (info ? "<small>" + escape(info) + "</small>" : "") +
            "</span><b>R$ " +
            (price / 100).toFixed(2).replace(".", ",") +
            "</b></li>",
        )
        .join("") +
      "</ul></section>",
  )
  .join("\n");
const url = "https://raphaelsr.github.io/divino-grao-menu/";
const schema = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Divino Grão",
  image: url + "logo.jpg",
  logo: url + "logo.jpg",
  telephone: "+5591993016739",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. João Paulo II, s/n, Curió-Utinga",
    addressLocality: "Belém",
    addressRegion: "PA",
    addressCountry: "BR",
  },
  containedInPlace: {
    "@type": "Place",
    name: "Recanto da Volta, Parque Estadual do Utinga",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
        "Monday",
      ],
      opens: "06:30",
      closes: "17:00",
    },
  ],
  sameAs: ["https://www.instagram.com/divinograo.pa/"],
  menu: url,
  hasMenu: {
    "@type": "Menu",
    name: "Cardápio Divino Grão",
    url,
    inLanguage: "pt-BR",
    hasMenuSection: menu.map(([, products], i) => ({
      "@type": "MenuSection",
      name: titles[i],
      hasMenuItem: products.map(([, name, price, description]) => ({
        "@type": "MenuItem",
        name,
        ...(description ? { description } : {}),
        offers: {
          "@type": "Offer",
          price: (price / 100).toFixed(2),
          priceCurrency: "BRL",
        },
      })),
    })),
  },
};
let html = read("index.html");
for (const [name, value] of [
  [
    "dados",
    '<script type="application/ld+json">' +
      JSON.stringify(schema).replaceAll("<", "\\u003c") +
      "</script>",
  ],
  ["lista", content],
]) {
  const start = "<!--" + name + "-->",
    end = "<!--fim-" + name + "-->";
  if (!html.includes(start) || !html.includes(end))
    throw new Error("Marcadores ausentes");
  html =
    html.split(start)[0] +
    start +
    "\n" +
    value +
    "\n" +
    end +
    html.split(end)[1];
}
writeFileSync("docs/index.html", html);
