import { useState } from "react";
import { PRIORITATI } from "../constants.js";
import styles from "./InterventieForm.module.css";

export default function InterventieForm({
  categorii = [],
  initial = {},
  onSubmit,
  submitLabel = "Adaugă",
  resetDupaSalvare = true,
  arataStatus = false,
}) {
  const [titlu, setTitlu] = useState(initial.titlu ?? "");
  const [prioritate, setPrioritate] = useState(initial.prioritate ?? "medie");
  const [categorieId, setCategorieId] = useState(
    initial.categorie_id ? String(initial.categorie_id) : ""
  );
  const [gata, setGata] = useState(Boolean(initial.gata));
  const [eroare, setEroare] = useState("");
  const [seTrimite, setSeTrimite] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const curat = titlu.trim();
    if (!curat) {
      setEroare("Titlul este obligatoriu");
      return;
    }

    setEroare("");
    setSeTrimite(true);

    try {
      const payload = {
        titlu: curat,
        prioritate,
        categorie_id: categorieId ? Number(categorieId) : null,
      };
      if (arataStatus) {
        payload.gata = gata;
      }

      await onSubmit(payload);

      if (resetDupaSalvare) {
        setTitlu("");
        setPrioritate("medie");
        setCategorieId("");
        setGata(false);
      }
    } catch (err) {
      setEroare(err.message || "Nu am putut salva intervenția.");
    } finally {
      setSeTrimite(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} data-testid="form">
      <label className={styles.field}>
        <span>Titlu *</span>
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: Schimb ulei și filtre"
          aria-invalid={Boolean(eroare)}
          disabled={seTrimite}
          data-testid="input-title"
        />
      </label>

      <label className={styles.field}>
        <span>Prioritate</span>
        <select
          value={prioritate}
          onChange={(e) => setPrioritate(e.target.value)}
          disabled={seTrimite}
          data-testid="input-priority"
        >
          {PRIORITATI.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span>Categorie</span>
        <select
          value={categorieId}
          onChange={(e) => setCategorieId(e.target.value)}
          disabled={seTrimite}
          data-testid="input-category"
        >
          <option value="">Fără categorie</option>
          {categorii.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nume}
            </option>
          ))}
        </select>
      </label>

      {arataStatus && (
        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={gata}
            onChange={(e) => setGata(e.target.checked)}
            disabled={seTrimite}
            data-testid="input-done"
          />
          <span>Intervenție finalizată</span>
        </label>
      )}

      {eroare && (
        <p className="error" role="alert" data-testid="form-error">
          {eroare}
        </p>
      )}

      <button type="submit" disabled={seTrimite} data-testid="form-submit">
        {seTrimite ? "Se salvează..." : submitLabel}
      </button>
    </form>
  );
}