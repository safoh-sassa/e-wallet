import React, { useEffect, useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';

interface CameraScreenProps {
  onPhotoTaken: (photoUri: string) => void;
  onCancel: () => void;
  theme: any;
}

export const CameraScreen: React.FC<CameraScreenProps> = ({ onPhotoTaken, onCancel, theme: _theme }) => {
  const openCamera = useCallback(async () => {
    try {
      // Launch camera and directly open editor for cropping
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [5, 3.3],
        quality: 0.7,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        onPhotoTaken(result.assets[0].uri);
      } else {
        // User cancelled camera
        onCancel();
      }
    } catch (error) {
      console.error('Error taking or editing picture:', error);
      onCancel();
    }
  }, [onPhotoTaken, onCancel]);

  useEffect(() => {
    openCamera();
  }, [openCamera]);

  return null;
};
