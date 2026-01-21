const receptukai = [
  {
    pic: "https://www.lamaistas.lt/uploads/modules/recipes/thumb920x573/35684.jpg",
    nick: "Obuolių pyragas",
    desc: "Šis sviestinis obuolių pyragas – minkštas, purus ir aromatingas, su švelnia vanile ir rūgšteliais obuoliais. Idealiai tinka mėgstantiems tradicinius, bet išskirtinai gardžius obuolių pyragus.",
    ingredients: [
      {
        name: "Kiaušiniai (vnt.)",
        amount: 4,
      },
      {
        name: "Sviestas (g.)",
        amount: 200,
      },
      {
        name: "Kvietiniai miltai (g.)",
        amount: 250,
      },
      {
        name: "Cukrus (g.)",
        amount: 180,
      },
      {
        name: "Obuoliai (vnt.)",
        amount: 5,
      },
      {
        name: "Kepimo milteliai (šaukšteliai)",
        amount: 2,
      },
      {
        name: "Vanilinis cukrus (šaukšteliai)",
        amount: 2,
      },
    ],
    // https://www.lamaistas.lt/receptas/sviestinis-obuoliu-pyragas-mano-pats-paciausias-58490
  },
  {
    pic: "https://www.lamaistas.lt/uploads/modules/recipes/thumb920x573/31798.jpg",
    nick: "Brownie pyragas",
    desc: "Šis šokoladinis braunis turi traškią plutelę ir tobulai drėgną, minkštą vidų. Jis intensyviai šokoladinis ir saldus, bet po kiekvieno kąsnio norisi dar daugiau. Puikus pasirinkimas tikriems šokolado mėgėjams.",
    ingredients: [
      {
        name: "Juodas šokoladas (g.)",
        amount: 250,
      },
      {
        name: "Cukrus (g.)",
        amount: 160,
      },
      {
        name: "Sviestas (g.)",
        amount: 150,
      },
      {
        name: "Kiaušiniai (vnt.)",
        amount: 3,
      },
      {
        name: "Miltai (g.)",
        amount: 60,
      },
      {
        name: "Vanilės ekstraktas (šaukšteliai)",
        amount: 1,
      },
      {
        name: "Tirpi kava (šaukšteliai)",
        amount: 1,
      },
      {
        name: "Druska (žiupsniai)",
        amount: 1,
      },
    ],
  },
  // https://www.lamaistas.lt/receptas/tobulas-sokoladinis-braunis-60903
  {
    pic: "https://beatosvirtuve.lt/wp-content/uploads/2021/07/untitled-19-scaled-e1706533271694-783x1024.jpg",
    nick: "Vyšnių pyragas",
    desc: "Šis vyšnių pyragas – klasikinis amerikietiškas desertas su traškia, auksine plutele ir sultingu, aromatingu įdaru. Skanus tiek šiltas, tiek atvėsęs, o šalia puikiai dera plakta grietinėlė ar vaniliniai ledai.",
    // https://beatosvirtuve.lt/receptai/amerikietiskas-vysniu-pyragas/
    ingredients: [
      {
        name: "Miltai (g.)",
        amount: 280,
      },
      {
        name: "Sviestas (g.)",
        amount: 230,
      },
      {
        name: "Vanduo (šaukštai)",
        amount: 6,
      },
      {
        name: "Druska (žiupsniai)",
        amount: 1,
      },
      {
        name: "Vyšnios (kg)",
        amount: 1,
      },
      {
        name: "Cukrus (g)",
        amount: 140,
      },
      {
        name: "Kukurūzų krakmolas (g)",
        amount: 30,
      },
      {
        name: "Citrinos žievelė (vnt.)",
        amount: 1,
      },
      {
        name: "Cinamonas (šaukšteliai)",
        amount: 0.5,
      },
    ],
  },
];

const container = document.getElementById("receptai");
const ingredientuSarasasDiv = document.getElementById("Ingridientu-sarasas");
const slinkis = document.getElementById("slinkis");
const skaiciusTxt = document.getElementById("skaicius");

let pasirinktasReceptas = null;

function atnaujintiIngredientus() {
  if (!pasirinktasReceptas) {
    ingredientuSarasasDiv.innerHTML = "<p>Pirmiausia pasirinkite receptą!</p>";
    return;
  }
  // ParseInt yra senas vertimas į skaičių value
  const porcijuSkaicius = parseInt(slinkis.value);

  let html = `<h3>${pasirinktasReceptas.nick} – ${porcijuSkaicius} porc.</h3><ul>`;

  pasirinktasReceptas.ingredients.forEach((ingridientas) => {
    const galutinisKiekis = ingridientas.amount * porcijuSkaicius;
    html += `<li><strong>${ingridientas.name}:</strong> ${galutinisKiekis}</li>`;
  });

  html += "</ul>";
  ingredientuSarasasDiv.innerHTML = html;
}

// Generuojame receptų korteles
receptukai.forEach((pyragas) => {
  const card = document.createElement("div");
  card.className = "pyragas";
  card.innerHTML = `
    <img src="${pyragas.pic}" alt="${pyragas.nick}" class="pyrago-img">
    <h3>${pyragas.nick}</h3>
    <p>${pyragas.desc}</p>
  `;

  card.addEventListener("click", () => {
    pasirinktasReceptas = pyragas;

    document
      .querySelectorAll(".pyragas")
      .forEach((c) => c.classList.remove("selected"));

    card.classList.add("selected");

    atnaujintiIngredientus();
  });

  container.appendChild(card);
});

slinkis.addEventListener("input", () => {
  skaiciusTxt.textContent = slinkis.value;
  atnaujintiIngredientus();
});
