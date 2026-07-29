import axios from "axios";
import { useState } from "react";

function DogsApi() {
  const [img, setImg] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const getDog = async () => {
    try {
      setError(false);
      setLoading(true);
      const response = await axios.get(
        "https://dog.ceo/api/breeds/image/random",
      );
      setImg(response.data.message);
    } catch (error) {
      console.log(error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      {error ? (
        <div>Failed to fetch dog's image</div>
      ) : (
        <div>
          <button onClick={getDog} disabled={loading}>
            {loading ? "loading..." : "Get Dog Image"}
          </button>
          <img src={img} width="300" />
        </div>
      )}
    </>
  );
}
export default DogsApi;
