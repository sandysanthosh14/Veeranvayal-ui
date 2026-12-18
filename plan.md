# VEERAN VAYAL – Build Plan

**OUR VILLAGE – OUR PRIDE / நம்ம ஊர் – நம்ம பெருமை**

A static demo website for the village. This file is the instruction set for the agent that builds it: work through the phases in section 11, in order, and tick each box only after checking it in the browser.

---

## 1. Goal and rules

Show the village's income, expenses, bills, leases, temples, meetings, notices, photos and reports openly and simply.

**The admin is about 60 years old and not used to software.** When two options are possible, choose the one that person will understand without help.

Rules:

- Frontend only. No backend, database, API, real authentication or payment gateway.
- Everything runs on sample data, saved in the browser's `localStorage`.
- Every page, link, form, search and filter must really work. No "coming soon" pages.
- Build only what is in this plan.
- Sample data must be clearly marked as demo (section 5.3).

---

## 2. Technology

| Need | Use |
|---|---|
| App | React + Vite, JavaScript (no TypeScript) |
| Styling | Tailwind CSS |
| Pages | React Router, with `HashRouter` so refresh works on any static host |
| Icons | `lucide-react` |
| Tamil + English font | Noto Sans Tamil and Noto Serif Tamil, stored in the project |
| Charts | Plain CSS bars. No chart library |
| PDF | Browser print with a print stylesheet. No PDF library |

**Why print for PDF:** common JavaScript PDF libraries do not shape Tamil letters correctly. "Download PDF" opens the print window with a short hint: *"Printer-ல் 'Save as PDF' தேர்வு செய்யவும்"*.

---

## 3. Design

### Colours

| Name | Value | Use |
|---|---|---|
| Dark Green | `#14532D` | Header, sidebar, main buttons |
| Light Green | `#DCEFE0` | Selected items, soft backgrounds |
| Cream | `#FBF7EC` | Page background |
| White | `#FFFFFF` | Cards, forms, tables |
| Gold | `#B8892B` | Thin lines, small accents only; not for small text |
| Income green | `#15803D` | Varavu amounts, with `+` |
| Expense red | `#B91C1C` | Selavu amounts, with `−` |
| Text | `#1F2937` | All normal text |

### Sizes

- Body text 16px; labels 16px bold; page titles 24px; balance amounts 26px. Keep it compact and professional, not oversized.
- Buttons and inputs about **44px** high; main buttons full width on mobile, Edit/Delete pairs side by side.
- Buttons always have an icon **and** words, never an icon alone.
- Income and expense always differ by word and sign as well as colour.

### Layout

- Public page: top header, photo hero, then sections.
- After login on desktop: left sidebar with the 9 modules, always visible.
- After login on mobile: a large "☰ Menu" button opens the same 9 items. No nested menus.
- On mobile, wide tables become stacked cards. No sideways scrolling of the page.
- Village feel comes from the photos, cream background and a thin gold kolam-style line. Keep the rest plain.

### Words

Tamil first, with English below or beside it. Use everyday words.

| Tamil | English |
|---|---|
| வரவு | Income |
| செலவு | Expense |
| கையிருப்பு | Balance |
| ஆரம்ப இருப்பு | Opening Balance |
| புதிதாக சேர் | Add |
| திருத்து | Edit |
| பார் | View |
| நீக்கு | Delete |
| சேமி | Save |
| வேண்டாம் | Cancel |
| தேடு | Search |
| ரசீது படம் | Bill Photo |

Avoid "dashboard", "upload", "sync", "record ID" and similar words on screen. Write "படம் சேர் / Add Photo", not "Upload file".

---

## 4. Pages

### Routes

| Route | Page | Who |
|---|---|---|
| `/` | Public landing page | Everyone |
| `/login/admin`, `/login/village` | Login | Everyone |
| `/app/home` | 1. முகப்பு / Home | Logged in |
| `/app/committee` | 2. நிர்வாகிகள் / Committee | Logged in |
| `/app/accounts` | 3. வரவு செலவு / Income & Expense | Logged in |
| `/app/lease` | 4. குத்தகை / Lease | Logged in |
| `/app/temples`, `/app/temples/:id` | 5. கோவில் & திருவிழா / Temple & Festival | Logged in |
| `/app/meetings` | 6. கூட்டங்கள் / Meetings | Logged in |
| `/app/gallery` | 7. படங்கள் & வரைபடம் / Gallery & Map | Logged in |
| `/app/notices` | 8. அறிவிப்புகள் / Notice Board | Logged in |
| `/app/reports` | 9. அறிக்கைகள் / Reports | Logged in |

