import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

// Initialize Firebase Admin SDK
function initFirebaseAdmin() {
  const apps = getApps();

  if (!apps.length) {
    initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        // Replace newlines in the private key
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      }),
    });
  }

  return {
    auth: getAuth(),
    db: getFirestore(),
  };
}

// Initialize on first use, so that building the app does not need the credentials
function lazy<T extends object>(getService: () => T): T {
  return new Proxy({} as T, {
    get(_target, prop) {
      const service = getService();
      const value = Reflect.get(service, prop, service);
      return typeof value === "function" ? value.bind(service) : value;
    },
  });
}

export const auth: Auth = lazy(() => initFirebaseAdmin().auth);
export const db: Firestore = lazy(() => initFirebaseAdmin().db);
