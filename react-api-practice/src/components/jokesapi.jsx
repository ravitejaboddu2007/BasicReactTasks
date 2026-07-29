import axios from "axios";
import { useState } from "react";
function JokesApi() {
  const [joke, setJoke] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const getJoke = async () => {
    try {
      setError(false);
      setLoading(true);
      const response = await axios.get(
        "https://official-joke-api.appspot.com/random_joke",
      );

      setJoke(response.data);
    } catch (e) {
      console.log(e);
      setError(true);
      setJoke({});
    }
    setLoading(false);
  };
  return (
    <>
      <button onClick={getJoke} disabled={loading}>
        {loading ? "loading..." : "Get Joke"}
      </button>
      {error ? (
        <div>Failed to fetch joke</div>
      ) : (
        <>
          <h3>{joke.setup}</h3>
          <h3>{joke.punchline}</h3>
        </>
      )}
    </>
  );
}
export default JokesApi;
