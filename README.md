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

## Алдаа засах (Divergent branches error)

Хэрэв `git pull` хийх үед "Need to specify how to reconcile divergent branches" гэсэн алдаа гарвал дараах тушаалыг ажиллуулаарай:

```bash
git config pull.rebase false  # merge хийхээр тохируулах
git pull origin main --no-rebase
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
