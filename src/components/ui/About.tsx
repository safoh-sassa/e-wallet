import React from "react";
import { Card, Modal, Portal } from "react-native-paper";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import {
  modalContentStyle,
  CenteredContainer,
  AboutCard,
  AboutTitleText,
  AboutBodyText,
  CenteredButton,
} from "../../styles/ui/AboutStyles";

interface AboutProps {
  visible: boolean;
  onClose: () => void;
}

export const About: React.FC<AboutProps> = ({ visible, onClose }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <Portal>
      <Modal visible={visible} onDismiss={onClose} contentContainerStyle={modalContentStyle}>
        <CenteredContainer>
          <AboutCard
            style={{
              backgroundColor: theme.colors.cardBackground,
              borderColor: theme.colors.cardBorder,
            }}
          >
            <Card.Content>
              <AboutTitleText variant="headlineSmall" style={{ color: theme.colors.text }}>
                About
              </AboutTitleText>
              <AboutBodyText variant="bodyMedium" style={{ color: theme.colors.text }}>
                e-wallet app version 1.0 was created by Safoh Sassa on Nov 2025 to manage loyalty cards and ID cards using React
                Native Expo with TypeScript, Sqlite, Drizzle, MUI, Emotion.
              </AboutBodyText>
              <CenteredButton
                mode="contained"
                onPress={onClose}
                buttonColor={theme.colors.buttonBackground}
                labelStyle={{ color: theme.colors.buttonText }}
              >
                Close
              </CenteredButton>
            </Card.Content>
          </AboutCard>
        </CenteredContainer>
      </Modal>
    </Portal>
  );
};
