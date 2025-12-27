import mongoose, { Schema, Document } from "mongoose";

export interface OperationDoc extends Document {
  documentId: string;
  userId: number;
  opId: string;
  baseVersion: number;
  change: string;
  timestamp: number;
}

const OperationSchema = new Schema<OperationDoc>({
  documentId: { type: String, required: true },
  userId: { type: Number, required: true },
  opId: { type: String, required: true },
  baseVersion: { type: Number, required: true },
  change: { type: String, required: true },
  timestamp: { type: Number, required: true },
});

export const OperationModel = mongoose.model<OperationDoc>(
  "Operation",
  OperationSchema
);
