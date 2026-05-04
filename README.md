# ITGELIIN GAL | Итгэлийн Гал

Монголын Христэд итгэгчдийн нэгдсэн мэдээ мэдээллийн портал.

## GitHub-д оруулах заавар

Та өөрийн төслийн хавтас дотор (терминал дээр) дараах тушаалуудыг дарааллын дагуу ажиллуулна уу:

```bash
# Git-ийг эхлүүлэх
git init

# Файлуудыг бэлтгэх
git add .

# Эхний commit хийх
git commit -m "Initial commit from Firebase Studio"

# Main салбарыг сонгох
git branch -M main

# Таны GitHub репозиторыг холбох
git remote add origin https://github.com/batkhuslenk-stack44/fire-News-.git

# Кодоо push хийж оруулах
git push -u origin main
```

## Vercel Deployment

GitHub-д кодоо оруулсны дараа Vercel-тэй холбохдоо:

1. **Import to Vercel**: [Vercel](https://vercel.com) руу орж "Add New Project" дээр дараад GitHub репозитороо сонгоно.
2. **Environment Variables**: Firebase-ийн тохиргоог Vercel-ийн "Environment Variables" хэсэгт заавал нэмэх шаардлагатай:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`: `AIzaSyBaL5Hn6_S2jDhRKWB_vzH74up4E1TAe50`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`: `studio-1592694231-d0dfa.firebaseapp.com`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`: `studio-1592694231-d0dfa`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`: `studio-1592694231-d0dfa.appspot.com`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`: `838399823637`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`: `1:838399823637:web:98d31523c96a71cea9a31c`

## Local Development

```bash
npm install
npm run dev
```
