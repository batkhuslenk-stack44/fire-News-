# ITGELIIN GAL | Итгэлийн Гал

Монголын Христэд итгэгчдийн нэгдсэн мэдээ мэдээллийн портал.

## GitHub-д Access Token ашиглан оруулах заавар

Та өөрийн GitHub Access Token-ийг ашиглан кодоо оруулахын тулд терминал дээр дараах тушаалуудыг ажиллуулна уу:

1. **Git-ийг эхлүүлэх болон кодоо бэлдэх:**
```bash
git init
git add .
git commit -m "Initial commit from Firebase Studio"
git branch -M main
```

2. **Access Token-ийг ашиглан Remote-оо холбох:**
Доорх `<YOUR_TOKEN>` хэсэгт өөрийн GitHub-аас авсан Access Token-оо орлуулан бичээрэй:
```bash
git remote add origin https://<YOUR_TOKEN>@github.com/batkhuslenk-stack44/fire-News-.git
```

3. **Кодоо Push хийх:**
```bash
git push -u origin main
```

## Vercel Deployment

GitHub-д кодоо оруулсны дараа Vercel-тэй холбохдоо:

1. **Import to Vercel**: [Vercel](https://vercel.com) руу орж "Add New Project" дээр дараад GitHub репозитороо сонгоно.
2. **Environment Variables**: Firebase-ийн тохиргоог Vercel-ийн "Environment Variables" хэсэгт заавал нэмэх шаардлагатай (Firebase Console-оос авна):
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`

## Local Development

```bash
npm install
npm run dev
```
