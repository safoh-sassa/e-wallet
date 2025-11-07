import { Card, Photo } from "../database/DatabaseService";

export interface ExportData {
  version: string;
  exportDate: string;
  cards: Card[];
  photos: Photo[];
  imageFiles: { [key: string]: string };
}