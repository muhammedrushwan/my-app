"use client";

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  function handleReset() {
    setLikes(0);
    setDislikes(0);
  }

  return (
    <>
      <button onClick={() => setLikes(likes + 1)}>
        👍 {likes}
      </button>

      <button onClick={() => setDislikes(dislikes + 1)}>
        👎 {dislikes}
      </button>

      <button onClick={handleReset}>
        🤚 Reset
      </button>
    </>
  );
}