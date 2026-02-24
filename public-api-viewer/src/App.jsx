import React, { useEffect, useState } from "react";
import axios from "axios";
import PostCard from "./components/PostCard";
import "./App.css";

function App() {
  // WHAT: State to store API data
  // WHY: To render posts dynamically
  const [posts, setPosts] = useState([]);

  // WHAT: Loading state
  // WHY: To show loading indicator while fetching
  const [loading, setLoading] = useState(true);

  // WHAT: Error state
  // WHY: To handle API failures gracefully
  const [error, setError] = useState(null);

  // WHAT: useEffect
  // WHY: Run API call when component mounts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // HOW: Axios GET request
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/posts"
        );

        setPosts(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch data.");
        setLoading(false);
      }
    };

    fetchPosts();
  }, []); // Empty dependency array = run once

  // Conditional Rendering
  if (loading) return <h2>Loading data...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="container">
      <h1>Public API Data Viewer</h1>
      <div className="grid">
        {posts.slice(0, 12).map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

export default App;