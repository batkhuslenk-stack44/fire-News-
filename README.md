# ITGELIIN GAL | Итгэлийн Гал

Монголын Христэд итгэгчдийн нэгдсэн мэдээ мэдээллийн портал.

## GitHub-д холбох заавар (Deployment Guide)

Би (AI) таны өмнөөс шууд GitHub репозитор үүсгэж чадахгүй тул та дараах алхмуудыг өөрөө хийгээрэй:

1.  **GitHub дээр шинэ репозитор үүсгэх**: [github.com/new](https://github.com/new) руу орж "itgeliin-gal" нэртэй хоосон репозитор үүсгэнэ үү.
2.  **Кодоо холбох (Терминал дээр)**:
    ```bash
    git init
    git add .
    git commit -m "Initial commit from Firebase Studio"
    git branch -M main
    git remote add origin https://github.com/ТАНЫ_ХЭРЭГЛЭГЧИЙН_НЭР/itgeliin-gal.git
    git push -u origin main
    ```

## Vercel Deployment

GitHub-д кодоо оруулсны дараа Vercel-тэй холбохдоо:

1. **Import to Vercel**: [Vercel](https://vercel.com) руу орж "Add New Project" дээр дараад GitHub репозитороо сонгоно.
2. **Environment Variables**: Firebase-ийн тохиргоог (Project Settings > General хэсгээс) Vercel-ийн "Environment Variables" хэсэгт заавал нэмэх шаардлагатай:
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

Visit `http://localhost:9002` to see the app.
