const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let users = [
  {
    name: "Aarav Sharma",
    email: "aarav@example.com",
    skillHave: "Web Development",
    skillWant: "AI & ML",
    personality: [4, 3, 5, 4, 4]
  },
  {
    name: "Sarah Williams",
    email: "sarah@example.com",
    skillHave: "Graphic Designing",
    skillWant: "Web Development",
    personality: [3, 4, 4, 3, 5]
  },
  {
    name: "Rohit Mehta",
    email: "rohit@example.com",
    skillHave: "Video Editing",
    skillWant: "Photography",
    personality: [5, 3, 4, 4, 5]
  },
  {
    name: "Emily Brown",
    email: "emily@example.com",
    skillHave: "AI & ML",
    skillWant: "Data Analysis",
    personality: [4, 5, 3, 4, 3]
  },
  {
    name: "Devanshi Patel",
    email: "devanshi@example.com",
    skillHave: "Photography",
    skillWant: "Graphic Designing",
    personality: [3, 4, 3, 5, 4]
  },
  {
    name: "Alex Johnson",
    email: "alex@example.com",
    skillHave: "Data Analysis",
    skillWant: "Video Editing",
    personality: [5, 4, 4, 3, 3]
  }
];

// ➤ API: Get all users
app.get('/users', (req, res) => {
  res.json(users);
});

// ➤ API: Add new user
app.post('/users', (req, res) => {
  users.push(req.body);
  res.json({ message: "User added successfully" });
});

// ➤ API: Save / Update Profile Personality
app.post("/save-profile", (req, res) => {
  const { email, personality } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.personality = personality;
  console.log("Updated Profile:", user);

  res.json({ message: "Profile updated successfully", user });
});

// ➤ API: Find Matches (based on skill swap)
app.get('/match/:email', (req, res) => {
  const email = req.params.email;
  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(404).json({ matches: [] });
  }

  const matches = users
    .filter(u =>
      u.email !== email &&
      u.skillHave === user.skillWant &&
      u.skillWant === user.skillHave
    )
    .map(u => ({
      user: u,
      score: 90
    }));

  res.json({ matches });
});

app.listen(5000, () => console.log("🔥 Backend running on port 5000"));
