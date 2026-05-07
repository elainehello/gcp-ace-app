export type Topic = {
  id: string;
  name: string;

  domain: string;

  subdomain?: string;
  examSection?: string;
};

export type ReviewStats = {
  correct: number;
  incorrect: number;

  lastSeen?: number;
};

export type Card = {
  id: string;

  question: string;
  answer: string;

  topics: string[];
  tags: string[];

  difficulty: number;

  relatedCards?: string[];

  review?: ReviewStats;
};

export type CardsData = {
  topics: Topic[];
  cards: Card[];
};