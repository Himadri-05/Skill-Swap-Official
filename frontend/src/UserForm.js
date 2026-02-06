import React, { useState, useEffect } from "react";
import axios from "axios";
import ChatBox from "./ChatBox";

export default function UserForm() {
  const skills = [
    "Web Development", "Graphic Designing", "Data Analysis",
    "Video Editing", "Photography", "AI & ML", "Mobile Development",
    "UI/UX Design", "Cyber Security", "Cloud Computing", "Content Writing",
  ];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [skillHave, setSkillHave] = useState(skills[0]);
  const [skillWant, setSkillWant] = useState(skills[1]);
  const [matches, setMatches] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [personality, setPersonality] = useState([5, 5, 5, 5, 5]);

  const saveUser = async () => {
    if (!name || !email) return alert("Enter Name & Email");
    await axios.post("http://localhost:5000/users", {
      name, email, skillHave, skillWant, personality
    });
    loadUsers();
    alert("Profile Saved!");
  };

  const loadUsers = async () => {
    const res = await axios.get("http://localhost:5000/users");
    setAllUsers(res.data);
  };

  const findMatches = async () => {
    if (!email) return alert("Enter Email First!");
    const res = await axios.get(`http://localhost:5000/match/${email}`);
    setMatches(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const updateSlider = (index, value) => {
    const updated = [...personality];
    updated[index] = Number(value);
    setPersonality(updated);
  };

  return (
    <div style={styles.main}>
      <h1 style={styles.title}>🔥 SkillSwap System</h1>
      <p style={styles.subtitle}>Swap your skills & get the perfect match!</p>

      {/* Left: Form Section */}
      <div style={styles.container}>
        <div style={styles.form}>
          <input style={styles.input} placeholder="Your Name"
            value={name} onChange={(e) => setName(e.target.value)} />

          <input style={styles.input} placeholder="Your Email"
            value={email} onChange={(e) => setEmail(e.target.value)} />

          <div style={styles.row}>
            <select style={styles.select}
              value={skillHave} onChange={(e) => setSkillHave(e.target.value)}>
              {skills.map(s => <option key={s}>{s}</option>)}
            </select>

            <select style={styles.select}
              value={skillWant} onChange={(e) => setSkillWant(e.target.value)}>
              {skills.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <h3>✨ Personality Quiz</h3>
          {personality.map((val, i) => (
            <div key={i}>
              <label style={styles.label}>Trait {i + 1}: {val}</label>
              <input type="range" min="1" max="10" value={val}
                onChange={(e) => updateSlider(i, e.target.value)}
                style={styles.slider} />
            </div>
          ))}

          <button style={styles.btn} onClick={saveUser}>💾 Save Profile</button>
          <button style={styles.btn2} onClick={findMatches}>🔍 Find Matches</button>
        </div>

        {/* Right: Matches List */}
        <div style={styles.sidebar}>
          <h3>Top Matches</h3>
          <div style={styles.scrollBox}>
            {matches.length === 0 && <p>No matches yet</p>}
            {matches.map(m => (
              <div key={m.email} style={styles.card}>
                <strong>{m.name}</strong>
                <p>{m.skillHave} → {m.skillWant}</p>
                <span style={styles.score}>{m.score}% Match</span>
                <button style={styles.chatBtn}
                  onClick={() => setSelectedUser(m.email)}>
                  💬 Chat Now
                </button>
              </div>
            ))}
          </div>

          <h3>All Users</h3>
          <div style={styles.scrollBox}>
            {allUsers.map(u => (
              <div key={u.email} style={styles.cardSmall}>
                {u.name} — {u.skillHave}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Window */}
      {selectedUser && (
        <>
          <ChatBox currentUser={email} selectedUser={selectedUser} />
          <button style={styles.closeBtn} onClick={() => setSelectedUser(null)}>
            ❌ Close Chat
          </button>
        </>
      )}
    </div>
  );
}

const styles = {
  main: { textAlign: "center", padding: 20 },
  title: { fontSize: 35, fontWeight: "bold" },
  subtitle: { opacity: 0.7, marginBottom: 20 },
  container: { display: "flex", justifyContent: "center", gap: 30 },
  form: { width: "45%", textAlign: "left" },
  input: { width: "100%", padding: 12, margin: "10px 0", borderRadius: 6 },
  row: { display: "flex", gap: 10 },
  select: { width: "50%", padding: 12, borderRadius: 6 },
  label: { fontSize: 14 },
  slider: { width: "100%" },
  btn: { width: "100%", padding: 12, marginTop: 10, background: "#333", color: "#fff", borderRadius: 6 },
  btn2: { width: "100%", padding: 12, marginTop: 10, background: "#007bff", color: "#fff", borderRadius: 6 },
  sidebar: { width: "35%", textAlign: "left" },
  scrollBox: { maxHeight: 250, overflowY: "auto", border: "1px solid #ddd", padding: 10, borderRadius: 6 },
  card: { background: "#f4f4f4", padding: 12, borderRadius: 8, margin: "10px 0" },
  cardSmall: { padding: 8, borderBottom: "1px solid #ccc" },
  score: { display: "block", marginTop: 5, fontWeight: "bold" },
  chatBtn: { width: "100%", background: "green", color: "#fff", padding: 8, borderRadius: 6, marginTop: 6 },
  closeBtn: { padding: 10, marginTop: 20, background: "red", color: "#fff", borderRadius: 6 }
};
