import { DocumentModel } from "./mongo/document.model";
import { DocumentState } from "../collaboration/conflict.resolver";

export async function saveDocumentState(
  documentId: string,
  state: DocumentState
) {
  await DocumentModel.findOneAndUpdate(
    { documentId },
    {
      documentId,
      content: state.content,
      version: state.version,
      updatedAt: new Date(),
    },
    { upsert: true }
  );
}

export async function getDocumentState(
  documentId: string
): Promise<DocumentState | null> {
  const doc = await DocumentModel.findOne({ documentId });
  if (!doc) return null;

  return {
    content: doc.content,
    version: doc.version,
  };
}
