import { useEffect, useState } from "react";
import { fetchPosts, createPost, deletePost } from "./api/posts";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Load posts when app starts
  useEffect(() => {
  const loadPosts = async () => {
    try {
      const { data } = await fetchPosts();
      setPosts(data);
    } catch (err) {
      console.error(err);
    }
  };
  loadPosts();
}, []);

  const loadPosts = async () => {
    const { data } = await fetchPosts();
    setPosts(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) return;
    await createPost({ title, content });
    setTitle("");
    setContent("");
    loadPosts(); // refresh
  };

  const handleDelete = async (id) => {
    await deletePost(id);
    loadPosts();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">My Blog</h1>

      {/* Create Post Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded-lg shadow-md max-w-lg mx-auto mb-6"
      >
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border rounded mb-2"
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-2 border rounded mb-2"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Post
        </button>
      </form>

      {/* List of Posts */}
      <div className="max-w-lg mx-auto space-y-4">
        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-white p-4 rounded-lg shadow-md flex justify-between items-start"
          >
            <div>
              <h2 className="text-xl font-semibold">{post.title}</h2>
              <p className="text-gray-600">{post.content}</p>
            </div>
            <button
              onClick={() => handleDelete(post._id)}
              className="text-red-500 hover:underline"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
