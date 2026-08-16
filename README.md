# Hamza Mukaty — Site

React + Vite + Tailwind. Built to deploy on Vercel with hamzamukaty.com.

## 1. Run locally (optional)

```
npm install
npm run dev
```

## 2. Before you publish — 2 things to edit

**A. Pricing** — `src/components/Pricing.jsx`
The three prices ($600 / $900 / Custom quote) are placeholders. Edit the `TIERS`
array at the top of the file to whatever you actually want to charge.

**B. Contact form** — `src/components/Contact.jsx`
The form uses Web3Forms (free, no backend required):
1. Go to https://web3forms.com
2. Enter hamzamukaty11@gmail.com and get your free Access Key (email confirmation, ~30 seconds)
3. Open `src/components/Contact.jsx`
4. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with the key you got
Until you do this, the form will fall back to showing your email address instead of submitting.

## 3. Push to GitHub

```
git init
git add .
git commit -m "Initial site"
git branch -M main
git remote add origin <your-new-empty-github-repo-url>
git push -u origin main
```

(You can also skip Git entirely and drag-and-drop this folder into Vercel's
dashboard — see step 4.)

## 4. Deploy on Vercel

1. Go to vercel.com → **Add New Project**
2. Import the GitHub repo (or drag-and-drop this folder if you skipped Git)
3. Vercel auto-detects Vite — framework preset: **Vite**, build command:
   `npm run build`, output directory: `dist`. Leave defaults, click **Deploy**.
4. Once deployed, go to your project → **Settings → Domains**
5. Add `hamzamukaty.com` and `www.hamzamukaty.com`
6. Vercel will show you DNS records (usually an A record for the root domain
   and a CNAME for `www`) — add those exact records at wherever you bought
   the domain
7. DNS can take a few minutes to a few hours to propagate. Vercel will show
   a green checkmark once it's live.

## Structure

```
src/
  components/
    Nav.jsx        top navigation
    Hero.jsx        headline + phone demo
    PhoneDemo.jsx    animated WhatsApp-notification mockup (signature visual)
    Marquee.jsx      scrolling credentials strip
    Services.jsx     3 service modules
    CaseStudy.jsx    Book Vogue / Booksdeals.pk case study
    Pricing.jsx      3 pricing tiers  <- edit prices here
    FAQ.jsx          accordion FAQ
    Contact.jsx      contact form      <- add Web3Forms key here
    Footer.jsx
  App.jsx
  index.css
```

All copy is editable directly in each component file — it's plain JSX/text,
no CMS involved.
