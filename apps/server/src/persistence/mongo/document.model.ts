import mongoose, { Schema, Document } from "mongoose";

export interface DocumentStateDoc extends Document {
  documentId: string;
  content: string;
  version: number;
  updatedAt: Date;
}

const DocumentSchema = new Schema<DocumentStateDoc>({
  documentId: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  version: { type: Number, required: true },
  updatedAt: { type: Date, default: Date.now },
});

export const DocumentModel = mongoose.model<DocumentStateDoc>(
  "DocumentState",
  DocumentSchema
);
