import axios from 'axios';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export const uploadToCloudinaryAndFirebase = async (file, title, category) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "YOUR_UNSIGNED_PRESET"); // Cloudinary settings mein 'Unsigned' preset banayein

  try {
    // 1. Cloudinary par upload karein
    const res = await axios.post(
      "https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/upload", 
      formData
    );
    const fileUrl = res.data.secure_url;

    // 2. Firebase Firestore mein detail save karein
    await addDoc(collection(db, "resources"), {
      title,
      category,
      fileUrl,
      createdAt: serverTimestamp(),
    });

    return { success: true };
  } catch (error) {
    console.error("Upload Error:", error);
    return { success: false };
  }
};