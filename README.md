# Tropic Breeze responsive booking prototype

A dependency-free static prototype based on the approved Figma journey and the supplied Anteeo TMS API examples.

## Run locally

From this directory:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080/>.

Opening `index.html` directly also works in most browsers, but a local web server gives behaviour closer to online hosting.

## Share online

Upload the contents of this folder to any static host, including:

- GitHub Pages
- Netlify Drop
- Cloudflare Pages
- Azure Static Web Apps
- An ordinary web-server folder

No build command is required. The publish directory is the project root.

## Prototype routes

The prototype uses URL hashes, so individual screens can be shared:

- `#search`
- `#hotel-search`
- `#results`
- `#options`
- `#account`
- `#travellers`
- `#passport`
- `#payment`
- `#confirmation`
- `#recovery`

The dark prototype bar at the top provides direct access to every view.

## Important limitations

- All data is local mock data shaped to reflect the API examples.
- No TMS, Umbraco, customer-account, Cardstream, or booking call is made.
- Prices, availability, dates, references, and payment outcomes are illustrative.
- The prototype is marked `noindex` and should still be hosted at an unguessable or access-controlled preview URL where possible.
- Google Fonts are requested when online; local font fallbacks are provided.

## Source design

Figma: <https://www.figma.com/design/gyfY9rEx8mayhMwjFF4jkZ/Booking-screen-designs?node-id=63-3>
