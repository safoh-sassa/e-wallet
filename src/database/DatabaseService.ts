import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";
import { eq, asc } from "drizzle-orm";
import * as FileSystem from "expo-file-system/legacy";
import { cards, photos } from "./schema";
import type { Card as DrizzleCard, Photo as DrizzlePhoto } from "./schema";

export interface Card {
  id: number;
  name: string;
  logo_url?: string;
  created_at: string;
}

export interface Photo {
  id: number;
  card_id: number;
  photo_path: string;
  created_at: string;
}

const mapDrizzleCardToLegacy = (card: DrizzleCard): Card => ({
  id: card.id,
  name: card.name,
  logo_url: card.logoUrl || undefined,
  created_at: card.createdAt,
});

const mapDrizzlePhotoToLegacy = (photo: DrizzlePhoto): Photo => ({
  id: photo.id,
  card_id: photo.cardId,
  photo_path: photo.photoPath,
  created_at: photo.createdAt,
});

class DatabaseService {
  private db: ReturnType<typeof drizzle>;

  constructor() {
    const expo = openDatabaseSync("wallet_cards.db");
    this.db = drizzle(expo);
    this.initDatabase();
  }

  // Only delete files that live on the local filesystem.
  // Skip data:, http(s):, content:, blob:, and other non-file URIs.
  private isDeletableUri(uri: string | undefined | null): boolean {
    if (!uri) return false;
    const u = uri.trim();
    if (u.length === 0) return false;
    // Reject common non-file schemes
    const lower = u.toLowerCase();
    if (
      lower.startsWith("data:") ||
      lower.startsWith("http://") ||
      lower.startsWith("https://") ||
      lower.startsWith("content:") ||
      lower.startsWith("blob:")
    ) {
      return false;
    }
    // Allow typical file paths used by Expo
    if (lower.startsWith("file://")) return true;
    if (
      FileSystem.documentDirectory &&
      lower.startsWith(FileSystem.documentDirectory.toLowerCase())
    )
      return true;
    if (
      FileSystem.cacheDirectory &&
      lower.startsWith(FileSystem.cacheDirectory.toLowerCase())
    )
      return true;
    return false;
  }

  private async ensureLogosDir(): Promise<string> {
    const base = FileSystem.documentDirectory ?? "file://";
    const dir = `${base}logos/`;
    try {
      const info = await FileSystem.getInfoAsync(dir);
      if (!info.exists) {
        await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
      }
    } catch (error) {
      console.warn("Failed to create logos directory:", error);
    }
    return dir;
  }

  // Normalize a provided logo URL into a local filesystem file when possible to load logo offine. 
  private async normalizeLogoToLocalFile(
    logoUrl?: string
  ): Promise<string | undefined> {
    if (!logoUrl) return undefined;
    const lower = logoUrl.toLowerCase();

    // Already a local file
    if (this.isDeletableUri(logoUrl)) return logoUrl;

    const logosDir = await this.ensureLogosDir();

    // Helper to pick an extension from mime or URL
    const pickExt = (mimeOrUrl: string): string => {
      const m = mimeOrUrl.toLowerCase();
      if (m.includes("image/png") || m.endsWith(".png")) return ".png";
      if (
        m.includes("image/jpeg") ||
        m.includes("image/jpg") ||
        m.endsWith(".jpg") ||
        m.endsWith(".jpeg")
      )
        return ".jpg";
      if (m.includes("image/webp") || m.endsWith(".webp")) return ".webp";
      if (m.includes("image/svg") || m.endsWith(".svg")) return ".svg";
      if (m.includes("image/gif") || m.endsWith(".gif")) return ".gif";
      if (m.includes("image/bmp") || m.endsWith(".bmp")) return ".bmp";
      // Default to .png for unknown image types instead of .bin
      return ".png";
    };

    try {
      // data URI: write base64 to file
      if (lower.startsWith("data:")) {
        const match = /^data:([^;]+);base64,(.*)$/i.exec(logoUrl);
        if (!match) return undefined;
        const mime = match[1] ?? "image/png";
        const base64Data = match[2] ?? "";
        const ext = pickExt(mime);
        const fileUri = `${logosDir}logo_${Date.now()}${ext}`;
        await FileSystem.writeAsStringAsync(fileUri, base64Data, {
          encoding: FileSystem.EncodingType.Base64,
        });
        return fileUri;
      }

      // Remote URL: download to local file
      if (lower.startsWith("http://") || lower.startsWith("https://")) {
        const ext = pickExt(logoUrl);
        const fileUri = `${logosDir}logo_${Date.now()}${ext}`;
        await FileSystem.downloadAsync(logoUrl, fileUri);
        return fileUri;
      }
    } catch (error) {
      console.warn(
        "Failed to normalize logo to local file, keeping original URI:",
        logoUrl,
        error
      );
      return logoUrl;// return the original URL. then app needs to be connected to the internet to load the logo.
    }

    // Unknown scheme: keep original; deletion will be skipped safely
    return logoUrl;
  }

