const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
const redirectUri = "http://127.0.0.1:5173/";

const generateRandomString = (length) => {
  const possible =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  const values = crypto.getRandomValues(new Uint8Array(length));

  return values.reduce((acc, x) => acc + possible[x % possible.length], "");
};

const sha256 = async (plain) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);

  return window.crypto.subtle.digest("SHA-256", data);
};

const base64encode = (input) => {
  return btoa(String.fromCharCode(...new Uint8Array(input)))
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
};

const Spotify = {
  async login() {
    const codeVerifier = generateRandomString(64);

    localStorage.setItem("code_verifier", codeVerifier);

    const hashed = await sha256(codeVerifier);

    const codeChallenge = base64encode(hashed);

    const scope = "playlist-modify-public playlist-modify-private";

    const authUrl = new URL("https://accounts.spotify.com/authorize");

    const params = {
      response_type: "code",
      client_id: clientId,
      scope,
      code_challenge_method: "S256",
      code_challenge: codeChallenge,
      redirect_uri: redirectUri,
    };

    authUrl.search = new URLSearchParams(params).toString();

    window.location.href = authUrl.toString();
  },
  getCode() {
    const urlParams = new URLSearchParams(window.location.search);

    return urlParams.get("code");
  },
  async getAccessToken() {
    const existingToken = localStorage.getItem("access_token");
    if (existingToken) return existingToken;

    const code = this.getCode();
    if (!code) return null;

    const codeVerifier = localStorage.getItem("code_verifier");

    const result = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: clientId,
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
        code_verifier: codeVerifier,
      }),
    });

    const data = await result.json();

    localStorage.setItem("access_token", data.access_token);

    window.history.replaceState({}, document.title, "/");

    return data.access_token;
  },
  async search(term) {
    try {
      const token = localStorage.getItem("access_token");

      const response = await fetch(
        `https://api.spotify.com/v1/search?type=track&q=${term}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const jsonResponse = await response.json();

      if (!jsonResponse.tracks) {
        return [];
      }

      return jsonResponse.tracks.items.map((track) => ({
        id: track.id,
        name: track.name,
        artist: track.artists.map((artist) => artist.name).join(", "),
        album: track.album.name,
        image: track.album.images[0]?.url,
        uri: track.uri,
      }));
    } catch (error) {
      console.error("Search failed:", error);
      return [];
    }
  },
  async savePlaylist(name, trackUris) {
    try {
      if (!name || !trackUris.length) return;

      const accessToken = localStorage.getItem("access_token");

      const playlistResponse = await fetch(
        "https://api.spotify.com/v1/me/playlists",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name,
            description: "Created with Jammming",
            public: false,
          }),
        },
      );

      const playlistData = await playlistResponse.json();
      const playlistId = playlistData.id;

      await fetch(`https://api.spotify.com/v1/playlists/${playlistId}/items`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ uris: trackUris }),
      });
    } catch (error) {
      console.error("Saving playlist failed:", error);
      return [];
    }
  },
};

export default Spotify;
