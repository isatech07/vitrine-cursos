import styles from './Topo.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <h1>Vitrine de Cursos</h1>
      <p>Explore nossos cursos disponíveis</p>
    </header>
  );
}