Unknown address → a friendly "Page not found" with a Home button. `/app/...` without login → login page.

### Login (demo only)

| Login | Username | Password | Can do |
|---|---|---|---|
| தலைவர் / President / Admin | `admin` | `admin123` | View, add, edit, delete |
| ஊர் மக்கள் / Village People | `village` | `village123` | View only |

- Show the demo username and password on each login page, with a "Fill for me" button.
- Show this notice there: **"Demo login only. Not secure. Do not use for real data."**
- Stay logged in after refresh. A clear "வெளியேறு / Logout" button is always visible.
- Village users must not see any Add, Edit or Delete button.

### Landing page (public)

Top to bottom:

1. Header: logo, name, both login buttons
2. Hero photo with village name and tagline
3. Total Income, Total Expenses, Available Balance
4. Next festival and next meeting
5. Latest 3 notices
6. Village introduction and history
7. Photos (6)
8. Committee
9. Important places, with the map link
10. Footer: demo note and a photo credits link

The figures come from the same data as the Accounts page, so they always match.

### Module 1 – Home

- **Both users:** the three totals, upcoming events, latest notices, introduction, history, photos.
- **Admin also sees, at the top:** big quick buttons — Add Income, Add Expense, Add Notice, Add Meeting — and the last 5 entries. This is the admin dashboard; there is no separate dashboard page.
- Admin can edit the introduction, history and opening balance here.

### Module 2 – Committee

Photo cards. Fields: Name, Photo, Position, Phone Number. Positions: President, Vice President, Secretary, Treasurer, Member, shown in that order.

### Module 3 – Varavu Selavu (most important)

**Top:** Opening Balance, Total Income, Total Expenses, Current Balance.

**Admin buttons:** large green "+ வரவு சேர் / Add Income" and large red "+ செலவு சேர் / Add Expense".

**Filters, only these:** search box; Year; All / Income / Expense.

**List:** newest first — date, category, person, amount, bill photo, actions.

| Field | Income | Expense |
|---|---|---|
| Date (today by default) | ✔ | ✔ |
| Category | ✔ | ✔ |
| Amount | ✔ | ✔ |
| Person | Received From | Paid To |
| Description | optional | optional |
| Photo | Receipt, optional | Bill, optional |

- Income categories: Family Tax, Donations, Lease Income, Temple Income, Other Income.
- Expense categories: Drinking Water, Street Lights, Road Maintenance, Temple Expenses, Festival Expenses, Public Works, Other Expenses.
- Show on the page: *"This website only records accounts. It does not collect or send money."*

### Module 4 – Kuthagai (Lease)

- Fields: Property Name, Person Who Took Lease, Lease Amount, Paid Amount, Start Date, End Date, Agreement Photo (optional).
- **Pending Amount is calculated**, never typed.
- Each property is a card with paid, pending and "Active" or "Ended". Opening it shows the details and the lease history (earlier leases of the same property).
- Sample properties: Big Pond, Small Pond, Village Shops, Public Land.

### Module 5 – Temple & Festival

- Temple list: Photo, Name, Description, Pooja Timings.
- Temple page: details, the temple's own income and expenses, then its festivals.
- Festival: Name, Date, Photos, its own income and expense entries with bill photos. Total Income, Total Expense and Remaining Balance are calculated.

### Module 6 – Meetings

Fields: Meeting Name, Date, Place, Description, Decisions Taken, Photo or Notice. Two sections: Upcoming and Previous, split automatically by date. Decisions are shown as a clear list. No attendance.

### Module 7 – Gallery & Map

- Two large tabs: Photos and Map.
- Photos: filter by Village, Temple, Festival, Development; grouped by year. Tap to see large.
- Photo fields: Photo, Title, Type, Year, Event (optional).
- Map: place cards with name, type, photo and an "Open in Google Maps" button. Admin can add, edit and delete places.

### Module 8 – Notice Board

