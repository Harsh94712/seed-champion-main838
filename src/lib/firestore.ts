import { collection, doc, setDoc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { db, auth } from './firebase';

export const createUser = async (userData: { email: string; name: string; password: string }) => {
  const userCredential = await createUserWithEmailAndPassword(auth, userData.email, userData.password);
  const userRef = doc(db, 'users', userCredential.user.uid);
  await setDoc(userRef, {
    email: userData.email,
    name: userData.name,
    createdAt: new Date(),
  });
  return userCredential.user;
};

export const loginUser = async (email: string, password: string) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const userRef = doc(db, 'users', userCredential.user.uid);
  const userSnap = await getDoc(userRef);
  return userSnap.exists() ? userSnap.data() : null;
};

export const getUser = async (email: string) => {
  const userRef = doc(db, 'users', email);
  const userSnap = await getDoc(userRef);
  return userSnap.exists() ? userSnap.data() : null;
};

export const logoutUser = async () => {
  await signOut(auth);
};

// Generic functions for any collection
export const addDocument = async (collectionName: string, data: any) => {
  const docRef = doc(collection(db, collectionName));
  await setDoc(docRef, { ...data, createdAt: new Date() });
  return docRef.id;
};

export const getDocuments = async (collectionName: string) => {
  const querySnapshot = await getDocs(collection(db, collectionName));
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getUserDocuments = async (collectionName: string, userId: string) => {
  const q = query(collection(db, collectionName), where('userId', '==', userId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};