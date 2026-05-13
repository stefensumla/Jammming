import { useEffect, useState } from "react";
import Playlist from "./components/playlist/Playlist";
import SearchResults from "./components/search-results/SearchResults";
import SearchBar from "./components/search-bar/SearchBar";
import styles from "./App.module.css";
import Hero from "./components/hero/Hero";
import Spotify from "./utils/Spotify";
import Button from "./components/global/Button";

function App() {
  const [songs, setSongs] = useState([]);
  const [playlistSongs, setPlaylistSongs] = useState([]);
  const [search, setSearch] = useState("");
  const [playlistName, setPlaylistName] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState("");

  useEffect(() => {
    const init = async () => {
      await Spotify.getAccessToken();
      const token = localStorage.getItem("access_token");
      if (token) {
        setIsLoggedIn(true);
      }
    };
    init();
  }, []);

  return (
    <div className={styles.container}>
      <Hero>
        {isLoggedIn ? (
          <SearchBar
            search={search}
            setSearch={setSearch}
            setSongs={setSongs}
          />
        ) : (
          <Button onClick={() => Spotify.login()}>Login with Spotify</Button>
        )}
      </Hero>
      {isLoggedIn && (
        <div className={styles.tracklists}>
          <SearchResults
            songs={songs}
            playlistSongs={playlistSongs}
            setPlaylistSongs={setPlaylistSongs}
          />
          <Playlist
            playlistSongs={playlistSongs}
            setPlaylistSongs={setPlaylistSongs}
            playlistName={playlistName}
            setPlaylistName={setPlaylistName}
          />
        </div>
      )}
    </div>
  );
}

export default App;
