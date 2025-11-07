import React from "react";
import { Text } from "react-native-paper";
import { EmptyContainer } from "../../styles/cards-list/CardsListStyles";

interface EmptyStateProps {
  loading?: boolean;
  hasCards: boolean;
  filteredCount: number;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  loading = false,
  hasCards,
  filteredCount,
}) => {
  if (loading) {
    return (
      <EmptyContainer>
        <Text variant="headlineMedium">Loading cards...</Text>
      </EmptyContainer>
    );
  }

  if (filteredCount === 0) {
    return (
      <EmptyContainer>
        <Text variant="headlineMedium" style={{ color: '#000000' }}>No cards found</Text>
        <Text variant="bodyMedium" style={{ color: '#000000' }}>
          {!hasCards
            ? "Add your first card to get started!"
            : "No cards match your search criteria."}
        </Text>
      </EmptyContainer>
    );
  }

  return null;
};