# AutoMaster V4.4 — location-first prototype

This is a static GitHub Pages demo, with no production users, orders, personal data or backend.

- The request feed includes 240 fictional records across five demonstration cities. It loads 20 records at a time (scroll plus explicit fallback button). City filtering is strict; radius uses great-circle distance when a point or known district center is selected; city-only uses chronological order. Distances are approximate straight-line distances, not travel distance.
- Location selection is shared by the home, local catalog, open requests, and registration/profile/publication previews. Manual city/district/street remains possible without a map. Unknown cities have an honest empty state. A manually typed street is not geocoded.
- Location choices and bookmarks are stored on the current browser using localStorage. Private-client public cards omit exact street and coordinates. Form previews are not submissions.
- Map: the demo has a small, on-demand OpenStreetMap raster map with attribution and external Yandex Maps link. No tile prefetch, no automatic geolocation. OSM public tile service is only for the lightweight prototype; for production choose a licensed map provider.
- To use Yandex Maps inside the site, obtain a JavaScript API 2.1 key under the intended commercial usage terms, restrict it to the deployed domain, insert it into `YANDEX_MAP_KEY` in `local-feed.js`, verify the API, and bump its version query on all screens. The adapter handles map clicks and markers; address search/reverse geocoding and production persistence need separate implementation and appropriate API entitlement. No key is included.
- Production: replace fictional rows with a server-side spatial index (city/coordinates, radius filtering, cursor pagination, access controls). Never expose a private person's exact address in the feed. Keep public workshop addresses separate from private user locations.

## V4.6 — attachments and icon metadata

- Request cards use category-specific icons and compact vehicle silhouettes. Images are never filled in automatically based on model or job type.
- Sparse, explicitly marked demo attachments exercise the same UI as optional user photos: one compact thumbnail in the feed, a +N badge for additional photos and the complete gallery in the request detail.
- A draft with uploaded photos shows both the feed-card presentation and all four selected photos in a local preview. It is not a public submission. Catalog cards use service icons instead of stock images; ratings remain visible.
