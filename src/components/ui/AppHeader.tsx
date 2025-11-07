import React, { useContext } from 'react';
import { Image, View } from 'react-native';
import { Appbar } from 'react-native-paper';
import { Route, RouteParams } from '../../services/Router';
import { ThemeContext } from '../../context/ThemeContext';

interface AppHeaderProps {
  currentRoute: Route;
  navigateBack: () => void;
  navigateTo: (path: string, params?: RouteParams) => void;
  setSettingsModalVisible: (visible: boolean) => void;
  setAboutModalVisible: (visible: boolean) => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  currentRoute,
  navigateBack,
  navigateTo: _navigateTo,
  setSettingsModalVisible,
  setAboutModalVisible,
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <Appbar.Header style={{ backgroundColor: theme.colors.headerBackground, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      {currentRoute.path === '/' && (
        <>
          <Image 
            source={require('../../../assets/icon.png')} 
            style={{ width: 48, height: 48, marginLeft: 12 }}
            resizeMode="contain"
          />
          <Appbar.Content 
            title="e-wallet" 
            titleStyle={{ 
              fontWeight: 'bold', 
              color: theme.colors.headerText, 
              fontSize: 28, 
              fontFamily: 'sans-serif',
              letterSpacing: 2,
              textAlign: 'center'
            }}
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
          />
          <View style={{ flexDirection: 'row' }}>
            <Appbar.Action 
              icon="cog" 
              iconColor={theme.colors.headerText}
              onPress={() => setSettingsModalVisible(true)}
            />
            <Appbar.Action 
              icon="information" 
              iconColor={theme.colors.headerText}
              onPress={() => setAboutModalVisible(true)}
            />
          </View>
        </>
      )}
      
      {currentRoute.path === '/addNewCard' && (
        <>
          <Appbar.BackAction onPress={navigateBack} iconColor={theme.colors.headerText} size={32} />
          <Appbar.Content 
            title="ADD CARD" 
            titleStyle={{ fontWeight: 'bold', color: theme.colors.headerText, fontFamily: 'sans-serif',letterSpacing: 2 }}
          />
        </>
      )}
      
      {currentRoute.path === '/cardDetails' && currentRoute.params?.card && (
        <>
          <Appbar.BackAction onPress={navigateBack} iconColor={theme.colors.headerText} size={32} />
          <Appbar.Content 
            title={currentRoute.params.card.name.toUpperCase()} 
            titleStyle={{ fontWeight: 'bold', color: theme.colors.headerText,letterSpacing: 2  }}
          />
        </>
      )}

      {currentRoute.path === '/about' && (
        <>
          <Appbar.BackAction onPress={navigateBack} iconColor={theme.colors.headerText} size={32} />
          <Appbar.Content 
            title="About" 
            titleStyle={{ fontWeight: 'bold', color: theme.colors.headerText }}
          />
        </>
      )}
    </Appbar.Header>
  );
};