  private async initDatabase() {
    try {
      // Create tables using raw SQL for compatibility
      await this.db.run(`
        CREATE TABLE IF NOT EXISTS cards (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          logo_url TEXT,
          created_at TEXT NOT NULL DEFAULT (datetime('now'))
        );
      `);

      // Add logo_url column if it doesn't exist (migration)
      try {
        await this.db.run(`ALTER TABLE cards ADD COLUMN logo_url TEXT;`);
      } catch (migrationError) {
        console.debug(
          "Logo URL column already exists (expected):",
          migrationError
        );
      }

      await this.db.run(`
        CREATE TABLE IF NOT EXISTS photos (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          card_id INTEGER NOT NULL,
          photo_path TEXT NOT NULL,
          created_at TEXT NOT NULL DEFAULT (datetime('now')),
          FOREIGN KEY (card_id) REFERENCES cards (id)
        );
      `);
    } catch (error) {
      console.error("Database initialization error:", error);
    }
  }

  // Insert a new card
  async insertCard(name: string, logoUrl?: string): Promise<number> {
    try {
      // Normalize provided logo URL to a local file when possible so it can be cleaned up later
      const normalizedLogoUrl = await this.normalizeLogoToLocalFile(logoUrl);
      const result = await this.db
        .insert(cards)
        .values({
          name,
          logoUrl: normalizedLogoUrl,
          createdAt: new Date().toISOString(),
        })
        .returning({ id: cards.id });

      return result[0].id;
    } catch (error) {
      console.error("Insert card error:", error);
      throw error;
    }
  }

  // Insert a photo for a card
  async insertPhoto(cardId: number, photoPath: string): Promise<number> {
    try {
      const result = await this.db
        .insert(photos)
        .values({
          cardId,
          photoPath,
          createdAt: new Date().toISOString(),
        })
        .returning({ id: photos.id });

      return result[0].id;
    } catch (error) {
      console.error("Insert photo error:", error);
      throw error;
    }
  }

  // Get all cards sorted by name
  async getAllCards(): Promise<Card[]> {
    try {
      const result = await this.db
        .select()
        .from(cards)
        .orderBy(asc(cards.name));
      const cardsWithValidLogos = await Promise.all(
        result.map(async (card) => {
          const legacyCard = mapDrizzleCardToLegacy(card);

          // Check if logo file exists if it's a local file
          if (legacyCard.logo_url && this.isDeletableUri(legacyCard.logo_url)) {
            try {
              const fileInfo = await FileSystem.getInfoAsync(
                legacyCard.logo_url
              );
              if (!fileInfo.exists) {
                // File doesn't exist, remove the logo_url from the card
                console.log(
                  `[DB] Logo file missing for card ${legacyCard.id}, removing reference: ${legacyCard.logo_url}`
                );

                // Update the database to remove the broken logo reference
                await this.db
                  .update(cards)
                  .set({ logoUrl: null })
                  .where(eq(cards.id, card.id));

                // Return card without logo_url
                return { ...legacyCard, logo_url: undefined };
              }
            } catch (error) {
              console.warn(
                `Error checking logo file for card ${legacyCard.id}:`,
                error
              );
              // If we can't check the file, remove the reference to be safe
              await this.db
                .update(cards)
                .set({ logoUrl: null })
                .where(eq(cards.id, card.id));

              return { ...legacyCard, logo_url: undefined };
            }
          }

          return legacyCard;
        })
      );

      return cardsWithValidLogos;
    } catch (error) {
      console.error("Get all cards error:", error);
      throw error;
    }
  }

