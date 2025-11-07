import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Text } from 'react-native-paper';
import { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';
import { PhotoPlaceholder } from '../../styles/card-detail/CardDetailsStyles';
import { Photo as PhotoType } from '../../database/DatabaseService';

const { width } = Dimensions.get("window");

const getPhotoHeight = () => {
  const baseWidth = width - 32;
  if (width > 768) {
    return baseWidth * 0.6;
  }
  return baseWidth * 0.7;
};

interface PhotoDisplayProps {
  photo: PhotoType;
  index: number;
  onPress: () => void;
}

export const PhotoDisplay: React.FC<PhotoDisplayProps> = ({ photo, index, onPress }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { theme } = useContext(ThemeContext);

  const getImageSource = () => {
    if (photo.photo_path.startsWith("data:image/")) {
      return { uri: photo.photo_path };
    } else if (photo.photo_path.startsWith("data:")) {
      return {
        uri: `data:image/jpeg;base64,${photo.photo_path.split(",")[1]}`,
      };
    } else {
      return { uri: photo.photo_path };
    }
  };

  if (imageError) {
    return (
      <PhotoPlaceholder>
        <Text variant="bodyMedium">Image failed to load</Text>
        <Text variant="bodySmall" style={{ fontSize: 10, color: "#666" }}>
          Type: {photo.photo_path.startsWith("data:") ? "Base64" : "File"}
        </Text>
        <Text variant="bodySmall" style={{ fontSize: 10, color: "#666" }}>
          Size: {photo.photo_path.length} chars
        </Text>
      </PhotoPlaceholder>
    );
  }

  return (
    <TouchableOpacity 
      style={{ position: "relative" }}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={getImageSource()}
        style={{
          width: width - 32,
          height: getPhotoHeight(),
          borderRadius: 8,
          backgroundColor: "transparent",
          borderWidth: 3,
          borderColor: theme.colors.cardBorder,
        }}
        resizeMode={width > 768 ? "stretch" : "cover"}
        onLoad={() => setImageLoaded(true)}
        onError={(error) => {
          console.error(
            `Image ${index + 1} failed to load:`,
            error.nativeEvent?.error || "Unknown error"
          );
          setImageError(true);
        }}
      />

      {!imageLoaded && !imageError && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "rgba(240,240,240,0.8)",
          }}
        >
          <Text variant="bodyMedium" style={{ color: "#666" }}>Loading image...</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};