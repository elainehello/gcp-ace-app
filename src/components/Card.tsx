import { useState } from "react";

import type { Card as CardType } from "../types";

type Props = {
  card: CardType;
};

export default function Card({ card }: Props) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "1rem",
        marginBottom: "1rem",
        cursor: "pointer"
      }}
      onClick={() => setShowAnswer(prev => !prev)}
    >
      <div>
        <strong>Q:</strong> {card.question}
      </div>

      {showAnswer && (
        <div style={{ marginTop: "1rem" }}>
          <strong>A:</strong> {card.answer}
        </div>
      )}
    </div>
  );
}