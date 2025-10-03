import React, { useState } from "react";

// Emotion data
const emotions = [
  { id: 1, name: "Happy", emoji: "😊" },
  { id: 2, name: "Sad", emoji: "😢" },
  { id: 3, name: "Angry", emoji: "😠" },
  { id: 4, name: "Surprised", emoji: "😮" },
  { id: 5, name: "Calm", emoji: "😌" },
];

// 🔹 Component: Emoji Button
function EmotionButton({ emotion, isSelected, onClick }) {
  return (
    <button
      onClick={() => onClick(emotion)}
      style={{
        fontSize: "60px",
        padding: "15px",
        borderRadius: "15px",
        background: "#fff",
        cursor: "pointer",
        border: isSelected ? "3px solid black" : "2px solid #ccc",
      }}
    >
      {emotion.emoji}
    </button>
  );
}

// 🔹 Component: Display selected emotion
function EmotionDisplay({ emotion }) {
  if (!emotion) return null;
  return (
    <div style={{ marginTop: "30px" }}>
      <p style={{ fontSize: "22px", fontWeight: "bold", color: "#333" }}>
        This is {emotion.name}
      </p>
      <div style={{ fontSize: "100px", marginTop: "15px" }}>
        {emotion.emoji}
      </div>
    </div>
  );
}

// 🔹 Parent Component
export default function EmotionFaces() {
  const [selectedEmotion, setSelectedEmotion] = useState(null);

  const handleClick = (emotion) => {
    setSelectedEmotion(emotion);
    const utter = new SpeechSynthesisUtterance(emotion.name);
    window.speechSynthesis.speak(utter);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Emotion Faces</h1>

      {/* Emoji Buttons */}
      <div style={styles.emojiRow}>
        {emotions.map((emotion) => (
          <EmotionButton
            key={emotion.id}
            emotion={emotion}
            isSelected={selectedEmotion?.id === emotion.id}
            onClick={handleClick}
          />
        ))}
      </div>

      {/* Selected Emotion Display */}
      <EmotionDisplay emotion={selectedEmotion} />
    </div>
  );
}

// 🔹 Styles
const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#f0f8ff",
    minHeight: "100vh",
  },
  title: {
    fontSize: "28px",
    marginBottom: "20px",
    color: "#2e86c1",
  },
  emojiRow: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
};
