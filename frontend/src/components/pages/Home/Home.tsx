import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={`${styles.homeContainer} flex-column`}>
      <p>hello world!</p>
    </div>
  );
}
