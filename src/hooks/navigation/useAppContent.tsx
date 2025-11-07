import { AddCardForm } from '../../components/add-card/AddCardForm';
import { CardsList } from '../../components/cards-list/CardsList';
import { CardDetails } from '../../components/card-detail/CardDetails';
import { Route, RouteParams } from '../../services/Router';
import { Card as CardType } from '../../database/DatabaseService';

interface UseAppContentProps {
  currentRoute: Route;
  refreshTrigger: number;
  handleCardAdded: () => void;
  handleCardPress: (card: CardType) => void;
  navigateBack: () => void;
  navigateTo: (path: string, params?: RouteParams) => void;
}

export const useAppContent = ({
  currentRoute,
  refreshTrigger,
  handleCardAdded,
  handleCardPress,
  navigateBack,
  navigateTo,
}: UseAppContentProps) => {
  const renderContent = () => {
    switch (currentRoute.path) {
      case '/addNewCard':
        return <AddCardForm onCardAdded={handleCardAdded} />;
      case '/cardDetails':
        return currentRoute.params?.card ? (
          <CardDetails card={currentRoute.params.card} onBack={navigateBack} />
        ) : null;
      default:
        return (
          <CardsList 
            onCardPress={handleCardPress} 
            onAddPress={() => navigateTo('/addNewCard')}
            refreshTrigger={refreshTrigger}
          />
        );
    }
  };

  return {
    renderContent,
  };
};