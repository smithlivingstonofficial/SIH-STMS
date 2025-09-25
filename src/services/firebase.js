import { initializeApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  addDoc,        // To add new documents (signals)
  doc,           // To reference a specific document
  updateDoc,     // To update a document
  deleteDoc      // To delete a document
} from "firebase/firestore";

// Your Firebase config object
const firebaseConfig = {
  apiKey: "AIzaSyDZz8h660TjxHtg6bVKfHArGO-ut5pofjY",
  authDomain: "sih-stms.firebaseapp.com",
  projectId: "sih-stms",
  storageBucket: "sih-stms.firebasestorage.app",
  messagingSenderId: "792070057517",
  appId: "1:792070057517:web:8059fbec786f75e7a6d2a4"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// --- LOGIC TO ADD, UPDATE, AND DELETE SIGNALS ---

/**
 * Adds a new signal to the 'signals' collection in Firestore.
 * @param {number} lat - The latitude of the new signal.
 * @param {number} lng - The longitude of the new signal.
 * @returns {Promise} A promise that resolves when the signal is added.
 */
export const addSignal = (lat, lng) => {
  // addDoc creates a new document with an auto-generated ID.
  return addDoc(collection(db, 'signals'), {
    lat: lat,
    lng: lng,
    status: 'red', // New signals default to 'red'.
  });
};

/**
 * Updates the status of a specific signal.
 * @param {string} id - The document ID of the signal to update.
 * @param {string} status - The new status ('green', 'yellow', or 'red').
 * @returns {Promise} A promise that resolves when the status is updated.
 */
export const updateSignalStatus = (id, status) => {
  // doc() creates a reference to a specific document.
  const signalDoc = doc(db, 'signals', id);
  // updateDoc updates the fields in the referenced document.
  return updateDoc(signalDoc, { status: status });
};

/**
 * Deletes a signal from Firestore.
 * @param {string} id - The document ID of the signal to delete.
 * @returns {Promise} A promise that resolves when the signal is deleted.
 */
export const deleteSignal = (id) => {
  const signalDoc = doc(db, 'signals', id);
  // deleteDoc deletes the referenced document.
  return deleteDoc(signalDoc);
};