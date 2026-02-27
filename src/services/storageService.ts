import { AppData } from '../types';
import { INITIAL_DATA } from '../constants';
import { db } from '../firebase';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

const DOC_ID = 'main_data';
const COLLECTION = 'app_state';

export const storageService = {
  save: async (data: AppData) => {
    try {
      await setDoc(doc(db, COLLECTION, DOC_ID), data);
    } catch (e) {
      console.error("Erro ao salvar no Firestore", e);
    }
  },

  load: async (): Promise<AppData> => {
    try {
      const docRef = doc(db, COLLECTION, DOC_ID);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return docSnap.data() as AppData;
      }
    } catch (e) {
      console.error("Erro ao carregar do Firestore", e);
    }
    return JSON.parse(JSON.stringify(INITIAL_DATA));
  },

  subscribe: (callback: (data: AppData) => void) => {
    return onSnapshot(doc(db, COLLECTION, DOC_ID), (doc) => {
      if (doc.exists()) {
        callback(doc.data() as AppData);
      }
    });
  }
};
