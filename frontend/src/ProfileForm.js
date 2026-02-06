import React, { useState } from "react";

export default function ProfileForm({ next }) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter email");
      return;
    }
    next(email); // IMPORTANT ✔
  };

  return (
    <div className="profile-form">
      <h2>Create Your Profile</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <button type="submit">Next</button>
      </form>
    </div>
  );
}
