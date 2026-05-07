import { useState } from "react";
import { useCards } from "./hooks/useCards";
import Topics from "./components/Topics";
import CardList from "./components/CardList";

export default function App() {
  const { data, isLoading, error } = useCards();
  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data) return <div>No data</div>;

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Topics
        topics={data.topics}
        activeTopic={activeTopic}
        onSelect={setActiveTopic}
      />
      <CardList
        cards={data.cards}
        activeTopic={activeTopic}
      />
    </div>
  );
}