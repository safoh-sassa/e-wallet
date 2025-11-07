import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import { useFonts, Poppins_600SemiBold } from '@expo-google-fonts/poppins';

import { AppHeader } from './src/components/ui/AppHeader';
import { Settings } from './src/components/ui/Settings';
import { About } from './src/components/ui/About';
import { useAppNavigation } from './src/hooks/navigation/useAppNavigation';
import { useAppContent } from './src/hooks/navigation/useAppContent';
import { Container, Content, theme } from './src/styles/common/AppStyles';
import { ThemeProvider } from './src/context/ThemeContext';

export default function App() {
  const [fontsLoaded] = useFonts({
    Poppins_600SemiBold,
  });

  const {
    currentRoute,
    refreshTrigger,
    settingsModalVisible,
    setSettingsModalVisible,
    aboutModalVisible,
    setAboutModalVisible,
    navigateTo,
    navigateBack,
    handleCardAdded,
    handleDataChanged,
    handleCardPress,
  } = useAppNavigation();

  const { renderContent } = useAppContent({
    currentRoute,
    refreshTrigger,
    handleCardAdded,
    handleCardPress,
    navigateBack,
    navigateTo,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <PaperProvider theme={theme}>
          <Container>
            <AppHeader 
              currentRoute={currentRoute}
              navigateBack={navigateBack}
              navigateTo={navigateTo}
              setSettingsModalVisible={setSettingsModalVisible}
              setAboutModalVisible={setAboutModalVisible}
            />
            
            {!settingsModalVisible && !aboutModalVisible && (
              <Content>
                {renderContent()}
              </Content>
            )}
            
            <Settings 
              visible={settingsModalVisible} 
              onClose={() => setSettingsModalVisible(false)}
              onDataChanged={handleDataChanged}
            />

            <About 
              visible={aboutModalVisible}
              onClose={() => setAboutModalVisible(false)}
            />
          </Container>
        </PaperProvider>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
