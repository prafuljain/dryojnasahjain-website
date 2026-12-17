# dryojnasahjain.me

Website of Dr. Yojna Sah Jain — author, poetess, speaker.

This repo is a static copy of the former WordPress site (hosted on EasyWP until Dec 2026), served for free by **GitHub Pages** from the `gh-pages` branch.

## How it works

| Part | What | Cost |
|---|---|---|
| Hosting | GitHub Pages, public repo, branch `gh-pages`, root `/` | Free |
| Domain | `dryojnasahjain.me`, registered and DNS at GoDaddy | Domain renewal only |
| HTTPS | Certificate issued automatically by GitHub Pages | Free |
| Contact forms | [Web3Forms](https://web3forms.com), see [Contact form](#contact-form) | Free (250 messages/month) |

GitHub Pages limits (soft): 1 GB site size (currently ~25 MB), 100 GB bandwidth/month.

## Site structure

| URL | File | Old WordPress URL |
|---|---|---|
| `/` | `index.html` | `/?page_id=11` |
| `/about/` | `about/index.html` | `/?page_id=252` |
| `/books/` | `books/index.html` | `/?page_id=189` |
| `/gallery/` | `gallery/index.html` | `/?page_id=285` |
| `/speaking/` | `speaking/index.html` | `/?page_id=257` |
| `/pp/` | `pp/index.html` | `/?page_id=372` — **the real Podcast page** (menu "Podcast" links here) |
| `/poetry/` | `poetry/index.html` | `/?page_id=438` |
| `/home1/` | `home1/index.html` | `/?page_id=227` — old draft, not linked anywhere |
| `/podcast/` | `podcast/index.html` | `/?page_id=267` — old draft Podcast page, not linked anywhere |
| `/speaker/` | `speaker/index.html` | AI keynote speaker page, copy of `speaker.dryojnasahjain.me` (Lovable) — **in testing, not linked yet** |

- Images: `wp-content/uploads/` (all WebP, max 2560 px, metadata stripped).
- Theme/plugin CSS and JS: `wp-content/themes/`, `wp-content/plugins/`, `wp-includes/` (copied from WordPress, don't edit).
- `CNAME`: tells GitHub Pages the custom domain. Don't delete.
- `.nojekyll`: stops GitHub from processing the files. Don't delete.
- Icons: `favicon.svg` (navy "Y·J", from the speaker site), `favicon.ico` (16/32/48 px fallback), `apple-touch-icon.png` (180 px, iPhone home screen).
- `assets/site.css`: our own CSS fixes on top of the theme (loaded on every page).
- Menus: each page has the menu twice (desktop `ul#ast-hf-menu-1` and the mobile menu). Change both when editing the menu.
- Old `?page_id=N` links are redirected to the new URLs by a small script at the top of `index.html`.

## Editing the site

1. Edit the page's `index.html` (text is plain HTML inside the Elementor markup).
2. New images: convert to WebP first, e.g. `cwebp -q 80 -metadata none photo.jpg -o photo.webp`, and put them in `wp-content/uploads/<year>/<month>/`.
3. Commit and push to `gh-pages`. GitHub Pages redeploys in about a minute.

Preview locally before pushing:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
# open http://localhost:8765
```

Small text fixes can also be made directly in the GitHub web editor.

## Speaker page (`/speaker/`)

A plain-HTML copy of the Lovable app at `speaker.dryojnasahjain.me`, rebuilt from its rendered page.

- `speaker/index.html`: the page. Text is plain HTML; styling uses the app's compiled Tailwind CSS classes.
- `speaker/speaker.css`: the app's compiled Tailwind stylesheet (only contains classes the page already used — a new Tailwind class will not work unless it's already in this file).
- `speaker/speaker.js`: header style on scroll, mobile menu, Privacy/Terms panels, contact form (Web3Forms, same key as the main site); tested end to end Dec 17, 2026.
- `speaker/img/`: all images, downloaded from Lovable and GoHighLevel's CDN and converted to WebP.
- The intro video is the YouTube "Speaker Reel V2" (channel @Dr.YojnaJain), embedded via `youtube-nocookie.com`. To change it, replace the video ID `CJtdhtaBSeU` in `speaker/index.html`.

## Contact form

The contact forms (Home, Gallery, Poetry, Podcast, Speaking) are handled by `assets/contact.js`, which sends messages to Web3Forms. Web3Forms emails them to the inbox registered with the access key.

- The access key in `assets/contact.js` is public by design: it can only send to that one inbox.
- Web3Forms only accepts submissions from real browsers; `curl` and headless browsers are blocked (free plan). Test by hand in a normal browser.
- To change the receiving inbox, create a new form in the Web3Forms dashboard and replace the key.

## Backups

The full EasyWP backup (WordPress files + database, Dec 16, 2026) is kept **offline by the site owner, not in this repo**. It contains `wp-config.php` with database credentials, so it must never be committed here.

## Go-live checklist

- [x] Static snapshot of all 9 pages + assets
- [x] Images converted to WebP (241 MB → 16 MB)
- [x] Favicon
- [x] Contact forms working via Web3Forms (tested end to end, Dec 16, 2026)
- [x] Placeholder contact details (fake email/phone) removed from Speaking and home1
- [x] Redirect old `?page_id=` links to new URLs
- [x] Mobile menu: fixed "Gallary" typo, menu now matches desktop (drafts removed), menu no longer covered by the slider dots
- [x] EasyWP backup downloaded
- [ ] Copy EasyWP backup to a second location (cloud drive or external disk)
- [x] Remove old commits containing original photos with GPS metadata (repo recreated Dec 16, 2026)
- [x] GoDaddy DNS (done Dec 16, 2026): `@` → four `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` → `CNAME prafuljain.github.io` (delete the old `A` records for `@` and `www` first)
- [x] **Enforce HTTPS** on (certificate auto-renewed by GitHub; first one valid to Mar 16, 2027)
- [x] All pages load over `https://dryojnasahjain.me` (checked Dec 16, 2026)
- [ ] Check every page on a phone
- [ ] Turn off EasyWP auto-renew, then cancel EasyWP (target: by Dec 22, 2026)
- [ ] Web3Forms: restrict the form to domain `dryojnasahjain.me`

## Backlog

- [ ] GitHub settings → Emails: turn on "Keep my email addresses private" so commits GitHub makes itself (e.g. changing the custom domain) don't show a personal email.

- [ ] **Speaker page go-live** (`/speaker/` is tested: layout, mobile menu, YouTube video, contact form — Dec 17, 2026). Plan (option A, chosen over GoDaddy forwarding because that has no reliable HTTPS):
  - [ ] Create public repo `prafuljain/speaker-redirect`: one-page redirect to `https://dryojnasahjain.me/speaker/` (keeping `#contact`-style links), `CNAME` = `speaker.dryojnasahjain.me`, GitHub Pages on.
  - [ ] GoDaddy DNS: delete the `A` record `speaker` → `185.158.133.1` (Lovable); add `CNAME` `speaker` → `prafuljain.github.io`.
  - [ ] After DNS switches: check the redirect, turn on Enforce HTTPS for the redirect repo.
  - [ ] Point the Speaking page's "Book a Speaking Engagement" button from `https://speaker.dryojnasahjain.me/` to `/speaker/`.
  - [ ] Link `/speaker/` from the main site (e.g. menu or Speaking page) if wanted.
  - [ ] Lovable: remove the custom domain from the project, then cancel the plan if paid.
- [x] Speaker intro video moved from a private Google Drive file to YouTube (Dec 17, 2026).
- [ ] **Add correct contact details** to the Speaking page (and home1) — the old "Contact Information" block had a placeholder email and a dummy phone number, so it was removed. Add real details, or a link to the contact form. The speaker page already has real ones (phone, LinkedIn, email) that could be reused.
- [ ] Decide whether to delete the unlinked draft pages `/home1/` and `/podcast/` (old WordPress drafts; `/pp/` is the real Podcast page and must stay).
- [ ] Higher-resolution icon for phone home screens (`apple-touch-icon`, 180×180) if a larger logo exists.
- [ ] Archive the old, unused Next.js template repo (`dryojnasahjain/dryojnawebsite`).
- [ ] Optional: register the site in Google Search Console so Google picks up the new URLs faster.
