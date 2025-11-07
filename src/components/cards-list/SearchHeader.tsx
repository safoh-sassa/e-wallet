import React, { useContext } from 'react';
import { Searchbar, IconButton } from "react-native-paper";
import { SearchContainer } from "../../styles/cards-list/CardsListStyles";
import { ThemeContext } from '../../context/ThemeContext';

interface SearchHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onAddPress: () => void;
}

export const SearchHeader: React.FC<SearchHeaderProps> = ({
  searchQuery,
  onSearchChange,
  onAddPress,
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <SearchContainer>
      <Searchbar
        placeholder="Search cards..."
        onChangeText={onSearchChange}
        value={searchQuery}
        style={{ flex: 1, backgroundColor: theme.colors.inputBackground, borderWidth: 1, borderColor: 'black' }}
        inputStyle={{ color: theme.colors.inputText }}
        placeholderTextColor={theme.colors.inputPlaceholder}
      />
      <IconButton
        icon="plus"
        iconColor={theme.colors.buttonText}
        containerColor={theme.colors.buttonBackground}
        onPress={onAddPress}
        size={28}
      />
    </SearchContainer>
  );
};