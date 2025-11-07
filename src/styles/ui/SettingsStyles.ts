import styled from "@emotion/native";
import { View } from "react-native";
import { Button, Card, Text as PaperText } from "react-native-paper";

export const modalContentStyle = {
  flex: 1,
};

export const ModalContainer = styled(View)({
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  padding: 20,
});

export const SettingsCard = styled(Card)({
  width: "90%",
  maxWidth: 400,
  padding: 20,
  borderWidth: 2,
});

export const SectionContainer = styled(View)({
  marginBottom: 24,
});

export const ButtonContainer = styled(View)({
  flexDirection: "row",
  gap: 12,
  marginTop: 12,
});

export const StyledButton = styled(Button)({
  flex: 1,
});

export const CloseButton = styled(Button)({
  alignSelf: "center",
  marginTop: 16,
});

export const SettingsTitleText = styled(PaperText)({
  marginBottom: 16,
  textAlign: "center",
  color: "#000000",
});

export const SettingsSectionTitle = styled(PaperText)({
  marginBottom: 8,
  color: "#000000",
  fontWeight: "bold",
});

export const SettingsBodyText = styled(PaperText)({
  marginBottom: 12,
});
