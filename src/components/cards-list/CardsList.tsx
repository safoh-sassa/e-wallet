import React from "react";
import { FlatList, Dimensions } from "react-native";
import { Card as CardType } from "../../database/DatabaseService";
import { Container } from "../../styles/cards-list/CardsListStyles";
import { useCardsList } from "../../hooks/cards-list/useCardsList";
import { CardItem } from "./CardItem";
import { SearchHeader } from "./SearchHeader";
import { EmptyState } from "./EmptyState";

interface CardsListProps {
  onCardPress: (card: CardType) => void;
  onAddPress: () => void;
  refreshTrigger?: number;
}

export const CardsList: React.FC<CardsListProps> = ({
  onCardPress,
  onAddPress,
  refreshTrigger,
}) => {
  const {
    cards,
    filteredCards,
    searchQuery,
    setSearchQuery,
    loading,
  } = useCardsList(refreshTrigger);

  const { width: screenWidth } = Dimensions.get('window');
  const isTablet = screenWidth >= 768;

  const renderCard = ({ item }: { item: CardType }) => (
    <CardItem card={item} onPress={onCardPress} />
  );

  return (
    <Container>
      <SearchHeader 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddPress={onAddPress}
      />

      <EmptyState 
        loading={loading}
        hasCards={cards.length > 0}
        filteredCount={filteredCards.length}
      />

      {!loading && filteredCards.length > 0 && (
        <FlatList
          data={filteredCards}
          renderItem={renderCard}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          numColumns={isTablet ? 2 : 1}
          key={isTablet ? 'tablet' : 'mobile'}
          contentContainerStyle={isTablet ? { 
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 10
          } : {}}
          columnWrapperStyle={isTablet ? { 
            justifyContent: 'center',
            alignItems: 'center'
          } : undefined}
        />
      )}
    </Container>
  );
};
