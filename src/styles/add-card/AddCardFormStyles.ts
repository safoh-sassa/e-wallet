import { View, ScrollView, TouchableOpacity } from 'react-native';
import { Button } from 'react-native-paper';
import styled from '@emotion/native';
import { lightTheme } from '../../theme/theme';

export const Container = styled(ScrollView)<{ theme: any }>`
  flex: 1;
  padding: ${props => props.theme.spacing.md}px;
  background-color: ${props => props.theme.colors.background};
`;

export const FormCard = styled(View)`
  margin-bottom: 16px;
  padding: 16px;
  background-color: ${lightTheme.colors.background};
`;

export const PhotoPreviewContainer = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`;

export const PhotoPreview = styled.Image`
  width: 100px;
  height: 100px;
  border-radius: 8px;
`;

export const ButtonContainer = styled(View)`
  flex-direction: row;
  gap: 8px;
  margin-bottom: 20px;
  justify-content: center;
  align-items: center;
`;

export const StyledButton = styled(Button)`
  flex: 1;
  max-width: 200px;
  min-width: 120px;
`;

export const LogoSuggestionsContainer = styled(View)`
  margin-bottom: 16px;
`;

export const LogoSuggestionsGrid = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  gap: 8px;
`;

export const LogoSuggestionItem = styled(TouchableOpacity)`
  border-width: 1px;
  border-color: #ddd;
  border-radius: 8px;
  padding: 4px;
  background-color: #fff;
`;

export const LogoSuggestionPreview = styled.Image`
  width: 60px;
  height: 60px;
`;

export const SelectedLogoContainer = styled(View)`
  margin-bottom: 16px;
`;

export const SelectedLogoWrapper = styled(View)`
  position: relative;
  align-self: flex-start;
`;

export const SelectedLogoPreview = styled.Image`
  width: 100px;
  height: 100px;
`;

export const RemoveButton = styled(Button)`
  position: absolute;
  top: -8px;
  right: -8px;
  min-width: 30px;
  width: 30px;
  height: 30px;
  background-color: #f44336;
`;

export const PhotoContainer = styled(View)`
  position: relative;
`;

export const SaveButton = styled(Button)`
  margin-top: 16px;
  align-self: center;
  min-width: 150px;
  max-width: 200px;
`;

export const SaveButtonContainer = styled(View)`
  align-items: center;
  margin-top: 16px;
`;

export const InputSearchContainer = styled(View)`
  flex-direction: row;
  gap: 8px;
  margin-bottom: 22px;
  align-items: center;
`;

export const SearchInput = styled(View)`
  flex: 1;
`;

export const SearchButton = styled(Button)`
  margin-top: 8px;
`;