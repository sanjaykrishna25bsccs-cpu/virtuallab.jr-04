const DB_NAME = 'virtuallab_jr_db';
const DB_VERSION = 3;
const STORE_PROGRESS = 'progress';
const STORE_NOTES = 'notes';
const STORE_QUIZ = 'quizScores';
const STORE_PROFILE = 'profile';
const ONBOARDING_KEY = 'virtuallab_jr_onboarded';

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not supported in this environment.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_PROGRESS)) {
        db.createObjectStore(STORE_PROGRESS, { keyPath: 'experimentId' });
      }
      if (!db.objectStoreNames.contains(STORE_NOTES)) {
        db.createObjectStore(STORE_NOTES, { keyPath: 'experimentId' });
      }
      if (!db.objectStoreNames.contains(STORE_QUIZ)) {
        db.createObjectStore(STORE_QUIZ, { keyPath: 'category' });
      }
      if (!db.objectStoreNames.contains(STORE_PROFILE)) {
        db.createObjectStore(STORE_PROFILE, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function withStore(storeName, mode, operation) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    const result = operation(store);

    tx.oncomplete = () => {
      db.close();
      resolve(result?.result ?? result);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export const storageService = {
  isAvailable() {
    return typeof indexedDB !== 'undefined';
  },

  async getAllProgress() {
    if (!this.isAvailable()) return [];
    return (await withStore(STORE_PROGRESS, 'readonly', (store) => store.getAll())) || [];
  },

  async getProgress(experimentId) {
    if (!this.isAvailable()) return null;
    return (await withStore(STORE_PROGRESS, 'readonly', (store) => store.get(experimentId))) || null;
  },

  async saveProgress(record) {
    if (!this.isAvailable()) return null;
    return withStore(STORE_PROGRESS, 'readwrite', (store) => store.put(record));
  },

  async getNote(experimentId) {
    if (!this.isAvailable()) return null;
    return (await withStore(STORE_NOTES, 'readonly', (store) => store.get(experimentId))) || null;
  },

  async getAllNotes() {
    if (!this.isAvailable()) return [];
    return (await withStore(STORE_NOTES, 'readonly', (store) => store.getAll())) || [];
  },

  async saveNote(experimentId, content, title = '') {
    if (!this.isAvailable()) return null;
    return withStore(STORE_NOTES, 'readwrite', (store) =>
      store.put({
        experimentId,
        title: title || '',
        content,
        updatedAt: new Date().toISOString()
      })
    );
  },

  async deleteNote(experimentId) {
    if (!this.isAvailable()) return null;
    return withStore(STORE_NOTES, 'readwrite', (store) => store.delete(experimentId));
  },

  async getAllQuizScores() {
    if (!this.isAvailable()) return [];
    return (await withStore(STORE_QUIZ, 'readonly', (store) => store.getAll())) || [];
  },

  async saveQuizScore(category, correct, total) {
    if (!this.isAvailable()) return null;
    return withStore(STORE_QUIZ, 'readwrite', (store) =>
      store.put({ category, correct, total, updatedAt: new Date().toISOString() })
    );
  },

  async getProfile() {
    if (!this.isAvailable()) return null;
    return (await withStore(STORE_PROFILE, 'readonly', (store) => store.get('student'))) || null;
  },

  async saveProfile({ name, iconName }) {
    if (!this.isAvailable()) return null;
    return withStore(STORE_PROFILE, 'readwrite', (store) =>
      store.put({
        id: 'student',
        name: name || 'Young Scientist',
        iconName: iconName || 'user',
        updatedAt: new Date().toISOString()
      })
    );
  },

  isFirstTimeUser() {
    try {
      return window.localStorage.getItem(ONBOARDING_KEY) !== 'true';
    } catch {
      return true;
    }
  },

  completeOnboarding() {
    try {
      window.localStorage.setItem(ONBOARDING_KEY, 'true');
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }
};