Fields: Title, Type, Date, Description, Image (optional). Types: Festival, Meeting, Tax Reminder, Village News. Newest first.

### Module 9 – Reports

- One Year selector (a year, or All Years).
- Simple tables: year-wise income and expense with balance; category-wise expenses (with bars); temple-wise summary; festival-wise summary.
- Buttons: Print, Download PDF. The printout has the village name, year and date, without the menu and buttons.

---

## 5. Data

### 5.1 Shapes

All IDs are strings, dates are `YYYY-MM-DD`, amounts are whole rupees stored as numbers.

```js
villageInfo   { name, tagline, introduction, history, openingBalance, mapUrl }
committee     { id, name, photo, position, phone }
entries       { id, type: 'income' | 'expense', date, category, amount, person, description, photo }
leases        { id, propertyName, person, leaseAmount, paidAmount, startDate, endDate, photo }
temples       { id, name, photo, description, poojaTimings }
festivals     { id, templeId, name, date, photos: [] }
templeEntries { id, templeId, festivalId /* or null */, type, date, amount, person, description, photo }
meetings      { id, name, date, place, description, decisions, photo }
photos        { id, title, category, year, event, image }
places        { id, name, type, photo, mapUrl }
notices       { id, title, type, date, description, image }
```

### 5.2 Calculation rules

Put these in `src/utils/calculations.js` and use them everywhere. Never store a total.

- **Current Balance = Opening Balance + Total Income − Total Expenses.**
- For one year, opening balance = the village opening balance plus everything before that year. So one year's closing balance equals the next year's opening balance.
- Year means calendar year (January–December).
- Pending lease = Lease Amount − Paid Amount. Paid cannot be more than the lease amount.
- **Temple and festival accounts are separate.** They are never added to the village balance.
- Festival entries show under their festival. The temple-wise report has separate columns for the temple's own accounts and its festivals, so nothing is counted twice.
- Lease payments are not added to village income automatically. The lease form says: *"பணம் வந்ததும் வரவு பக்கத்திலும் சேர்க்கவும் / Also add this in Income"*.
- Format money as `₹1,25,000` with `Intl.NumberFormat('en-IN')`; dates as `15 Jan 2027`.

### 5.3 Sample data

| Data | How much |
|---|---|
| Village entries | About 40 across the last 2–3 years, every category used, about 10 with bill photos |
| Committee | 8 |
| Leases | 6: the 4 properties, with 2 older leases for history |
| Temples / festivals | 3 temples / 4 festivals, each with 5–8 entries |
| Meetings | 6, with 2 upcoming |
| Notices | 8, every type used |
| Gallery | About 16, every type used, at least 2 years |
| Places | 7 |

- Opening balance ₹1,50,000. Use realistic village amounts and keep the balance positive every year.
- Work out upcoming dates from today's date when the data is first loaded, so the demo never looks out of date (for example, the next Pongal).
- Use invented names, and phone numbers that cannot reach anyone, such as `00000 00001`.
- Do not present invented history as fact. Mark introduction, history and temple text **"மாதிரி தகவல் / Sample text"** until real text arrives.
- Show a small **"DEMO – மாதிரி தகவல்"** label on every page.

### 5.4 Saving

- First visit: copy the sample data into `localStorage`. After that, read and save there.
- All reading and writing goes through `src/utils/storage.js`. A future backend replaces that file.
- Catch "storage full" and show: *"இடம் இல்லை. சில படங்களை நீக்கவும் / No space left. Please delete some photos."* Never lose the typed form.
- The admin Home has a "Reset demo data" button, with confirmation.
- Show admin this note: *"Demo: information is saved only in this browser on this device. Others cannot see your changes, and clearing the browser erases them."*

---

## 6. Photos – the agent downloads these

The owner will not supply photos for the demo. The agent finds, downloads and places them before building the pages.

### Where from

Use **Wikimedia Commons** first. If nothing suits, use Pexels or Unsplash. Do not take images from Google Images, news sites, blogs or social media.

Accepted licences: CC0, Public Domain, CC BY, CC BY-SA, Pexels, Unsplash.

Commons search (no key needed):

```
https://commons.wikimedia.org/w/api.php?action=query&format=json
  &generator=search&gsrnamespace=6&gsrlimit=8
  &gsrsearch=<words> filetype:bitmap
  &prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1280
```

