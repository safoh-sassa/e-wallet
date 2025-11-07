import styled from "@emotion/native";
import { View, Image } from "react-native";
import { Card, Text as PaperText } from "react-native-paper";
import { lightTheme } from "../../theme/theme";

export const Container = styled(View)`
  flex: 1;
  padding: 16px;
  background-color: ${lightTheme.colors.background};
`;

export const SearchContainer = styled(View)`
  margin-bottom: 16px;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const CardItem = styled(Card)({
  marginBottom: 16,
  backgroundColor: lightTheme.colors.cardBackground,
  borderWidth: 3,
  height: 140,
  alignSelf: "center",
  marginHorizontal: 40,
  overflow: "hidden",
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
  elevation: 5,
});

export const CardContent = styled(Card.Content)`
  padding: 16px;
  justify-content: center;
  align-items: center;
`;

export const EmptyContainer = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;
  padding: 32px;
`;

// Background image for card when no logo is present
export const CardBackgroundImage = styled(Image)({
  position: "absolute",
  marginTop: -2,
  width: "100%",
  height: "104%",
  borderRadius: 12,
});

// Row container for logo + text area
export const CardRow = styled(View)<{ hasLogo: boolean }>(({ hasLogo }) => ({
  flexDirection: "row",
  justifyContent: "center",
  width: "100%",
  minHeight: hasLogo ? undefined : 100,
}));

// Logo image shown when a logo URL exists
export const CardLogoImage = styled(Image)({
  width: 100,
  height: 100,
  borderRadius: 8,
  marginRight: 12,
  backgroundColor: "#f4f4f0",
});

// Title text styling for card name
export const CardTitleText = styled(PaperText)({
  textAlign: "center",
  fontSize: 14,
  fontFamily: "Poppins_600SemiBold",
  letterSpacing: 2,
});