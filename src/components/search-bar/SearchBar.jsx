import Button from "../global/Button";
import styles from "./SearchBar.module.css";
import Spotify from "../../utils/Spotify";

function SearchBar({ search, setSearch, setSongs }) {
  const handleSubmit = async (e) => {
    e.preventDefault();
    const songs = await Spotify.search(search);
    setSongs(songs);
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="search"
          id="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button icon="search" type="submit">
          Search
        </Button>
      </form>
    </div>
  );
}

export default SearchBar;
