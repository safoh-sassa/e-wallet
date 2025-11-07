import styled from "@emotion/native";
import { View } from "react-native";
import { Button, Card, Text as PaperText } from "react-native-paper";

export const modalContentStyle = {
  flex: 1,
  backgroundColor: "transparent" as const,
};

export const CenteredContainer = styled(View)({
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  padding: 20,
  backgroundColor: "transparent",
});

export const AboutCard = styled(Card)({
  width: "80%",
  maxWidth: 400,
  padding: 20,
  borderWidth: 2,
});

export const AboutTitleText = styled(PaperText)({
  marginBottom: 16,
  textAlign: "center",
});

export const AboutBodyText = styled(PaperText)({
  marginBottom: 20,
  textAlign: "center",
});

export const CenteredButton = styled(Button)({
  alignSelf: "center",
});
