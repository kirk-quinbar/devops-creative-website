import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyD0OJoVYvtmo6nslhWPMVJlIjbuC7ZzXlg',
  authDomain: 'devops-creative.firebaseapp.com',
  projectId: 'devops-creative',
  storageBucket: 'devops-creative.firebasestorage.app',
  messagingSenderId: '879946527663',
  appId: '1:879946527663:web:be2a26eaa2a630d4ccb55a',
  measurementId: 'G-XK6NCVSB88',
};

export const app = initializeApp(firebaseConfig);

export let analytics: Analytics | null = null;

if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    })
    .catch(() => {
      // Ignore analytics initialization errors in unsupported environments
    });
}
