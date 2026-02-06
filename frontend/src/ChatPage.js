import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ChatPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/user/${id}`)
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(err => console.error("Error:", err));
  }, [id]);

  if (!user) return <h2>Loading...</h2>;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Chat with {user.name}</h2>
      <p>You can now chat and exchange knowledge!</p>

      <div style={{ marginTop: "30px" }}>
        <textarea
          placeholder="Type your message..."
          style={{
            width: "60%",
            height: "150px",
            padding: "10px",
            fontSize: "16px",
            borderRadius: "8px",
          }}
        ></textarea>

        <br /><br />

        <button style={{
          backgroundColor: "#007bff",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "16px"
        }}>
          Send
        </button>

        <br /><br />
        <Link to="/">
          <button style={{
            backgroundColor: "gray",
            color: "white",
            padding: "8px 20px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}>
            Back
          </button>
        </Link>
      </div>
    </div>
  );
}

export default ChatPage;
