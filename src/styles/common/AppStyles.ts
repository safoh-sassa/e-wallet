import { View } from 'react-native';
import styled from '@emotion/native';
import { DefaultTheme } from 'react-native-paper';
import { lightTheme } from '../../theme/theme';

export const Container = styled(View)`
  flex: 1;
  background-color: ${lightTheme.colors.background};
`;

export const Content = styled(View)`
  flex: 1;
  background-color: ${lightTheme.colors.background};
`;

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#1E3A8A',
    accent: '#03DAC6',
    surface: '#1E3A8A',
    onSurface: '#FFFFFF',
  },
};