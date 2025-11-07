import { useState, useEffect } from "react";
import { databaseService, Card as CardType } from "../../database/DatabaseService";

export const useCardsList = (refreshTrigger?: number) => {
  const [cards, setCards] = useState<CardType[]>([]);
  const [filteredCards, setFilteredCards] = useState<CardType[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const loadCards = async () => {
    try {
      setLoading(true);
      const allCards = await databaseService.getAllCards();
      setCards(allCards);
      setFilteredCards(allCards);
    } catch (error) {
      console.error("Error loading cards:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCards();
  }, [refreshTrigger]);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredCards(cards);
    } else {
      const filtered = cards.filter((card) =>
        card.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredCards(filtered);
    }
  }, [searchQuery, cards]);

  return {
    cards,
    filteredCards,
    searchQuery,
    setSearchQuery,
    loading,
    loadCards,
  };
};