Download `thumburl`; licence and author are in `extmetadata`.

Found while testing this on 17 Dec 2026:

- Send one request at a time, at least 6 seconds apart. Faster requests got error 429.
- A busy server answers `cirrussearch-too-busy-error` with status 200, which looks like "0 results". Check for `error` in the reply, then wait and retry.
- Short searches work better: `Ayyanar temple`, `Vinayagar temple`, `Panchayat union school`.
- Some results are unrelated to the words. **Open and look at every photo before using it.**

### What to download

Save in `src/assets/photos/`.

| File | Photo | Search words |
|---|---|---|
| `hero.jpg` | Green paddy field, wide | paddy field Tamil Nadu |
| `village-1` to `village-4` | Street, houses, fields, hay drying | village Tamil Nadu / Drying Hay on Street in Tamil Nadu |
| `pond-big`, `pond-small` | Village ponds | village pond Tamil Nadu |
| `temple-amman` | Amman temple | Mariamman temple |
| `temple-ayyanar` | Ayyanar temple | Ayyanar temple |
| `temple-vinayagar` | Vinayagar temple | Vinayagar temple |
| `festival-pongal-1`, `-2` | Pongal pot, kolam | Pongal festival / kolam |
| `festival-temple-1`, `-2` | Temple festival, chariot | temple car Tamil Nadu |
| `school` | Village school | Panchayat union school |
| `hall` | Community hall | community hall Tamil Nadu |
| `shops` | Small village shops | village shop Tamil Nadu |
| `land` | Open public land | farm land Tamil Nadu |
| `dev-road`, `dev-water`, `dev-light` | Road, water tank, street light | village road / water tank / street light |
| `meeting` | Village gathering | gram sabha |

### Rules

- Prefer Tamil Nadu photos, landscape shape, at least 1200px wide, without watermarks.
- Resize to at most 1280px wide and about 250 KB each.
- Store files in the project. Do not link to images on other websites.
- Do not caption a photo as the real Veeran Vayal, and do not name the real temple or place as if it were in the village. Label the gallery **"மாதிரி படங்கள் / Sample photos"**.
- **Committee members:** use simple drawn avatars, never a real person's photo beside an invented name.
- **Bills, receipts, agreements and notices:** make simple images ourselves, clearly stamped **"DEMO / மாதிரி"**, with no real shop name or GST number. On bills, the amount must match the entry.
- **Logo:** draw a simple SVG of paddy and a temple gopuram in green and gold.
- If no suitable photo is found after a few tries, use a plain green illustration and list it for the owner.

Record every downloaded photo in `src/data/photoCredits.js`: file, title, author, licence, licence link and source page. Show them in the "Photo Credits" window opened from the footer. CC BY and CC BY-SA require this.

---

## 7. Forms and photos added by the admin

Every module works the same way, so the admin learns it once:

1. Press **Add** or **Edit** → a large form opens.
2. Fill in → press **Save**.
3. The message *"சேமிக்கப்பட்டது ✔ / Saved"* appears and the list updates.

- One column, Tamil + English labels, required fields marked **"கட்டாயம் / Required"**.
- Mistakes are explained beside the field in plain words: *"தொகையை எழுதவும் / Please enter the amount"*.
- Amounts must be more than zero. End date must be after start date.
- Closing a half-filled form asks first.
- Delete always asks, naming the item: *"இந்த பதிவை நீக்கவா? ₹5,000 – Street Lights"*, with "வேண்டாம் / No" and "நீக்கு / Yes, Delete".
- Deleting a temple or festival says that its accounts are deleted too, then deletes them.

Adding photos:

- One large "படம் சேர் / Add Photo" button, working with phone camera or gallery.
- Show a preview straight away, with Change and Remove.
- Shrink before saving to at most 1000px and about 120 KB as JPEG. `localStorage` holds only about 5 MB in total.
- Accept image files only, with a plain message for anything else.
- Tap any photo to see it large, with a big Close button.

---

## 8. Project structure

