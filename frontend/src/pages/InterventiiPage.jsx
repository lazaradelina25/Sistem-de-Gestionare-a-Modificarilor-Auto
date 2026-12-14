import { useEffect, useState } from "react";
import InterventieList from "../components/InterventieList.jsx";
import InterventieForm from "../components/InterventieForm.jsx";
import {
  createInterventie,
  deleteInterventie,
  fetchCategorii,
  fetchInterventii,
  updateInterventie,
} from "../api.js";
import styles from "./InterventiiPage.module.css";

export default function InterventiiPage() {
  const [interventii, setInterventii] = useState([]);
  const [categorii, setCategorii] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const [dateInterventii, dateCategorii] = await Promise.all([
          fetchInterventii(),
          fetchCategorii(),
        ]);
        if (!ignore) {
          setInterventii(dateInterventii);
          setCategorii(dateCategorii);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleAdd(item) {
    const creat = await createInterventie(item);
    setInterventii((prev) => [creat, ...prev]);
  }

  async function handleToggle(id) {
    const item = interventii.find((t) => t.id === id);
    if (!item) return;
    try {
      const actualizat = await updateInterventie(id, { gata: !item.gata });
      setInterventii((prev) => prev.map((t) => (t.id === id ? actualizat : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteInterventie(id);
      setInterventii((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const active = interventii.filter((t) => !t.gata).length;

  return (
    <div className={styles.grid}>
      <section className="panel">
        <h2>Adaugă intervenție</h2>
        <InterventieForm categorii={categorii} onSubmit={handleAdd} />
      </section>
      <section className="panel">
        <h2>Intervențiile mele</h2>
        <p className={styles.summary}>
          {interventii.length} intervenții, dintre care {active} active
        </p>
        {loading && (
          <p className="info" data-testid="loading">
            Se încarcă...
          </p>
        )}
        {error && (
          <p className="error" data-testid="error">
            {error}
          </p>
        )}
        {!loading && (
          <InterventieList
            interventii={interventii}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        )}
      </section>
    </div>
  );
}