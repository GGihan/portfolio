import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={`${styles.homeContainer} flex-column`}>
      <section className={`${styles.aboutSection} flex-row`}>
        <div className={styles.test}></div>
      </section>
      <div className={styles.test}></div>
      <div className={styles.test}></div>
    </div>
  );
}
