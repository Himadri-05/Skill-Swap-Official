import React, { useEffect, useState } from "react";
import "./App.css";

export default function Matches({ email, chatNow }) {
  const [matches, setMatches] = useState([]);

  // Dummy Users Data
  const dummyUsers = [
    { name: "Aarav Singh", email: "aarav@mail.com", skillHave: "JavaScript", skillWant: "Python" },
    { name: "Meera Kapoor", email: "meera@mail.com", skillHave: "React", skillWant: "Node.js" },
    { name: "Rohan Sharma", email: "rohan@mail.com", skillHave: "Python", skillWant: "JavaScript" },
    { name: "Priya Verma", email: "priya@mail.com", skillHave: "UI/UX", skillWant: "React" },
    { name: "Arjun Mehta", email: "arjun@mail.com", skillHave: "C++", skillWant: "Web Dev" },
  ];

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("userData"));

    if (!userData) return;

    const filteredMatches = dummyUsers.filter(
      (u) =>
        u.email !== email &&
        u.skillHave.toLowerCase() === userData.skillWant.toLowerCase()
    );

    setMatches(filteredMatches);
  }, [email]);

  return (
    <div className="page-container">
      <h2 className="title">✨ Your Skill Matches</h2>
      <p className="subtitle">Choose someone to start chatting! 💬</p>

      {matches.length === 0 ? (
        <p className="no-match">No matches found 😢</p>
      ) : (
        <div className="scroll-list">
          {matches.map((m, index) => (
            <div key={index} className="match-card">
              <h3>{m.name}</h3>
              <p>Has Skill: <b>{m.skillHave}</b></p>
              <p>Wants Skill: <b>{m.skillWant}</b></p>

              <button
                className="btn blue"
                onClick={() => chatNow(m.email)}
              >
                Chat Now 🚀
              </button>
            </div>
          ))}
        </div>
      )}

      <button className="btn red close" onClick={() => window.location.reload()}>
        Logout
      </button>
    </div>
  );
}
