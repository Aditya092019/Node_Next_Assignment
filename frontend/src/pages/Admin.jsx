import { useState } from "react";
import axios from "axios";

function Admin() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/feed", {
        message,
      });

      setMessage("");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Panel</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter feed"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
          }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px",
            marginLeft: "10px",
          }}
        >
          {loading ? "Adding..." : "Add Feed"}
        </button>
      </form>
    </div>
  );
}

export default Admin;