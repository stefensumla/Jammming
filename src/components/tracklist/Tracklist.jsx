import Track from "../track/Track";
import styles from "./Tracklist.module.css";

function Tracklist({ songs, handleClick, icon }) {
  return (
    <div className={styles.container}>
      {songs.map((song) => (
        <Track
          key={song.id}
          song={song}
          handleClick={handleClick}
          icon={icon}
        />
      ))}
    </div>
  );
}

export default Tracklist;
