import React, { useState } from "react";
import { View, TouchableOpacity, Dimensions } from "react-native";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { Card as CardType } from "../../database/DatabaseService";
import {
  CardItem as StyledCardItem,
  CardContent,
  CardBackgroundImage,
  CardRow,
  CardLogoImage,
  CardTitleText,
} from "../../styles/cards-list/CardsListStyles";

interface CardItemProps {
  card: CardType;
  onPress: (card: CardType) => void;
}

export const CardItem: React.FC<CardItemProps> = ({ card, onPress }) => {
  const { width: screenWidth } = Dimensions.get("window");
  const isTablet = screenWidth >= 768;
  const { theme } = useContext(ThemeContext);
  const [logoError, setLogoError] = useState(false);
  
  // Calculate actual card width to allow percentage-based shifting when no logo
  const cardWidth = isTablet ? screenWidth * 0.32 : screenWidth * 0.7;

  // Determine if we should show the logo
  const showLogo = card.logo_url && !logoError;

  return (
    <TouchableOpacity onPress={() => onPress(card)} activeOpacity={0.7}>
      <StyledCardItem
        style={{
          width: isTablet ? screenWidth * 0.32 : "70%",
          borderColor: theme.colors.cardBorder,
        }}
      >
        {!showLogo && (
          <CardBackgroundImage
            source={require("../../../assets/cardBG.png")}
          />
        )}
        <CardContent
          style={{
            padding: isTablet ? 20 : 16,
          }}
        >
          <CardRow hasLogo={!!showLogo}>
            {showLogo && (
              <CardLogoImage
                source={{ uri: card.logo_url }}
                onError={(error) => {
                  console.error("Card logo error:", error);
                  setLogoError(true);
                }}
              />
            )}
            <View
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "flex-end",
                  ...(showLogo
                  ? {}
                  : { transform: [{ translateX: 0.2 * cardWidth }] }),
              }}
            >
              <CardTitleText
                variant="headlineSmall"
                style={{ color: theme.colors.text }}
              >
                {card.name.toUpperCase()}
              </CardTitleText>
            </View>
          </CardRow>
        </CardContent>
      </StyledCardItem>
    </TouchableOpacity>
  );
};
