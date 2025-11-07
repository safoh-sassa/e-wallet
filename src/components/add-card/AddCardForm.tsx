import React, { useState, useContext } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { databaseService } from '../../database/DatabaseService';
import { ThemeContext } from '../../context/ThemeContext';
import { CameraScreen } from './CameraScreen';
import { LogoSearch } from './LogoSearch';
import { PhotoPreview as PhotoPreviewComponent } from './PhotoPreview';
import {
  Container,
  FormCard,
  ButtonContainer,
  StyledButton,
  SaveButton,
  SaveButtonContainer,
} from '../../styles/add-card/AddCardFormStyles';

interface AddCardFormProps {
  onCardAdded: () => void;
}

export const AddCardForm: React.FC<AddCardFormProps> = ({ onCardAdded }) => {
  const { theme } = useContext(ThemeContext);
  const [cardName, setCardName] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [showCamera, setShowCamera] = useState(false);

  const handleTakePhoto = async () => {
    if (isPhotoLimitReached()) {
      return;
    }
    // Request camera permissions
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission required', 'Camera permission is required to take photos');
      return;
    }
    setShowCamera(true);
  };

  const isPhotoLimitReached = (): boolean => {
    if (photos.length >= 2) {
      Alert.alert('Maximum photos reached', 'You can only add up to 2 photos per card');
      return true;
    }
    return false;
  };

  const handlePhotoTaken = (photoUri: string) => {
    if (photoUri) {
      setPhotos(prev => [...prev, photoUri]);
      Alert.alert('Success', 'Photo captured and cropped successfully!');
    }
    setShowCamera(false);
  };

  const handleCameraCancel = () => {
    setShowCamera(false);
  };

  const handlePickImage = async () => {
    if (isPhotoLimitReached()) {
      return;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [5, 3.3],
        quality: 0.7,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setPhotos(prev => [...prev, asset.uri]);
        Alert.alert('Success', 'Image added successfully!');
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', `Failed to pick image: ${error}`);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleLogoSelected = (selectedLogoUrl: string) => {
    setLogoUrl(selectedLogoUrl);
  };

  const handleLogoRemoved = () => {
    setLogoUrl('');
  };

  const handleSave = async () => {
    if (!cardName.trim()) {
      Alert.alert('Please enter a card name');
      return;
    }

    if (photos.length === 0) {
      Alert.alert('Please add at least one photo');
      return;
    }

    setIsLoading(true);

    try {
      // Insert card into database with logo
      const cardId = await databaseService.insertCard(cardName.trim(), logoUrl || undefined);

      // Insert photos into database
      for (const photoPath of photos) {
        await databaseService.insertPhoto(cardId, photoPath);
      }

      Alert.alert('Success', 'Card saved successfully!', [
        {
          text: 'OK',
          onPress: () => {
            setCardName('');
            setPhotos([]);
            setLogoUrl('');
            onCardAdded();
          },
        },
      ]);
    } catch (error) {
      console.error('Error saving card:', error);
      Alert.alert('Error', 'Failed to save card');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container theme={theme}>
      {showCamera ? (
        <CameraScreen
          onPhotoTaken={handlePhotoTaken}
          onCancel={handleCameraCancel}
          theme={theme}
        />
      ) : (
        <FormCard>        
          <LogoSearch
            cardName={cardName}
            logoUrl={logoUrl}
            onLogoSelected={handleLogoSelected}
            onLogoRemoved={handleLogoRemoved}
            onCardNameChanged={setCardName}
            theme={theme}
          />

          <ButtonContainer>
            <StyledButton
              mode="contained"
              onPress={handleTakePhoto}
              icon="camera"
              buttonColor={theme.colors.buttonBackground}
              labelStyle={{ color: theme.colors.buttonText }}
            >
              Camera ({photos.length}/2)
            </StyledButton>
            <StyledButton
              mode="contained"
              onPress={handlePickImage}
              icon="image"
              buttonColor={theme.colors.buttonBackground}
              labelStyle={{ color: theme.colors.buttonText }}
            >
              Gallery ({photos.length}/2)
            </StyledButton>
          </ButtonContainer>

          <PhotoPreviewComponent
            photos={photos}
            onRemovePhoto={removePhoto}
          />

          <SaveButtonContainer>
            <SaveButton
              mode="contained"
              onPress={handleSave}
              loading={isLoading}
              buttonColor={theme.colors.buttonBackground}
              labelStyle={{ color: theme.colors.buttonText }}
            >
              Save Card
            </SaveButton>
          </SaveButtonContainer>
        </FormCard>
      )}
    </Container>
  );
};