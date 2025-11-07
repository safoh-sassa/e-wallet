import { useState, useEffect, useCallback } from 'react';
import { databaseService, Photo as PhotoType } from '../../database/DatabaseService';

export const useCardPhotos = (cardId: number) => {
  const [photos, setPhotos] = useState<PhotoType[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPhotos = useCallback(async () => {
    try {
      setLoading(true);
      const cardPhotos = await databaseService.getPhotosForCard(cardId);
      setPhotos(cardPhotos);
    } catch (error) {
      console.error("Error loading photos:", error);
    } finally {
      setLoading(false);
    }
  }, [cardId]);

  useEffect(() => {
    loadPhotos();
  }, [loadPhotos]);

  return { photos, loading, reload: loadPhotos };
};