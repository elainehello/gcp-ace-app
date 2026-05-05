import { useQuery } from "@tanstack/react-query";
import type { Data } from "../types";


export function useCards() {
    return useQuery<Data>({
        queryKey: ["cards"],
        queryFn: async () => {
            const res = await fetch("/src/data/cards.json");
            if (!res.ok) throw new Error("Failed to load data");
            return res.json();
        }
    });
}