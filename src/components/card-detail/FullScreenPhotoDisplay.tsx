import React from 'react';
import { View, Image, Dimensions } from 'react-native';
import { Photo as PhotoType } from '../../database/DatabaseService';

interface FullScreenPhotoDisplayProps {
  photo: PhotoType;
}

export const FullScreenPhotoDisplay: React.FC<FullScreenPhotoDisplayProps> = ({ photo }) => {
  const getImageSource = () => {
    if (photo.photo_path.startsWith("data:image/")) {
      return { uri: photo.photo_path };
    } else if (photo.photo_path.startsWith("data:")) {
      return { uri: photo.photo_path };
    } else {
      return { uri: photo.photo_path };
    }
  };

  const screenDimensions = Dimensions.get('window');
  
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'black' }}>
      <Image
        source={getImageSource()}
        style={{
          width: screenDimensions.height,
          height: screenDimensions.width,
          transform: [{ rotate: '90deg' }],
        }}
        resizeMode="stretch"
        onError={(error) => {
          console.error("FullScreen image failed to load:", error.nativeEvent?.error);
        }}
      />
    </View>
  );
};