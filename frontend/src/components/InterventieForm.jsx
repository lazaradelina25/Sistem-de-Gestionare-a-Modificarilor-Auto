import { useState } from "react";
import { CATEGORII } from "../constants.js";
import styles from "./InterventieForm.module.css";

export default function InterventieForm({ onAdd }) {
  const [titlu, setTitlu] = useState("");
  const [categorie, setCategorie] = useState(CATEGORII[0].value);
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const curatat = titlu.trim();
    if (!curatat) {
      setFormError("Titlul este obligatoriu.");
      return;
    }

    setFormError("");
    setSubmitting(true);
    try {
      await onAdd({ titlu: curatat, categorie, gata: false });
      setTitlu("");
      setCategorie(CATEGORII[0].value);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} data-testid="form" noValidate>
      <label>
        Titlu
        <input
          type="text"
          value={titlu}
          onChange={(e) => setTitlu(e.target.value)}
          placeholder="Ex: Schimb ulei și filtre"
          aria-invalid={Boolean(formError)}
          data-testid="title-input"
        />
      </label>

      <label>
        Categorie
        <select
          value={categorie}
          onChange={(e) => setCategorie(e.target.value)}
          data-testid="category-select"
        >
          {CATEGORII.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </label>

      {formError && (
        <p className="error" data-testid="form-error">
          {formError}
        </p>
      )}

      <button type="submit" className="btn" disabled={submitting} data-testid="submit-btn">
        {submitting ? "Se adaugă..." : "Adaugă"}
      </button>
    </form>
  );
}