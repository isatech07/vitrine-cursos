import styles from './Rodape.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.linha}></div>
      <p>Curso Técnico em Informática para Internet - 3º módulo | 2026</p>
    </footer>
  );
}