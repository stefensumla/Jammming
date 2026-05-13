import Button from "../global/Button";
import Tracklist from "../tracklist/Tracklist";
import styles from "./Playlist.module.css";
import Spotify from "../../utils/Spotify";

function Playlist({
  playlistSongs,
  setPlaylistSongs,
  playlistName,
  setPlaylistName,
}) {
  const handleClick = (songToRemove) => {
    setPlaylistSongs((prevSongs) =>
      prevSongs.filter((song) => song.id !== songToRemove.id),
    );
  };

  const handleSave = async () => {
    if (playlistName === "") {
      alert("Give your playlist a name!");
      return;
    }
    const trackUris = playlistSongs.map((song) => song.uri);

    await Spotify.savePlaylist(playlistName, trackUris);
    setPlaylistName("");
    setPlaylistSongs([]);
  };

  return (
    <div className={styles.container}>
      <input
        type="text"
        placeholder="New Playlist Name"
        id="playlistName"
        name="playlistName"
        value={playlistName}
        onChange={(e) => setPlaylistName(e.target.value)}
      />
      <Tracklist songs={playlistSongs} handleClick={handleClick} icon="cross" />
      {playlistSongs.length > 0 && (
        <Button onClick={handleSave} icon="spotify">
          Save to Spotify
        </Button>
      )}
    </div>
  );
}

export default Playlist;
