# Run for Coffee — Netlify Deploy Guide

## 📁 File Structure
```
project/
├── index.html                    ← Frontend
├── netlify.toml                  ← Netlify config
├── netlify/
│   └── functions/
│       └── notify.js             ← Email notification function
└── README.md
```

---

## 🚀 Steps to Deploy

### 1. Resend Account හදාගන්න
1. [resend.com](https://resend.com) ගිහිල්ලා free account හදාගන්න
2. ඔයාගේ domain එක verify කරන්න (නැත්නම් `onboarding@resend.dev` from address use කරන්න testing ලා)
3. **API Keys** section ලා new key එකක් create කරන්න → copy කරගන්න

### 2. Netlify ලා Deploy කරන්න
1. [netlify.com](https://netlify.com) ගිහිල්ලා account හදාගන්න
2. **"Add new site → Deploy manually"** → මේ `project/` folder එක drag & drop කරන්න
   - නැත්නම් GitHub repo ලා push කරලා connect කරන්න

### 3. Environment Variables Set කරන්න
Netlify Dashboard → **Site Settings → Environment Variables** → Add:

| Key | Value |
|-----|-------|
| `RESEND_API_KEY` | `re_xxxxxxxxxxxx` ← ඔයාගේ key |
| `ADMIN_EMAIL` | `you@gmail.com` ← notification යන email |
| `FROM_EMAIL` | `noreply@yourdomain.com` ← verified domain |

> ⚠️ **`FROM_EMAIL`**: Resend ලා domain verify නොකළොත් `onboarding@resend.dev` දාන්න (testing only)

### 4. Redeploy
Environment variables add කළාට පස්සේ Netlify ලා **"Trigger deploy"** click කරන්න.

---

## ✅ Test කරන්න
Site ලා ගිහිල්ලා "Join Now" click කරලා register form fill කරන්න.
ඔයාගේ `ADMIN_EMAIL` ලා notification email එකක් එනවා! ☕
