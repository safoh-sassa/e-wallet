import * as FileSystem from "expo-file-system/legacy";
import * as DocumentPicker from "expo-document-picker";
import { databaseService } from "../database/DatabaseService";
import { ExportData } from "../types/backup";

class ImportService {
  async importFromFile(): Promise<{
    success: boolean;
    message: string;
    stats?: { cardsImported: number; photosImported: number };
  }> {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/json",
        copyToCacheDirectory: true,
      });

      if (result.canceled) {
        return { success: false, message: "Import cancelled by user" };
      }

      const fileUri = result.assets[0].uri;
      const jsonData = await FileSystem.readAsStringAsync(fileUri);
      const importData: ExportData = JSON.parse(jsonData);

      if (
        !importData.version ||
        !importData.cards ||
        !importData.photos ||
        !importData.imageFiles
      ) {
        return { success: false, message: "Invalid backup file format" };
      }

      let cardsImported = 0;
      let photosImported = 0;
      let logosRestored = 0;

      for (const card of importData.cards) {
        try {
          let restoredLogoUrl: string | undefined;

          // Restore logo if it exists
          if (card.logo_url) {
            const logoBase64Data = importData.imageFiles[card.logo_url];

            if (logoBase64Data) {
              if (card.logo_url.startsWith("data:image/")) {
                // Keep as data URI
                restoredLogoUrl = card.logo_url;
                logosRestored++;
                console.log(
                  `✅ Restored logo as data URI for card: ${card.name}`
                );
              } else {
                // Convert to local file
                const timestamp = new Date().getTime();
                const fileName = `imported_logo_${timestamp}_${Math.random().toString(36).substr(2, 9)}.png`;

                if (!FileSystem.documentDirectory) {
                  throw new Error("Document directory is not available");
                }

                // Ensure logos directory exists
                const logosDir = `${FileSystem.documentDirectory}logos/`;
                try {
                  const dirInfo = await FileSystem.getInfoAsync(logosDir);
                  if (!dirInfo.exists) {
                    await FileSystem.makeDirectoryAsync(logosDir, {
                      intermediates: true,
                    });
                  }
                } catch (e) {
                  console.warn("Could not create logos directory:", e);
                }

                restoredLogoUrl = `${logosDir}${fileName}`;

                await FileSystem.writeAsStringAsync(
                  restoredLogoUrl,
                  logoBase64Data,
                  {
                    encoding: "base64",
                  }
                );
                logosRestored++;
              }
            } else {
              console.warn(
                `⚠️ Logo data not found in backup for card: ${card.name}`
              );
            }
          }

          const newCardId = await databaseService.insertCard(
            card.name,
            restoredLogoUrl
          );
          cardsImported++;

          const cardPhotos = importData.photos.filter(
            (photo) => photo.card_id === card.id
          );

          for (const photo of cardPhotos) {
            try {
              const base64Data = importData.imageFiles[photo.photo_path];

              if (base64Data) {
                let restoredPhotoPath: string;
                if (photo.photo_path.startsWith("data:image/")) {
                  restoredPhotoPath = photo.photo_path;
                } else {
                  const timestamp = new Date().getTime();
                  const fileName = `imported_photo_${timestamp}_${Math.random().toString(36).substr(2, 9)}.jpg`;

                  if (!FileSystem.documentDirectory) {
                    throw new Error("Document directory is not available");
                  }

                  restoredPhotoPath = FileSystem.documentDirectory + fileName;

                  await FileSystem.writeAsStringAsync(
                    restoredPhotoPath,
                    base64Data,
                    {
                      encoding: "base64",
                    }
                  );
                }

                await databaseService.insertPhoto(newCardId, restoredPhotoPath);
                photosImported++;
              }
            } catch (photoError) {
              console.warn(
                `Failed to import photo for card ${card.name}:`,
                photoError
              );
            }
          }
        } catch (cardError) {
          console.warn('Failed to import card '+ card.name + ':', cardError);
        }
      }

      return {
        success: true,
        message: `Successfully imported ${cardsImported} cards, ${photosImported} photos, and ${logosRestored} logos`,
        stats: { cardsImported, photosImported },
      };
    } catch (error) {
      console.error("Import error:", error);
      return {
        success: false,
        message: `Import failed: ${error instanceof Error ? error.message : "Unknown error"}`,
      };
    }
  }
}

export const importService = new ImportService();
