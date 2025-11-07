import styled from '@emotion/native';
import { Dimensions, ScrollView, TouchableOpacity, View } from 'react-native';
import { Card, IconButton } from 'react-native-paper';
import { lightTheme } from '../../theme/theme';

// Local width and height helpers to keep styling self-contained
const { width } = Dimensions.get('window');

const getPhotoHeight = () => {
  const baseWidth = width - 32;
  if (width > 768) return baseWidth * 0.6;
  return baseWidth * 0.7;
};

export const Container = styled(ScrollView)`
  flex: 1;
  padding: 16px;
  background-color: ${lightTheme.colors.background};
`;

export const HeaderCard = styled(Card)`
  margin-bottom: 16px;
  margin-top: 3px;
  padding: 8px 16px;
  background-color: #e0e0e0;
  max-width: 300px;
  align-self: flex-start;
`;

export const DeleteButton = styled(IconButton)`
  align-self: flex-end;
`;

export const PhotoContainer = styled(View)`
  margin-bottom: 16px;
`;

export const PhotoPlaceholder = styled(View)`
  width: ${width - 32}px;
  height: ${getPhotoHeight()}px;
  border-radius: 8px;
  background-color: #f0f0f0;
  justify-content: center;
  align-items: center;
  border: 2px dashed #ccc;
`;

export const EmptyContainer = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 32px;
`;

export const FullScreenContainer = styled(View)`
  flex: 1;
  background-color: black;
  justify-content: center;
  align-items: center;
`;

export const TouchablePhotoCard = styled(TouchableOpacity)`
  margin-bottom: 12px;
`;
