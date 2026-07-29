import axios from "axios";
import { useState } from "react";
function FakeProducts() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const getProducts = async () => {
    try {
      setError(false);
      setLoading(true);
      const response = await axios.get("https://fakestoreapi.com/products");
      setData(response.data);
    } catch (error) {
      setError(true);
      setData([]);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <button onClick={getProducts}>
        {loading ? "loading..." : "get products"}
      </button>
      {error && <p>Error</p>}
      {data.length > 0 && (
        <>
          {data.map((obj) => {
            return (
              <div key={obj.id}>
                <p>{obj.id}</p>
                <p>{obj.title}</p>
                <p>{obj.price}</p>
                <img src={obj.image} alt={obj.title} />
              </div>
            );
          })}
        </>
      )}
    </>
  );
}
export default FakeProducts;
