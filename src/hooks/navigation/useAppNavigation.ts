import { useState, useEffect } from 'react';
import { BackHandler } from 'react-native';
import { router, Route, RouteParams } from '../../services/Router';
import { Card as CardType } from '../../database/DatabaseService';

export const useAppNavigation = () => {
  const [currentRoute, setCurrentRoute] = useState<Route>(router.getCurrentRoute());
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [settingsModalVisible, setSettingsModalVisible] = useState(false);
  const [aboutModalVisible, setAboutModalVisible] = useState(false);

  useEffect(() => {
    const unsubscribe = router.subscribe((route) => {
      setCurrentRoute(route);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const backAction = () => {
      const couldGoBack = router.goBack();
      return couldGoBack;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, []);

  const navigateTo = (path: string, params?: RouteParams) => {
    router.navigate(path, params);
  };

  const navigateBack = () => {
    router.goBack();
  };

  const navigateToHome = () => {
    router.reset('/');
  };

  const handleCardAdded = () => {
    setRefreshTrigger(prev => prev + 1);
    navigateToHome();
  };

  const handleDataChanged = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleCardPress = (card: CardType) => {
    navigateTo('/cardDetails', { card });
  };

    return {
    // State
    currentRoute,
    refreshTrigger,
    settingsModalVisible,
    setSettingsModalVisible,
    aboutModalVisible,
    setAboutModalVisible,
    
    // Navigation functions
    navigateTo,
    navigateBack,
    navigateToHome,
    
    // Event handlers
    handleCardAdded,
    handleDataChanged,
    handleCardPress,
  };
};