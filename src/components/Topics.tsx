import type { Topic } from "../types";

type Props = {
    topics: Topic[];
    onSelect: (id: string) => void;
};

export default function Topics({ topics, onSelect}: Props) {
    return (
        <div style={{width: "200px"}}>
            {topics.map(t => (
                <button key={t.id} onClick={() => onSelect(t.id)}>
                    {t.name}
                </button>
            ))}
        </div>
    );
}
