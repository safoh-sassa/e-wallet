import React, { useState } from "react";
import { View, TouchableOpacity, Modal, StatusBar, Alert } from "react-native";
import { Text } from "react-native-paper";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import {
  Container,
  HeaderCard,
  DeleteButton,
  PhotoContainer,
  EmptyContainer,
  FullScreenContainer,
  TouchablePhotoCard,
} from "../../styles/card-detail/CardDetailsStyles";
import {
  databaseService,
  Card as CardType,
  Photo as PhotoType,
} from "../../database/DatabaseService";
import { useCardPhotos } from "../../hooks/card-detail/useCardPhotos";
import { PhotoDisplay } from "./PhotoDisplay";
import { FullScreenPhotoDisplay } from "./FullScreenPhotoDisplay";

interface CardDetailsProps {
  card: CardType;
  onBack: () => void;
}

export const CardDetails: React.FC<CardDetailsProps> = ({ card, onBack }) => {
  const { photos, loading } = useCardPhotos(card.id);
  const [fullScreenPhoto, setFullScreenPhoto] = useState<PhotoType | null>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const { theme } = useContext(ThemeContext);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const openFullScreen = (photo: PhotoType) => {
    setFullScreenPhoto(photo);
    setIsFullScreen(true);
  };

  const closeFullScreen = () => {
    setIsFullScreen(false);
    setFullScreenPhoto(null);
  };

  const handleDeleteCard = () => {
    Alert.alert(
      "Delete Card",
      `Are you sure you want to delete "${card.name}" card ?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await databaseService.deleteCard(card.id);
              onBack();
            } catch (error) {
              console.error('Error deleting card:', error);
              Alert.alert(
                "Error",
                "Failed to delete the card. Please try again."
              );
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <Container>
        <EmptyContainer>
          <Text variant="headlineMedium">Loading photos...</Text>
        </EmptyContainer>
      </Container>
    );
  }

  return (
    <>
      <Container>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
          <HeaderCard style={{ marginBottom: 0 }}>
            <Text variant="bodyMedium" style={{ color: '#000000' }}>Created: {formatDate(card.created_at)}</Text>
            <Text variant="bodyMedium" style={{ color: '#000000' }}>Photos: {photos.length}</Text>
          </HeaderCard>
          
          <DeleteButton
            icon="delete"
            iconColor= {theme.colors.buttonBackground}
            size={40}
            onPress={handleDeleteCard}
          />
        </View>

        {photos.length === 0 ? (
          <EmptyContainer>
            <Text variant="headlineMedium" style={{ color: '#000000' }}>No photos found</Text>
            <Text variant="bodyMedium" style={{ color: '#000000' }}>This card doesn't have any photos yet.</Text>
          </EmptyContainer>
        ) : (
          <PhotoContainer>
            {photos.map((photo, index) => (
              <TouchablePhotoCard 
                key={photo.id}
                onPress={() => openFullScreen(photo)}
                activeOpacity={0.8}
              >
                <View style={{ borderRadius: 8, overflow: 'hidden', elevation: 2 }}>
                  <PhotoDisplay 
                    photo={photo} 
                    index={index} 
                    onPress={() => openFullScreen(photo)}
                  />
                </View>
              </TouchablePhotoCard>
            ))}
          </PhotoContainer>
        )}
      </Container>

      {/* Full Screen Photo Modal */}
      <Modal
        visible={isFullScreen}
        transparent={true}
        animationType="fade"
        onRequestClose={closeFullScreen}
      >
        <StatusBar hidden={true} />
        <FullScreenContainer>
          <TouchableOpacity 
            style={{ flex: 1, width: '100%' }}
            onPress={closeFullScreen}
            activeOpacity={1}
          >
            {fullScreenPhoto && (
              <FullScreenPhotoDisplay photo={fullScreenPhoto} />
            )}
          </TouchableOpacity>
        </FullScreenContainer>
      </Modal>
    </>
  );
};
