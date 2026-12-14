# Safe Crossing Al Dhafra: setup and test

## 1. Put it online (needed for phone location)
1. Put `index.html` alone in a new folder.
2. Open https://app.netlify.com/drop, sign in with a free account, and drag the folder in.
3. Open the https link on your phone and allow location.

## 2. Share reports between phones (about 10 minutes, do this before testing)
1. Create a new empty Google Sheet.
2. Extensions > Apps Script. Delete what is there, paste `google-sheet-script.gs`, save.
3. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Deploy and approve.
4. Copy the link ending in `/exec`.
5. In `index.html`, find `const SHEET_URL = "";` and paste the link between the quotes.
6. Drag the folder to Netlify again (same site, Deploys tab).

Anyone who has the link can send and read reports, which is fine for a prototype. Do not put names or phone numbers in notes.

## Google Maps (optional)
1. Open https://mapsplatform.google.com/maps-demo-key/ and get a Maps Demo Key with your Google account. No card is needed.
2. In `index.html`, find `const GOOGLE_KEY = "";` and paste the key between the quotes.
3. Upload the file again.

The demo key is for prototyping and testing and has daily limits. A key in a public web page is visible to others, so restrict it to your site's address if your Google console allows it. Without a key, the app uses OpenStreetMap.

## 3. Test with 2 real people (Milestone 3, due 15 Dec 23:59)
Ask each person, without helping them:
1. Report an animal (use "Choose the place on the map" if not on the road).
2. Find the worst place on the map.
3. Turn on driver alerts.

Then write down:

| Question | Tester 1 | Tester 2 |
|---|---|---|
| Date and time |  |  |
| Lives or drives in Al Dhafra? |  |  |
| Could report without help? |  |  |
| What was confusing? |  |  |
| Would you use it? Why? |  |  |
| What did we change after this? |  |  |

Keep screenshots, and ask permission before using names or photos.
Delete test rows from the Sheet afterwards so they are not counted as real sightings.

## Honest limits
- Alerts work only while the page is open and the screen is on.
- Reports come from people, so quiet roads may look safe only because nobody reported.
- No photos yet, and reports are not verified.
- Sample data is for demonstration only and is labelled in the app.

## Phase 2
Solar warning posts and digital sign boards at the worst places, after permission from road authorities.
