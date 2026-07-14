# Tropic Breeze responsive booking prototype

A dependency-free static prototype based on the approved V7 Figma journey and the supplied Anteeo TMS API examples.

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
- `#country` — TB01A country page
- `#destination` — TB01B destination page
- `#hotel-page` — TB01C hotel page without prior holiday search
- `#results`
- `#hotel` — TB03 hotel page entered from search results
- `#configure` (opens the package options within the hotel page)
- `#account`
- `#travellers`
- `#review`
- `#quote-states`
- `#passport`
- `#payment`
- `#confirmation`
- `#pending`

The prototype deliberately uses the client-facing Tropic Breeze shell rather than an internal screen-jump bar. Individual states can be opened with the hash routes above.

## Important limitations

- All data is local mock data shaped to reflect the API examples.
- The passport fields, requiredness, payment options, card types, fees and response states are examples of runtime-driven TMS data, not hardcoded integration rules.
- Hotel imagery, marketing copy, facilities and recommended order represent mapped Umbraco content; results without a published mapping must be excluded in production.
- No TMS, Umbraco, customer-account, Cardstream, or booking call is made.
- Prices, availability, dates, references, and payment outcomes are illustrative.
- The prototype is marked `noindex` and should still be hosted at an unguessable or access-controlled preview URL where possible.
- Google Fonts are requested when online; local font fallbacks are provided.

## Source design

Figma V7: <https://www.figma.com/design/gyfY9rEx8mayhMwjFF4jkZ/Booking-screen-designs?node-id=160-2>
