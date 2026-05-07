import type { Topic } from "../types";

type Props = {
  topics: Topic[];
  activeTopic: string | null;
  onSelect: (id: string | null) => void;
};

export default function Topics({
  topics,
  activeTopic,
  onSelect
}: Props) {
  return (
    <aside
      style={{
        width: "280px",
        borderRight: "1px solid #ddd",
        padding: "1rem"
      }}
    >
      <h2>Topics</h2>

      <button onClick={() => onSelect(null)}>
        All
      </button>

      {topics.map(topic => {
        const isActive = activeTopic === topic.id;

        return (
          <button
            key={topic.id}
            onClick={() => onSelect(topic.id)}
            style={{
              display: "block",
              width: "100%",
              marginTop: "0.5rem",
              fontWeight: isActive ? "bold" : "normal"
            }}
          >
            {topic.name}
          </button>
        );
      })}
    </aside>
  );
}