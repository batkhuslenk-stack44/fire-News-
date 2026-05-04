import fs from 'fs';
import path from 'path';

const uploadTest = async () => {
  const cloudName = 'dtpelsmic';
  const uploadPreset = 'ml_default1';
  
  try {
    // 1. Create a dummy text file to act as an image (Cloudinary accepts raw files or we can fetch a real image)
    const dummyImageUrl = 'https://picsum.photos/200';
    console.log('[Test] Fetching dummy image...');
    const imageRes = await fetch(dummyImageUrl);
    const blob = await imageRes.blob();
    
    const formData = new FormData();
    formData.append('file', blob, 'test-image.jpg');
    formData.append('upload_preset', uploadPreset);

    console.log('[Test] Uploading to Cloudinary...');
    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
        const err = await response.json();
        throw new Error(`Cloudinary error: ${JSON.stringify(err)}`);
    }
    
    const data = await response.json();
    console.log('✅ Зураг Cloudinary руу амжилттай хуулагдлаа!');
    console.log('🔗 URL:', data.secure_url);
    
  } catch (error) {
    console.error('❌ Зураг хуулах үед алдаа гарлаа:', error);
  }
};

uploadTest();
