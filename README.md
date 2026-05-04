# ITGELIIN GAL | Итгэлийн Гал

Монголын Христэд итгэгчдийн нэгдсэн мэдээ мэдээллийн портал.

## Deployment Instructions

### Vercel Deployment

1. **Push to GitHub**: First, push your current code to a GitHub, GitLab, or Bitbucket repository.
2. **Import to Vercel**: Go to [Vercel](https://vercel.com), click "Add New" -> "Project", and import your repository.
3. **Set Environment Variables**: In the Vercel project settings, add the following environment variables from your Firebase Project:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
4. **Deploy**: Click "Deploy". Vercel will automatically build and host your Next.js app.

### Firebase App Hosting (Alternative)

This project is also configured for Firebase App Hosting via `apphosting.yaml`.
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Navigate to "Build" -> "App Hosting".
3. Connect your GitHub repository and follow the setup wizard.

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:9002` to see the app.
