export type Topic = {
    id: string;
    name: string;
};

export type Card = {
    id: string;
    question: string;
    answer: string;
    topics: string[];
    tags: string[];
    difficulty: number;
};

export type Data = {
    topics: Topic[];
    cards: Card[];
};