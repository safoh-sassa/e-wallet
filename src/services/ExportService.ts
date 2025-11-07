import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import { databaseService, Photo } from "../database/DatabaseService";
import { ExportData } from "../types/backup";

class ExportService {
  private readonly EXPORT_VERSION = "1.0.0";

  async exportAllData(): Promise<void> {
    try {
      const cards = await databaseService.getAllCards();

      const allPhotos: Photo[] = [];
      const imageFiles: { [key: string]: string } = {};

      for (const card of cards) {
        const cardPhotos = await databaseService.getPhotosForCard(card.id);
        allPhotos.push(...cardPhotos);
      }

      // Process card photos
      for (const photo of allPhotos) {
        try {
          if (photo.photo_path.startsWith("data:image/")) {
            const base64Data = photo.photo_path.split(",")[1];
            if (base64Data && base64Data.length > 0) {
              imageFiles[photo.photo_path] = base64Data;
            } else {
              console.error(`Could not extract base64 from data URI`);
            }
          } else {
            const fileExists = await FileSystem.getInfoAsync(photo.photo_path);
            if (fileExists.exists) {
              const base64 = await FileSystem.readAsStringAsync(
                photo.photo_path,
                {
                  encoding: "base64",
                }
              );

              if (base64 && base64.length > 0) {
                imageFiles[photo.photo_path] = base64;
              }
            } else {
              console.error(
                `Photo file does not exist: ${photo.photo_path}`
              );
            }
          }
        } catch (error) {
          console.error('Error processing photo:', error);
        }
      }

      // Process card logos
      for (const card of cards) {
        if (card.logo_url) {
          try {
            if (card.logo_url.startsWith("data:image/")) {
              const base64Data = card.logo_url.split(",")[1];
              if (base64Data && base64Data.length > 0) {
                imageFiles[card.logo_url] = base64Data;
              } else {
                console.error(
                  `Could not extract base64 from logo data URI for card ${card.name}`
                );
              }
            } else {
              const fileExists = await FileSystem.getInfoAsync(card.logo_url);
              if (fileExists.exists) {
                const base64 = await FileSystem.readAsStringAsync(
                  card.logo_url,
                  {
                    encoding: "base64",
                  }
                );

                if (base64 && base64.length > 0) {
                  imageFiles[card.logo_url] = base64;
                  // Logo successfully encoded
                }
              } else {
                // Logo file not found
                console.error(
                  `Logo file does not exist for card ${card.name}: ${card.logo_url}`
                );
              }
            }
          } catch (error) {
            console.error(
              `Error processing logo for card ${card.name}:`,
              error
            );
          }
        }
      }

      const exportData: ExportData = {
        version: this.EXPORT_VERSION,
        exportDate: new Date().toISOString(),
        cards,
        photos: allPhotos,
        imageFiles,
      };

      const jsonData = JSON.stringify(exportData, null, 2);

      const timestamp = new Date()
        .toISOString()
        .replace(/[:.]/g, "-")
        .split("T")[0];
      const filename = `wallet-cards-backup-${timestamp}.json`;

      if (!FileSystem.documentDirectory) {
        throw new Error("Document directory is not available");
      }

      const fileUri = FileSystem.documentDirectory + filename;
      await FileSystem.writeAsStringAsync(fileUri, jsonData);

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, {
          mimeType: "application/json",
          dialogTitle: "Export Cards E-Wallet Backup",
        });
      } else {
        throw new Error("Sharing is not available on this device");
      }

      return;
    } catch (error) {
      console.error("Export error:", error);
      throw error;
    }
  }
}

export const exportService = new ExportService();
