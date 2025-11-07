import React, { useState, useContext } from "react";
import { Alert } from "react-native";
import { Card, Modal, Portal } from "react-native-paper";
import { exportService } from "../../services/ExportService";
import { importService } from "../../services/ImportService";
import { ThemeContext } from "../../context/ThemeContext";
import {
  modalContentStyle,
  ModalContainer,
  SettingsCard as StyledSettingsCard,
  SectionContainer,
  ButtonContainer,
  StyledButton,
  CloseButton,
  SettingsTitleText,
  SettingsSectionTitle,
  SettingsBodyText,
} from "../../styles/ui/SettingsStyles";

interface SettingsProps {
  visible: boolean;
  onClose: () => void;
  onDataChanged?: () => void; // Add callback for when data changes
}

export const Settings: React.FC<SettingsProps> = ({
  visible,
  onClose,
  onDataChanged,
}) => {
  const [isImporting, setIsImporting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const { theme } = useContext(ThemeContext);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await exportService.exportAllData();
      Alert.alert(
        "Export Successful",
        "All your cards have been exported to a single backup file.",
        [{ text: "OK" }]
      );
    } catch (error) {
      console.error("Export error:", error);
      Alert.alert(
        "Export Error",
        `Failed to export: ${error instanceof Error ? error.message : "Unknown error"}`,
        [{ text: "OK" }]
      );
    } finally {
      setIsExporting(false);
    }
  };

  const handleImport = async () => {
    setIsImporting(true);
    try {
      // Show confirmation dialog first
      Alert.alert(
        "Import Backup",
        "This will add cards from a backup file to your existing cards. Are you sure you want to continue ?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Import",
            onPress: async () => {
              try {
                const result = await importService.importFromFile();

                if (result.success) {
                  Alert.alert("Import Successful", result.message, [
                    {
                      text: "OK",
                      onPress: () => {
                        // Refresh the data in the app
                        onDataChanged?.();
                      },
                    },
                  ]);
                } else {
                  Alert.alert("Import Error", result.message, [{ text: "OK" }]);
                }
              } catch (error) {
                Alert.alert(
                  "Import Error",
                  `Failed to import: ${error instanceof Error ? error.message : "Unknown error"}`,
                  [{ text: "OK" }]
                );
              }
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert("Import Error", `Failed to import: ${error}`);
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onClose}
        contentContainerStyle={modalContentStyle}
      >
        <ModalContainer>
          <StyledSettingsCard
            style={{
              backgroundColor: theme.colors.cardBackground,
              borderWidth: 2,
              borderColor: theme.colors.cardBorder,
            }}
          >
            <Card.Content>
              <SettingsTitleText variant="headlineSmall">
                Settings
              </SettingsTitleText>

              <SectionContainer>
                <SettingsSectionTitle variant="titleMedium">
                  Backup & Restore
                </SettingsSectionTitle>
                <SettingsBodyText
                  variant="bodyMedium"
                  style={{ color: theme.colors.text }}
                >
                  Export all your cards and photos to a backup file, or import
                  cards from a previous backup to be added to your existing
                  data.
                </SettingsBodyText>

                <ButtonContainer>
                  <StyledButton
                    mode="contained"
                    onPress={handleExport}
                    loading={isExporting}
                    disabled={isExporting || isImporting}
                    icon="export"
                    buttonColor={theme.colors.buttonBackground}
                    textColor={theme.colors.buttonText}
                  >
                    Export
                  </StyledButton>

                  <StyledButton
                    mode="contained"
                    onPress={handleImport}
                    loading={isImporting}
                    disabled={isExporting || isImporting}
                    icon="import"
                    buttonColor={theme.colors.buttonBackground}
                    textColor={theme.colors.buttonText}
                  >
                    Import
                  </StyledButton>
                </ButtonContainer>
              </SectionContainer>

              <CloseButton
                mode="contained"
                onPress={onClose}
                buttonColor={theme.colors.buttonBackground}
                labelStyle={{ color: theme.colors.buttonText }}
              >
                Close
              </CloseButton>
            </Card.Content>
          </StyledSettingsCard>
        </ModalContainer>
      </Modal>
    </Portal>
  );
};
