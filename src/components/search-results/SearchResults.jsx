import Tracklist from "../tracklist/Tracklist";
import styles from "./SearchResults.module.css";

function SearchResults({ songs, playlistSongs, setPlaylistSongs }) {
  const handleClick = (song) => {
    // if (playlistSongs.map((prev) => prev.id).includes(song.id)) {
    if (playlistSongs.some((prev) => prev.id === song.id)) {
      alert("Song is already in the playlist!");
      return;
    }
    setPlaylistSongs((prevSongs) => {
      return [song, ...prevSongs];
    });
  };

  return (
    <div className={styles.container}>
      <h2>Search results</h2>
      <Tracklist songs={songs} handleClick={handleClick} icon="plus" />
    </div>
  );
}

export default SearchResults;
