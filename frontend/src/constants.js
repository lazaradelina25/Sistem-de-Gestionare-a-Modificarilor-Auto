export const CATEGORII = [
  { value: "mentenanta", label: "Mentenanță" },
  { value: "reparatie", label: "Reparație" },
  { value: "modificare", label: "Modificare" },
  { value: "Tuning", label: "Tuning" },
];

export const ETICHETE_CATEGORIE = Object.fromEntries(
  CATEGORII.map((c) => [c.value, c.label])
);