```
Veeranvayal-UI/
├─ index.html
├─ package.json
├─ plan.md
├─ README.md
└─ src/
   ├─ main.jsx
   ├─ App.jsx                 routes
   ├─ assets/                 logo.svg, photos/, bills/, avatars/, fonts/
   ├─ components/
   │  ├─ Header.jsx           Sidebar.jsx
   │  ├─ DashboardCard.jsx    DataTable.jsx     (cards on mobile)
   │  ├─ FormModal.jsx        FormField.jsx
   │  ├─ ImageUpload.jsx      ImageViewer.jsx
   │  ├─ Modal.jsx            ConfirmDialog.jsx
   │  ├─ SearchBar.jsx        Notification.jsx
   │  └─ EmptyState.jsx       BarList.jsx
   ├─ context/
   │  ├─ AuthContext.jsx      who is logged in, isAdmin
   │  └─ DataContext.jsx      all data; add, update, remove
   ├─ data/                   one sample file per collection, options.js, photoCredits.js
   ├─ layouts/                PublicLayout.jsx, AppLayout.jsx
   ├─ pages/                  one file per page in section 4
   ├─ styles/                 index.css, print.css
   └─ utils/                  calculations.js, format.js, storage.js, image.js
```

Sample data refers to project photos by a short key (such as `pond-big`), which is turned into the real file when shown. Saved file paths would break after the next build.

---

## 9. Not included

Online payment, member accounts, roles, attendance, SMS or WhatsApp sending, advanced charts, dark mode, a language switch, and any backend.

---

## 10. Needed from the owner

The demo can be built without these. They are needed before it becomes the real village site.

- [ ] Exact Google Maps link of Veeran Vayal, with taluk and district. Until then, the button opens a Google Maps search for the name; do not guess a location
- [ ] Real introduction and history
- [ ] Real committee names, photos and phone numbers, with each person's permission to show them publicly
- [ ] Real temple names, pooja timings and festivals
- [ ] Real village photos
- [ ] Opening balance and its date
- [ ] Calendar year, or April–March, for the accounts
- [ ] Should people's names in income and lease records be visible to everyone?

**Before using real data:** the demo login protects nothing, and each browser has its own copy of the data. A backend with a real login is needed first.

---

## 11. Build phases

### Phase 1 – Setup
- [ ] Vite React project, Tailwind, React Router, Lucide, fonts, colours
- [ ] Folder structure, routes, both layouts

### Phase 2 – Photos and sample data
- [ ] Download, check, resize and credit the photos (section 6)
- [ ] Make the logo, avatars and demo bills
- [ ] Write the sample data, storage and calculation files

### Phase 3 – Shared pieces
- [ ] All components in section 8
- [ ] Demo login, admin and village views, page protection

### Phase 4 – Varavu Selavu
- [ ] Add, edit, view, delete, bill photos, search, filters, totals
- [ ] Get this right first; the other modules copy its pattern

### Phase 5 – Other modules
- [ ] Committee, Notices, Meetings
- [ ] Kuthagai
- [ ] Temple & Festival
- [ ] Gallery & Map

### Phase 6 – Home, landing page, reports
- [ ] Home with admin quick buttons
- [ ] Public landing page
- [ ] Reports, print and PDF

### Phase 7 – Check and finish
- [ ] Everything in section 12
- [ ] `README.md`: how to run, demo logins, demo limits, how to put it online

---

## 12. Final checks

**Accounts**
- [ ] Adding ₹1,000 income raises the balance by ₹1,000 on Accounts, Home, Reports and the landing page
- [ ] Editing and deleting entries corrects every total
- [ ] Each year's closing balance equals the next year's opening balance
- [ ] Festival entries do not change the village balance

**Admin and village views**
- [ ] Add, edit, view and delete work in every module and remain after refresh
- [ ] Village login shows no Add, Edit or Delete button anywhere
- [ ] Opening `/app/...` without login goes to the login page

**Photos**
- [ ] A large phone photo can be added, previewed, saved and seen after refresh
- [ ] Full storage shows the plain message and keeps the form
- [ ] No broken images; every downloaded photo is in Photo Credits

**Screens**
- [ ] Checked at 360px, 768px and 1366px wide, with no sideways page scrolling
- [ ] Tamil text shows correctly on screen, in print and in the saved PDF
- [ ] Every menu item, button and link works, and the browser console has no errors
- [ ] `npm run build` succeeds and the built site works with `npm run preview`

**The main test**
- [ ] From Home, the admin can add an expense with a bill photo using only the words on screen, without help
