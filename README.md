# SIICVPRP — Official Institutional Website

Official static multilingual website for **Supragnopsyche Institute For Integral Consciousness Vedanta & Psychological Research & Publication (SIICVPRP)** — *Since 2020*.

## Pages

The website includes exactly four pages accessible via hash-based static navigation (`#home`, `#classes`, `#counselling`, `#kushakarni`), ensuring full compatibility with GitHub Pages repository subpaths:

1. **Home** — Institutional logo, full name, *Since 2020*, tagline, About Us, Vision, Mission, institutional pillars, Contact Us details, general enquiry Google Form link, and official social media links.
2. **Our Classes** — All 29 uploaded course and programme posters arranged in a responsive gallery (3 columns desktop / 2 tablet / 1 mobile) with category filtering, full-size poster preview lightbox, Google Form registration links, and language-specific WhatsApp enquiry links.
3. **Counselling Services** — Nine counselling categories in a balanced 3/2/1 responsive grid with a single primary WhatsApp contact action.
4. **Kushakarni** — Official Kushakarni emblem, three publication cards (*Hasi Khusi*, *Kushakarni*, *SIICVPRP Quarterly*), email writing submission link, WhatsApp order/enquiry actions, Book List link slot, dynamic publication catalogue PDF check, and Kushakarni social channels.

## Multilingual Support

- Supports **English (`EN`)**, **Bengali (`বাংলা`)**, and **Hindi (`हिन्दी`)**.
- English is the default language.
- Visitor language preference is stored in `localStorage` (`siicvprp_preferred_language`) and persists across navigation and page reloads.
- All translations live in a single file: `src/data/translations.ts`.
- Official names remain in English across all three languages: `Supragnopsyche Institute For Integral Consciousness Vedanta & Psychological Research & Publication`, `SIICVPRP`, `Wrick Shakya`, `Hasi Khusi`, `Kushakarni`, `SIICVPRP Quarterly`, and `Since 2020`.
- External Google Forms and documents do not change language automatically when the website language changes.

## Project Structure

- `index.html` — Entry HTML, metadata, favicon, and Google Fonts (`Playfair Display`, `Lato`, `Noto Sans Bengali`, `Noto Sans Devanagari`).
- `src/config/siteConfig.ts` — Official institutional details, links, WhatsApp URL builder, and asset paths.
- `src/data/translations.ts` — Complete central multilingual dictionary (`en`, `bn`, `hi`).
- `src/data/coursesData.ts` — Course and programme poster catalogue.
- `src/components/` — Shared `Header`, `Footer`, `FloatingWhatsApp`, and `BrandIcons`.
- `src/pages/` — `HomePage`, `ClassesPage`, `CounsellingPage`, and `KushakarniPage`.
- `public/assets/images/siicvprp-logo.png` — Original SIICVPRP institutional logo.
- `public/assets/images/kushakarni/` — Uploaded Kushakarni emblems.
- `public/assets/aistudio/` — Original uploaded course posters.
- `public/assets/documents/` — Location for the publication catalogue PDF.

## Maintenance Guide

### 1. Replacing the Original Logo
Replace the file at:
```
public/assets/images/siicvprp-logo.png
```
If you use a different filename (for example `siicvprp-logo.jpg`), update `SITE_CONFIG.assets.logo` in `src/config/siteConfig.ts`.

### 2. Managing Posters and Publication Covers
- Existing course posters are stored in `public/assets/aistudio/` and linked in `src/data/coursesData.ts`.
- Keep original poster proportions; the gallery uses `object-contain` so no text or logo is cropped.
- To update the Kushakarni emblem, replace `public/assets/images/kushakarni/kushakarni-logo.jpeg` or update `SITE_CONFIG.assets.kushakarniLogo` in `src/config/siteConfig.ts`.

### 3. Adding a New Course Poster
1. Copy the image file into `public/assets/aistudio/` (or `public/assets/images/courses/`).
2. Add an entry to the `COURSES_DATA` array in `src/data/coursesData.ts`:
   ```ts
   {
     id: 'unique-course-id',
     title: 'Course Title',
     meta: 'Class / Duration · Board',
     category: 'academic', // academic | mental-health | photography | cultural | adda
     image: './assets/images/courses/your-poster.jpg',
     alt: 'SIICVPRP poster for Course Title',
   }
   ```
3. WhatsApp enquiry messages will automatically include the course title and match the active website language.

### 4. Updating Translations
Edit `src/data/translations.ts` under the `en`, `bn`, and `hi` objects to revise headings, paragraphs, button labels, notices, or WhatsApp prefilled messages.

### 5. Adding the Publication Catalogue PDF & Book List Link
- **Catalogue PDF**: Upload the PDF to:
  ```
  public/assets/documents/SIICVPRP-Kushakarni-Catalogue.pdf
  ```
  The Kushakarni page automatically checks for this file. Once present, the **View / Download Catalogue** button appears automatically; until then, it displays *"Our publication catalogue will be available shortly."*
- **Book List Link**: Set `SITE_CONFIG.bookListUrl` in `src/config/siteConfig.ts` to the public viewer URL of your Google Doc/Drive document. While empty, visitors see a polite temporary notice.

### 6. Deploying to GitHub Pages
This project builds to a static site using relative paths (`base: './'` in `vite.config.ts`).

1. Install dependencies and build:
   ```bash
   npm install
   npm run build
   ```
2. Publish the generated `dist/` folder to GitHub Pages (via GitHub Actions or the `gh-pages` branch).
3. In your GitHub repository, open **Settings → Pages**, choose your deployment source (`GitHub Actions` or `gh-pages` branch), and save.

## Contact

- **Official Email:** `siicvprp@gmail.com`
- **Contact Number:** `033-2669-1048`
- **WhatsApp:** `+91 8961426974`
- **Address:** Jhorehat Rajbanshi Para, Jhorehat, Andul, Howrah – 711302, West Bengal, India.
