export const CATEGORII = ["mentenanta", "reparatie", "modificare", "Tuning"];
const TITLU_MAX = 100;

export function valideazaInterventie(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.titlu !== undefined) {
    if (typeof body.titlu !== "string" || body.titlu.trim() === "") {
      erori.push("titlu este obligatoriu");
    } else if (body.titlu.trim().length > TITLU_MAX) {
      erori.push(`titlu are maximum ${TITLU_MAX} de caractere`);
    } else {
      date.titlu = body.titlu.trim();
    }
  }

  if (!partial || body.categorie !== undefined) {
    const c = body.categorie ?? "mentenanta";
    if (!CATEGORII.includes(c)) {
      erori.push(`categorie trebuie să fie una din: ${CATEGORII.join(", ")}`);
    } else {
      date.categorie = c;
    }
  }

  if (body.gata !== undefined) {
    if (typeof body.gata !== "boolean") {
      erori.push("gata trebuie să fie true sau false");
    } else {
      date.gata = body.gata;
    }
  } else if (!partial) {
    date.gata = false;
  }

  return { erori, date };
}

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}