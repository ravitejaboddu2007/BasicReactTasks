import axios from "axios";
import { useState } from "react";
function RandomUser() {
  const [user, setUser] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const userInfo = async () => {
    setError(false);
    try {
      setLoading(true);
      const response = await axios.get("https://randomuser.me/api/");
      const fetchedUser = response.data.results[0];
      setUser(fetchedUser);
    } catch (e) {
      console.log(e);
      setError(true);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      {error ? (
        <div>Failed to fetch user info</div>
      ) : (
        <>
          <button onClick={userInfo} disabled={loading}>
            {loading ? "loading..." : "Get User Info"}
          </button>
        </>
      )}
      {user && (
        <>
          <div>
            <img src={user.picture.thumbnail}></img>
            <p>
              Name:{user.name.first} {user.name.last}
            </p>
            <p>Email: {user.email}</p>

            <p>Phone: {user.phone}</p>

            <p>Country: {user.location.country}</p>
          </div>
        </>
      )}
    </>
  );
}
export default RandomUser;
