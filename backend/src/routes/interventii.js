import { Router } from "express";
import { parseId, valideazaInterventie } from "../validation.js";

const router = Router();

let interventii = [
  { id: 1, titlu: "Schimb filtru aer și ulei", gata: false, categorie: "mentenanta" },
  { id: 2, titlu: "Înlocuire plăcuțe frână", gata: true, categorie: "reparatie" },
  { id: 3, titlu: "Instalare suspensie sport", gata: false, categorie: "modificare" }
];
let nextId = 4;

function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }
  const index = interventii.findIndex((t) => t.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Intervenția nu există" });
  }
  return index;
}

router.get("/", (req, res) => {
  res.json(interventii);
});

router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(interventii[index]);
});

router.post("/", (req, res) => {
  const { erori, date } = valideazaInterventie(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const nouaInterventie = { id: nextId++, ...date };
  interventii.push(nouaInterventie);
  res.status(201).json(nouaInterventie);
});

router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  const { erori, date } = valideazaInterventie(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  interventii[index] = { ...interventii[index], ...date };
  res.json(interventii[index]);
});

router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  interventii.splice(index, 1);
  res.status(204).end();
});

export default router;