import React, { useState } from "react";

export default function PersonalityQuiz({ email, updateUserPersonality }) {
  const [answers, setAnswers] = useState([1, 1, 1, 1, 1]);

  const questions = [
    "You enjoy learning new skills?",
    "You like teamwork?",
    "You are creative?",
    "You complete tasks on time?",
    "You like helping others?"
  ];

  const submitQuiz = () => {
    const updatedUser = {
      email,
      personality: answers
    };
    updateUserPersonality(updatedUser);
  };

  return (
    <div className="container">
      <h2>Personality Quiz</h2>
      {questions.map((q, i) => (
        <div key={i}>
          <p>{q}</p>
          <input
            type="number"
            min="1"
            max="5"
            value={answers[i]}
            onChange={(e) => {
              const newAns = [...answers];
              newAns[i] = Number(e.target.value);
              setAnswers(newAns);
            }}
          />
        </div>
      ))}
      <button onClick={submitQuiz}>Finish</button>
    </div>
  );
}
