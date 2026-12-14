import { Link } from "react-router-dom";
import { ETICHETE_PRIORITATE } from "../constants.js";
import styles from "./InterventieCard.module.css";

export default function InterventieCard({ interventie, onToggle, onDelete }) {
  const eticheta = ETICHETE_PRIORITATE[interventie.prioritate] ?? interventie.prioritate;
  const badgeClass = interventie.prioritate
    ? `badge badge-${String(interventie.prioritate).toLowerCase()}`
    : "badge";

  return (
    <li
      className={interventie.gata ? `${styles.card} ${styles.done}` : styles.card}
      data-testid="item"
      data-id={interventie.id}
    >
      <div className={styles.main}>
        <input
          type="checkbox"
          checked={Boolean(interventie.gata)}
          onChange={() => onToggle(interventie.id)}
          aria-label={`Marchează ${interventie.titlu}`}
          data-testid="item-toggle"
        />
        <div>
          <Link
            to={`/interventii/${interventie.id}`}
            className={styles.title}
            data-testid="item-link"
          >
            {interventie.titlu}
          </Link>
          {interventie.prioritate && (
            <span className={badgeClass}>{eticheta}</span>
          )}
          {interventie.categorie_nume && (
            <span className={styles.categorie}>{interventie.categorie_nume}</span>
          )}
        </div>
      </div>
      <button
        type="button"
        className="btn-danger"
        onClick={() => onDelete(interventie.id)}
        aria-label={`Șterge ${interventie.titlu}`}
        data-testid="item-delete"
      >
        Șterge
      </button>
    </li>
  );
}