import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBaL5Hn6_S2jDhRKWB_vzH74up4E1TAe50",
  authDomain: "studio-1592694231-d0dfa.firebaseapp.com",
  projectId: "studio-1592694231-d0dfa",
  storageBucket: "studio-1592694231-d0dfa.firebasestorage.app",
  messagingSenderId: "838399823637",
  appId: "1:838399823637:web:98d31523c96a71cea9a31c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const testFirestore = async () => {
  try {
    console.log('[Test] Нэвтрэхгүйгээр Firestore руу мэдээ нэмэхийг оролдож байна...');
    const docRef = await addDoc(collection(db, 'news'), {
      title: "Тест мэдээ - Системээс автоматаар",
      excerpt: "Энэ бол холболт шалгах зорилгоор оруулсан тест мэдээ юм.",
      content: "Амжилттай холбогдсон эсэхийг шалгаж байна.",
      category: "Тест",
      imageUrl: "https://res.cloudinary.com/dtpelsmic/image/upload/v1777867410/xklkprbdm2moke5nlhgy.jpg",
      date: new Date().toLocaleDateString('mn-MN'),
      createdAt: serverTimestamp()
    });
    console.log('✅ Firestore руу амжилттай нэмэгдлээ! ID:', docRef.id);
  } catch (error) {
    console.error('❌ Firestore руу нэмэх үед алдаа гарлаа:', error.message);
    if (error.code === 'permission-denied') {
        console.error('Шалтгаан: Firebase Rules дээр нэвтэрсэн эсвэл Admin байхыг шаардаж байгаа тул зөвхөн вебээсээ (админаар нэвтэрч) оруулах боломжтой байна.');
    }
  }
};

testFirestore();
