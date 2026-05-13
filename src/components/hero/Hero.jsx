import styles from "./Hero.module.css";

function Hero({ children }) {
  return (
    <div className={styles.container}>
      <h1>Jammming</h1>
      <p>Find your favorite songs and add them to your Spotify playlist</p>
      {children}
    </div>
  );
}

export default Hero;
