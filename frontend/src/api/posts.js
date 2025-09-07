import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:7000/posts", // backend running at 5000
});

// Get all posts
export const fetchPosts = () => API.get("");

// Create post
export const createPost = (newPost) => API.post("/", newPost);

// Update post
export const updatePost = (id, updatedPost) => API.put(`/${id}`, updatedPost);

// Delete post
export const deletePost = (id) => API.delete(`/${id}`);