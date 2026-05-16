import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure you download your serviceAccountKey.json from Firebase Console
// and place it in the backend folder.
const serviceAccountPath = path.join(__dirname, '../serviceAccountKey.json');
let db;

try {
  if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
    initializeApp({
      credential: cert(serviceAccount)
    });
    db = getFirestore();
    console.log('Firebase initialized with local serviceAccountKey.json');
  } else {
    console.warn('Firebase Warning: serviceAccountKey.json not found in backend folder. CRUD operations will fail.');
  }
} catch (error) {
  console.error('Failed to initialize Firebase:', error);
}

export { db };
