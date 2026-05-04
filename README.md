# ITGELIIN GAL | Итгэлийн Гал

Монголын Христэд итгэгчдийн нэгдсэн мэдээ мэдээллийн портал.

## GitHub-д Access Token ашиглан оруулах заавар

Та өөрийн GitHub Access Token-ийг ашиглан кодоо оруулахын тулд терминал (Terminal) дээр дараах тушаалуудыг дарааллаар нь ажиллуулна уу:

1. **Git-ийг эхлүүлэх болон кодоо бэлдэх:**
```bash
git init
git add .
git commit -m "Initial commit from Firebase Studio"
git branch -M main
```

2. **Access Token-ийг ашиглан Remote-оо холбох:**
Доорх `<YOUR_TOKEN>` хэсэгт өөрийн GitHub-аас авсан Access Token-оо (PAT) орлуулан бичээрэй:
```bash
git remote add origin https://<YOUR_TOKEN>@github.com/batkhuslenk-stack44/fire-News-.git
```

3. **Кодоо Push хийх:**
```bash
git push -u origin main
```

## Алдаа засах (Divergent branches / Conflict error)

Хэрэв `git pull` эсвэл `git push` хийх үед "divergent branches" эсвэл "conflict" алдаа гарвал дараах тушаалуудыг ажиллуулаарай:

```bash
# 1. Нэгтгэх тохиргоог хийх
git config pull.rebase false

# 2. GitHub-аас өөрчлөлтийг татах
git pull origin main --no-rebase

# 3. Хэрэв конфликт гарсан бол бүх файлыг нэмэх
git add .

# 4. Commit хийж нэгтгэлийг дуусгах
git commit -m "Fix merge conflicts"

# 5. GitHub руу буцааж илгээх
git push origin main
```

Үүний дараа дахин `git push origin main` хийхэд асуудалгүй болно.

## Vercel Deployment

GitHub-д кодоо оруулсны дараа Vercel-тэй холбохдоо:

1. **Import to Vercel**: [Vercel](https://vercel.com) руу орж "Add New Project" дээр дараад GitHub репозитороо сонгоно.
2. **Environment Variables**: Firebase-ийн тохиргоог Vercel-ийн "Environment Variables" хэсэгт нэмнэ.

## Admin Panel нэвтрэх
1. `/login` хуудсаар нэвтэрнэ.
2. Firebase Console -> Firestore -> `users` цуглуулгаас өөрийн UID-тай документыг олж `isAdmin: true` болгоно.
3. `/admin` хаягаар орж мэдээ, дуу нэмэх боломжтой болно.

## Local Development
```bash
npm install
npm run dev
```
