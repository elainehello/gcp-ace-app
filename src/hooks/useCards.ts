import { useQuery } from "@tanstack/react-query";

import type { CardsData } from "../types";

export function useCards() {
  return useQuery<CardsData>({
    queryKey: ["cards"],

    queryFn: async () => {
      console.log("Fetching cards...");
      const response = await fetch("/data/cards.json");

      if (!response.ok) {
        throw new Error("Failed to load cards");
      }

      const data = await response.json();
      console.log("Fetched data:", data);
      return data;
    }
  });
}