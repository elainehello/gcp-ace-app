import type { Card as CardType } from "../types";

import Card from "./Card";

type Props = {
  cards: CardType[];
  activeTopic: string | null;
};

export default function CardList({
  cards,
  activeTopic
}: Props) {
  const filteredCards = activeTopic
    ? cards.filter(card =>
        card.topics.includes(activeTopic)
      )
    : cards;

  return (
    <main
      style={{
        flex: 1,
        padding: "1rem",
        overflowY: "auto"
      }}
    >
      <h2>Cards</h2>

      {filteredCards.map(card => (
        <Card
          key={card.id}
          card={card}
        />
      ))}
    </main>
  );
}