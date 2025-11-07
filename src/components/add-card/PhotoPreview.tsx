import React from 'react';
import {
  PhotoPreviewContainer,
  PhotoPreview as PhotoPreviewImage,
  PhotoContainer,
  RemoveButton,
} from '../../styles/add-card/AddCardFormStyles';

interface PhotoPreviewProps {
  photos: string[];
  onRemovePhoto: (index: number) => void;
}

export const PhotoPreview: React.FC<PhotoPreviewProps> = ({
  photos,
  onRemovePhoto,
}) => {
  if (photos.length === 0) {
    return null;
  }

  return (
    <PhotoPreviewContainer>
      {photos.map((photo, index) => (
        <PhotoContainer key={index}>
          <PhotoPreviewImage 
            source={{ uri: photo }} 
            onError={(error) => {
              console.error('Preview image error:', photo, error);
            }}
          />
          <RemoveButton
            mode="contained"
            compact
            onPress={() => onRemovePhoto(index)}
          >
            ×
          </RemoveButton>
        </PhotoContainer>
      ))}
    </PhotoPreviewContainer>
  );
};