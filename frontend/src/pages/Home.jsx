import { useEffect, useState } from "react";
import axios from "axios";
import socket from "../services/socket";

function Home() {
  const [feeds, setFeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchFeeds();

    socket.on("new-feed", (feed) => {
      setFeeds((prev) => {
        const exists = prev.find((f) => f._id === feed._id);

        if (exists) return prev;

        return [feed, ...prev];
      });
    });

    return () => {
      socket.off("new-feed");
    };
  }, []);

  const fetchFeeds = async () => {
    try {
      const res = await axios.get("http://localhost:5000/feed");

      setFeeds(res.data.data);
    } catch (err) {
      setError("Failed to fetch feeds");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Realtime Feed</h1>

      {feeds.map((feed) => (
        <div
          key={feed._id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <p>{feed.message}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;