import axios from "axios";
import { useState } from "react";

function Posts() {
  const [data, setData] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [updatedPost, setUpdatedPost] = useState(null);
  const [createdPost, setCreatedPost] = useState(null);
  const [postId, setPostId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getResponse = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/posts",
      );

      setData(response.data);
    } catch (e) {
      console.log(e);
      setError("Failed to fetch posts.");
    } finally {
      setLoading(false);
    }
  };

  const sendResponse = async () => {
    if (title.trim() === "" || body.trim() === "") {
      setError("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setCreatedPost(null);
      setUpdatedPost(null);
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
          title,
          body,
          userId: 1,
        },
      );

      setCreatedPost(response.data);

      setTitle("");
      setBody("");
    } catch (e) {
      console.log(e);
      setError("Failed to create post.");
    } finally {
      setLoading(false);
    }
  };
  const editResponse = async () => {
    setError("");

    if (postId.trim() === "" || title.trim() === "" || body.trim() === "") {
      setError("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);
      setUpdatedPost(null);
      setCreatedPost(null);
      setUpdatedPost(null);
      const response = await axios.put(
        `https://jsonplaceholder.typicode.com/posts/${postId}`,
        {
          id: Number(postId),
          title,
          body,
          userId: 1,
        },
      );

      setUpdatedPost(response.data);

      setPostId("");
      setTitle("");
      setBody("");
    } catch (e) {
      console.log(e);
      setError("Failed to update post.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <input
        type="number"
        placeholder="Enter Post ID"
        value={postId}
        onChange={(e) => setPostId(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button onClick={sendResponse} disabled={loading}>
        {loading ? "Sending..." : "Create Post"}
      </button>

      <button onClick={getResponse} disabled={loading}>
        {loading ? "Loading..." : "Get Posts"}
      </button>
      <button onClick={editResponse} disabled={loading}>
        {loading ? "Loading..." : "edit Posts"}
      </button>

      {error && <p>{error}</p>}

      {createdPost && (
        <div>
          <h3>Created Post</h3>
          <p>User ID: {createdPost.userId}</p>
          <p>ID: {createdPost.id}</p>
          <p>Title: {createdPost.title}</p>
          <p>Body: {createdPost.body}</p>
        </div>
      )}

      {data.length > 0 &&
        data.map((obj) => (
          <div key={obj.id}>
            <p>User ID: {obj.userId}</p>
            <p>Post ID: {obj.id}</p>
            <p>Title: {obj.title}</p>
            <hr />
          </div>
        ))}
      {updatedPost && (
        <div>
          <h3>Updated Post</h3>
          <p>ID: {updatedPost.id}</p>
          <p>User ID: {updatedPost.userId}</p>
          <p>Title: {updatedPost.title}</p>
          <p>Body: {updatedPost.body}</p>
        </div>
      )}
    </div>
  );
}

export default Posts;