  // Get all photos for a specific card
  async getPhotosForCard(cardId: number): Promise<Photo[]> {
    try {
      const result = await this.db
        .select()
        .from(photos)
        .where(eq(photos.cardId, cardId))
        .orderBy(asc(photos.createdAt));
      return result.map(mapDrizzlePhotoToLegacy);
    } catch (error) {
      console.error("Get photos for card error:", error);
      throw error;
    }
  }

  // Delete a card and its photos
  async deleteCard(cardId: number): Promise<void> {
    try {
      // First, get the card to delete its logo file
      const cardRecords = await this.db
        .select()
        .from(cards)
        .where(eq(cards.id, cardId));

      let logoStatus = "none";

      // Delete logo file if it exists
      if (cardRecords.length > 0 && cardRecords[0].logoUrl) {
        try {
          const logoUrl = cardRecords[0].logoUrl;
          // Only attempt deletion for local file URIs
          const deletable = this.isDeletableUri(logoUrl);
          if (!deletable) {
            logoStatus = "non-deletable";
            console.log(`Logo not deletable (non-file URI): ${logoUrl}`);
          } else {
            const fileInfo = await FileSystem.getInfoAsync(logoUrl);
            console.log(`Logo file exists check`, {
              uri: logoUrl,
              exists: fileInfo.exists,
            });
            if (fileInfo.exists) {
              await FileSystem.deleteAsync(logoUrl, { idempotent: true });
              logoStatus = "deleted";
            } else {
              logoStatus = "not-found";
            }
          }
        } catch (fileError) {
          logoStatus = "error";
          console.warn(
            `Failed to delete logo file: ${cardRecords[0].logoUrl}`,
            fileError
          );
        }
      }

      // Get all photos for this card to delete their files
      const cardPhotos = await this.db
        .select()
        .from(photos)
        .where(eq(photos.cardId, cardId));

      let photoFilesDeleted = 0;

      // Delete photo files from file system
      for (const photo of cardPhotos) {
        try {
          // Only attempt deletion for local file URIs
          if (this.isDeletableUri(photo.photoPath)) {
            const fileInfo = await FileSystem.getInfoAsync(photo.photoPath);
            if (fileInfo.exists) {
              await FileSystem.deleteAsync(photo.photoPath, {
                idempotent: true,
              });
              photoFilesDeleted += 1;
            }
          }
        } catch (fileError) {
          console.warn(
            `Failed to delete photo file: ${photo.photoPath}`,
            fileError
          );
          // Continue even if file deletion fails
        }
      }

      // Delete photos from database first due to foreign key constraint
      await this.db.delete(photos).where(eq(photos.cardId, cardId));
      await this.db.delete(cards).where(eq(cards.id, cardId));

      // Informative log
      const cardName = cardRecords[0]?.name ?? "";
      console.log(
        `[DB] Deleted card ${cardId}${cardName ? ` (${cardName})` : ""}. ` +
          `Deleted ${photoFilesDeleted}/${cardPhotos.length} photo files. ` +
          `Logo status: ${logoStatus}.`
      );
    } catch (error) {
      console.error("Delete card error:", error);
      throw error;
    }
  }
}

export const databaseService = new DatabaseService();
