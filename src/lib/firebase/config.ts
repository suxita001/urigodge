/**
 * Firebase web config of the urigod project. It is public by design: what anyone can read or write
 * is decided by the Security Rules in /firebase/firestore.rules, not by hiding these values.
 */
export const firebaseConfig = {
  apiKey: 'AIzaSyCFWrceDRcQVQU8YiNZCDVSJzQcc67mbB4',
  authDomain: 'urigodge-90c46.firebaseapp.com',
  projectId: 'urigodge-90c46',
  storageBucket: 'urigodge-90c46.firebasestorage.app',
  messagingSenderId: '890108318550',
  appId: '1:890108318550:web:f69557edfd680ead977cf7',
}

/** Restaurant photos are uploaded to Cloudinary with an unsigned preset (it only allows uploads). */
export const cloudinary = {
  cloudName: 'wkqchz1o',
  uploadPreset: 'urigod_unsigned',
}
