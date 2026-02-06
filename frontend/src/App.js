// frontend/src/App.js
import React, { useState, useEffect } from "react";
import "./App.css";

const SKILLS = [
  "Web Development",
  "Graphic Designing",
  "Video Editing",
  "AI & ML",
  "Data Analysis",
  "Photography"
];

function defaultPersonality() {
  return [3, 3, 3, 3, 3];
}

export default function App() {
  const API = "http://localhost:5000";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [skillHave, setSkillHave] = useState("");
  const [skillWant, setSkillWant] = useState("");
  const [personality, setPersonality] = useState(defaultPersonality());

  const [users, setUsers] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingMatches, setLoadingMatches] = useState(false);

  // Load users when component mounts
  useEffect(() => {
    const load = async () => {
      setLoadingUsers(true);
      try {
        const res = await fetch(`${API}/users`);
        if (!res.ok) throw new Error("Failed to load users");
        const data = await res.json();
        setUsers(data || []);
      } catch (err) {
        console.error("Load users error:", err);
        setUsers([]);
      } finally {
        setLoadingUsers(false);
      }
    };
    load();
  }, []);

  // Save or update user to backend, then refresh users list
  const saveUser = async () => {
    if (!email || !skillHave || !skillWant) {
      alert("Please enter Email, Skill You Have and Skill You Want.");
      return;
    }

    const body = { name, email, skillHave, skillWant, personality };

    try {
      const res = await fetch(`${API}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Save failed");
      }

      // refresh users
      const ures = await fetch(`${API}/users`);
      const udata = await ures.json();
      setUsers(udata || []);

      alert("Profile saved/updated successfully!");
    } catch (err) {
      console.error("Save user error:", err);
      alert("Error saving profile: " + (err.message || ""));
    }
  };

  // Find matches for the email
  const findMatches = async () => {
    if (!email) {
      alert("Enter the email you used to save your profile.");
      return;
    }

    setLoadingMatches(true);
    setMatches([]);
    try {
      const res = await fetch(`${API}/match/${encodeURIComponent(email)}`);
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        const msg = j.error || "Could not find matches";
        alert(msg);
        setLoadingMatches(false);
        return;
      }
      const data = await res.json();
      setMatches(data.matches || []);
    } catch (err) {
      console.error("Find matches error:", err);
      alert("Error fetching matches");
    } finally {
      setLoadingMatches(false);
    }
  };

  const setPersonalityAt = (idx, v) => {
    const copy = [...personality];
    copy[idx] = Number(v);
    setPersonality(copy);
  };

  return (
    <div className="page">
      <div className="card">
        <h1>🔥 SkillSwap System</h1>
        <p className="muted">Swap your skill & find perfect personality match!</p>

        <input
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email (Unique)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="row">
          <select value={skillHave} onChange={(e) => setSkillHave(e.target.value)}>
            <option value="">Skill you have</option>
            {SKILLS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select value={skillWant} onChange={(e) => setSkillWant(e.target.value)}>
            <option value="">Skill you want</option>
            {SKILLS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <h3>Personality (1 = Low | 5 = High)</h3>
        <div className="quiz">
          {["Teaching", "Planning", "Teamwork", "Adaptability", "Creativity"].map((q, i) => (
            <div key={i}>
              <label>{i + 1}) {q}</label>
              <input
                type="range"
                min="1"
                max="5"
                value={personality[i]}
                onChange={(e) => setPersonalityAt(i, e.target.value)}
              />
            </div>
          ))}
        </div>

        <div className="buttons">
          <button onClick={saveUser}>Save / Update Profile</button>
          <button onClick={findMatches} className="secondary">
            {loadingMatches ? "Finding..." : "Find Matches"}
          </button>
        </div>
      </div>

      <div className="card small">
        <h3>Top Matches for You</h3>
        {loadingMatches && <p className="muted">Loading matches…</p>}
        {!loadingMatches && matches.length === 0 && (
          <p className="muted">No matches yet. Save profile and click Find Matches.</p>
        )}

        {matches.map((m, i) => (
          <div key={i} className="match">
            <div>
              <b>{m.user?.name || m.user?.email || "Unknown"}</b><br />
              <small>{m.user?.skillHave} ➜ Wants {m.user?.skillWant}</small>
            </div>
            <div className="score">{m.score}%</div>
          </div>
        ))}
      </div>

      <div className="card small">
        <h3>All Registered Users</h3>
        {loadingUsers ? (
          <p className="muted">Loading users…</p>
        ) : (
          users.map((u, i) => (
            <div key={i} className="userRow">
              • {u.name || u.email} — {u.skillHave} ➜ {u.skillWant}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
