# Safe Crossing Al Dhafra | عبور آمن – الظفرة

Report animals killed or injured on Al Dhafra's roads, find the worst places and warn drivers.

**Tatweer Hackathon, Edition 2 · Track 1: Environment**

## The problem
Travelling between Liwa and other parts of Al Dhafra, we saw many small animals killed by vehicles. We found no published roadkill count for these roads in a quick search, so this app starts collecting that information.

## Features
- One-tap report with GPS location, or choose the place on the map
- Animal type, condition and a short note
- Hotspot map: 3 or more reports within 500 m
- Driver alert (sound, vibration, banner) within 1 km of a hotspot
- English and Arabic
- Keeps reports on the phone when there is no signal and sends them later (the page must already be open)
- Data download (CSV) for authorities
- Clearly labelled sample data for demonstration

## How it works
A single web page (HTML and JavaScript) using Google Maps when a key is added, otherwise Leaflet and OpenStreetMap. Reports can be shared between phones through a Google Sheet with a small Apps Script.

| File | Purpose |
|---|---|
| `index.html` | The app |
| `google-sheet-script.gs` | Saves and returns shared reports |
| `SETUP.md` | Setup and testing steps |

## Run it
Host `index.html` on any HTTPS site, such as GitHub Pages: repository **Settings > Pages > Deploy from a branch > main / root**. Without the Google Sheet link, reports stay on one phone. See [SETUP.md](SETUP.md) to share them.

### Quickest way, about 2 minutes (Netlify)
1. On your computer, make a new folder called `safe-crossing`.
2. Put the latest `index.html` inside it.
3. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and sign in with a free account.
4. Drag the folder onto the page.
5. Netlify shows a link starting with `https://`. Open that link, not the file.

Opening `index.html` directly from your computer blocks the street map (error 403).

## Current limits
- Early prototype. We have not measured any reduction in animal deaths.
- Reports are not verified, and there are no photos yet.
- Driver alerts work only while the page is open and the screen is on.
- Anyone with the Sheet script link can send reports. Do not enter personal details.
- Places with no reports are not necessarily safe.

## Safety
Only passengers should report while the vehicle is moving. Do not stop on the highway or touch animals.

## Phase 2 (planned, not built yet)
**Solar warning posts and digital sign boards** at the worst places found by the app. Warning the driver is the main action.

1. A solar panel and battery power a roadside post.
2. A motion or thermal sensor detects an animal near the road.
3. A radar sensor detects an approaching vehicle.
4. A flashing "Animal ahead, slow down" sign warns the driver.
5. The device records time, location and detection, with a photo if it has a camera.
6. A dashboard shows hotspots to the authorities.

**Tabletop prototype parts:** ESP32 or Arduino board, PIR motion sensor, distance sensor (standing in for radar), LED, buzzer and a small solar panel.

**Animal warning sound: an experiment only.** Evidence that sound and light devices save animals is weak. A [Tasmanian trial of a solar virtual fence](https://www.mdpi.com/2076-2615/9/10/752) found no significant reduction in roadkill for the main species studied. Those were different animals from ours, and a sudden noise might startle an animal into the road.

**Challenges:** a basic motion sensor cannot identify species and heat may trigger it falsely; equipment must survive sand and summer temperatures; installation needs road authority permission.

Also planned: photo reports and checking of reports.

## Credits
Maps by Google Maps Platform, or Leaflet with map data © OpenStreetMap contributors. Built with help from AI (Claude).
