import Button from "../global/Button";
import styles from "./Track.module.css";

function Track({ song, handleClick, icon = "" }) {
  return (
    <div className={styles.container}>
      <img
        className={styles.songImage}
        src={song.image}
        alt={`${song.name} album cover`}
      />
      <div className={styles.songInfo}>
        <p className={styles.songName}>{song.name}</p>
        <p className={styles.songArtist}>{song.artist}</p>
        <p className={styles.songAlbum}>{song.album}</p>
      </div>
      <p className={styles.songLength}>{song.length}</p>
      {handleClick ? (
        <Button onClick={() => handleClick(song)} icon={icon} />
      ) : null}
    </div>
  );
}

export default Track;
