# Swarupa Kumari — Portfolio

Personal portfolio of **Swarupa Kumari**, Full-Stack Developer (AI Systems & Automation).

Built with Next.js 16 (App Router), React 19 and Tailwind CSS v4.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production check:

```bash
npm run build
npm start
```

## Editing content

All content lives in `utils/data/`:

| File | What it holds |
| --- | --- |
| `personal-data.js` | Name, headline, intro, availability line, email, phone, social links, resume path, photo, navbar avatar |
| `experience.js` | Experience timeline |
| `projects-data.js` | Independent projects (`personalProjects`, with the "View details" content) and one anonymised company card (`companyWork`). Keep company product names, logos and internal details out of it. Set `code` / `demo` to show GitHub and Live Demo buttons |
| `skills.js` | Capability groups and foundations |
| `educations.js` | Education, achievements, certifications (shown inside Capabilities) |
| `recommendations.js` | LinkedIn recommendations, word for word. Display order is array order; instructions are at the top of the file |

Empty links are hidden automatically, so nothing on the site points to a missing page.

### Resume

Put your PDF at `public/resume/Swarupa_Kumari_Resume.pdf`. Every "Download resume" button links to it.

### Photo (optional)

The hero portrait is `public/photo.jpg` (4:5, about 960×1200). Replace that file to change it; if it is missing, an "SK" placeholder is shown.

## Contact form

The form works without setup: when no mail service is configured, it opens the visitor's email app with the message pre-filled.

To receive messages directly, copy `.env.example` to `.env.local` and set either:

- `EMAIL_ADDRESS` + `GMAIL_PASSKEY` (a Gmail [app password](https://support.google.com/accounts/answer/185833)), or
- `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. The defaults (Next.js, `npm run build`) work as is.
3. Optionally add the environment variables from `.env.example` under **Settings → Environment Variables**.
4. Deploy. The share-preview image and site URL are set up automatically.
