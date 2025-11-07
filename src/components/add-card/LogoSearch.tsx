import React, { useState } from 'react';
import { Alert } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { LogoSearchService } from '../../services/LogoSearchService';
import {
  LogoSuggestionsContainer,
  LogoSuggestionsGrid,
  LogoSuggestionItem,
  LogoSuggestionPreview,
  SelectedLogoContainer,
  SelectedLogoWrapper,
  SelectedLogoPreview,
  RemoveButton,
  InputSearchContainer,
  SearchInput,
  SearchButton,
} from '../../styles/add-card/AddCardFormStyles';

interface LogoSearchProps {
  cardName: string;
  logoUrl: string;
  onLogoSelected: (logoUrl: string) => void;
  onLogoRemoved: () => void;
  onCardNameChanged: (name: string) => void;
  theme: any;
}

export const LogoSearch: React.FC<LogoSearchProps> = ({
  cardName,
  logoUrl,
  onLogoSelected,
  onLogoRemoved,
  onCardNameChanged,
  theme,
}) => {
  const [logoSuggestions, setLogoSuggestions] = useState<string[]>([]);
  const [isSearchingLogo, setIsSearchingLogo] = useState(false);

  const searchForLogo = async () => {
    if (!cardName.trim()) {
      Alert.alert('Enter Card Name', 'Please enter a card name first to search for logos');
      return;
    }

    setIsSearchingLogo(true);
    try {
      const result = await LogoSearchService.searchForLogos(cardName);
      
      if (result.found) {
        setLogoSuggestions(result.logos);
        Alert.alert('Logos Found', result.message);
      } else {
        Alert.alert('No Logos Found', result.message);
      }
    } catch (error) {
      console.error('Error searching for logo:', error);
      Alert.alert('Search Error', 'Failed to search for logos. Please try again.');
    } finally {
      setIsSearchingLogo(false);
    }
  };

  const selectLogo = async (selectedLogoUrl: string) => {
    try {
      const base64data = await LogoSearchService.downloadLogoAsBase64(selectedLogoUrl);
      onLogoSelected(base64data);
      setLogoSuggestions([]);
      Alert.alert('Success', 'Logo added successfully!');
    } catch (error) {
      console.error('Error downloading logo:', error);
      Alert.alert('Error', 'Failed to download logo. Please try manual photo instead.');
    }
  };

  const handleLogoRemove = () => {
    onLogoRemoved();
    setLogoSuggestions([]);
  };

  return (
    <>
      <InputSearchContainer>
        <SearchInput>
          <TextInput
            label="Card Name"
            value={cardName}
            onChangeText={onCardNameChanged}
            mode="outlined"
            placeholder="Enter card name"
            textColor={theme.colors.inputText}
            placeholderTextColor={theme.colors.inputPlaceholder}
            outlineColor={theme.colors.inputBorder}
            activeOutlineColor={theme.colors.inputBorder}
            style={{ backgroundColor: theme.colors.inputBackground }}
          />
        </SearchInput>
        <SearchButton
          mode="contained-tonal"
          onPress={searchForLogo}
          disabled={!cardName.trim() || isSearchingLogo}
          loading={isSearchingLogo}
          icon="web"
          buttonColor={theme.colors.buttonBackground}
          labelStyle={{ color: theme.colors.buttonText }}
        >
          Search Logo
        </SearchButton>
      </InputSearchContainer>

      {logoSuggestions.length > 0 && (
        <LogoSuggestionsContainer>
          <Text variant="bodyMedium" style={{ marginBottom: 8, fontWeight: 'bold', color:'black' }}>
            Found Logos (tap to add):
          </Text>
          <LogoSuggestionsGrid>
            {logoSuggestions.map((suggestionUrl, index) => (
              <LogoSuggestionItem
                key={index}
                onPress={() => selectLogo(suggestionUrl)}
              >
                <LogoSuggestionPreview 
                  source={{ uri: suggestionUrl }}
                  onError={(error) => {
                    console.error('Logo preview error:', suggestionUrl, error);
                  }}
                />
              </LogoSuggestionItem>
            ))}
          </LogoSuggestionsGrid>
        </LogoSuggestionsContainer>
      )}

      {logoUrl && (
        <SelectedLogoContainer>
          <Text variant="bodyMedium" style={{ marginBottom: 15, fontWeight: 'bold', color:'black' }}>
            Selected Logo:
          </Text>
          <SelectedLogoWrapper>
            <SelectedLogoPreview 
              source={{ uri: logoUrl }}
              onError={(error) => {
                console.error('Selected logo error:', logoUrl, error);
              }}
            />
            <RemoveButton
              mode="contained"
              compact
              onPress={handleLogoRemove}
            >
              ×
            </RemoveButton>
          </SelectedLogoWrapper>
        </SelectedLogoContainer>
      )}
    </>
  );
};