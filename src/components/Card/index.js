import styles from './Card.module.css';

export default function Card({ emoji, nivel, titulo, descricao }) {
    return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.emoji}>{emoji}</span>
        <span className={styles.nivel}>{nivel}</span>
      </div>

      <h3 className={styles.titulo}>{titulo}</h3>

      <p className={styles.descricao}>
        {descricao}
      </p>

      <button className={styles.botao}>
        Ver detalhes
      </button>
    </div>
    )
}