const state = {
  hotel: "Cap Juluca, A Belmond Hotel",
  flight: "recommended",
  room: "twin",
  transfer: true,
  guestsOpen: false,
  children: 0,
  account: "new",
  payment: "custom",
  customAmount: 750,
  quoteState: "changed",
  prototypeMenuOpen: false
};

const app = document.querySelector("#app");
const headerMount = document.querySelector("#site-header");
const footerMount = document.querySelector("#site-footer");
const prototypeNavMount = document.querySelector("#prototype-nav");

const routesWithProgress = new Set(["hotel", "account", "travellers", "review", "quote-states", "passport", "payment"]);
const totals = { base: 4077, room: { twin: 0, ocean: 372, beachfront: 940 }, flight: { recommended: 0, stop: 240 } };

const money = value => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(value);
const currentTotal = () => totals.base + totals.room[state.room] + totals.flight[state.flight] - (state.transfer ? 0 : 184);

const prototypeRoutes = [
  ["Content and search", [["TB01 · Home","search"],["TB01A · Country","country"],["TB01B · Destination","destination"],["TB01C · Hotel — no search context","hotel-page"],["TB02 · Catalogue results","results"],["TB03 · Hotel from search results","hotel"],["TB03 · Package options","configure"]]],
  ["Customer and quote", [["TB04 · Account choice","account"],["TB05 · Traveller details","travellers"],["Pre-quote review","review"],["Quote response states","quote-states"],["TB06 · Passport details","passport"]]],
  ["Payment and confirmation", [["TB07 · Payment","payment"],["Payment received — confirming","pending"],["TB08 · Confirmation","confirmation"]]]
];

function prototypeNavigator(currentRoute) {
  prototypeNavMount.innerHTML = `<div class="prototype-navigator ${state.prototypeMenuOpen ? "open" : ""}">
    <button class="prototype-navigator__toggle" type="button" data-prototype-toggle aria-expanded="${state.prototypeMenuOpen}" aria-controls="prototype-route-list"><span>☰</span> Prototype screens</button>
    <div class="prototype-navigator__panel" id="prototype-route-list" ${state.prototypeMenuOpen ? "" : "hidden"}>
      <div class="prototype-navigator__heading"><b>Navigate prototype</b><button type="button" data-prototype-toggle aria-label="Close screen navigator">×</button></div>
      ${prototypeRoutes.map(([group, routes]) => `<section><h2>${group}</h2>${routes.map(([label, route]) => `<a class="${currentRoute === route ? "current" : ""}" href="#${route}" data-prototype-route>${label}</a>`).join("")}</section>`).join("")}
    </div>
  </div>`;
}

function header(progress = "") {
  const steps = ["Options", "Travellers", "Passport", "Payment"];
  const active = steps.indexOf(progress);
  headerMount.innerHTML = `
    <header class="site-header">
      <a class="brand" href="#search" aria-label="Tropic Breeze home"><img src="assets/Tropic%20Breeze%20Logo.svg" alt="Tropic Breeze"></a>
      <div class="header-contact">Call us now on <a href="tel:01752712787">01752 712 787</a></div>
      <a class="quote-pill" href="#search">Get a quote</a>
      <button class="phone-button" type="button" aria-label="Call Tropic Breeze">☎</button>
      <button class="menu-button" type="button" aria-expanded="false" aria-controls="primary-nav"><span></span><span></span><span></span><b>Menu</b></button>
      <nav class="primary-nav" id="primary-nav" aria-label="Primary navigation">
        <a href="#country">Destinations</a><a href="#search">Holiday Types</a><a href="#search">Travel Blog</a><a href="#search">Offers</a><a href="#search">About Us</a><a href="#search" aria-label="Search">⌕</a>
      </nav>
    </header>
    ${progress ? `<nav class="progress" aria-label="Booking progress">${steps.map((step, i) => `<span class="${i === active ? "current" : ""} ${i < active ? "done" : ""}">${i < active ? "✓" : i + 1} ${step}</span>`).join("")}</nav>` : ""}`;
}

function footer() {
  footerMount.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <img class="footer-logo" src="assets/Tropic%20Breeze%20Logo.svg" alt="Tropic Breeze">
          <div class="socials"><a href="#" aria-label="Instagram">◎</a><a href="#" aria-label="Facebook">f</a></div>
          <p>Tropic Breeze<br>The Old Coach House<br>Yealmpton<br>PL8 2JH</p>
        </div>
        <nav class="footer-links" aria-label="Footer navigation">
          <a href="mailto:info@tropicbreeze.co.uk">Contact us</a><a href="#">Newsletter</a><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Cookies</a><a href="#">Sitemap</a>
        </nav>
        <div class="footer-hours"><strong>Opening hours</strong><p>Monday to Friday<br>9am to 5pm</p><p>Saturday &amp; Sunday<br>Closed</p></div>
        <div class="footer-trust">
          <img src="assets/ATOL.svg" alt="ATOL protected">
          <p>The air holidays and flights shown are ATOL protected by the Civil Aviation Authority.</p>
          <img src="assets/ABTOT.svg" alt="ABTOT member 5500">
        </div>
        <small class="footer-credit">created with <strong>Thinkology</strong></small>
      </div>
    </footer>`;
}

function searchBar() {
  return `<form class="availability-bar" data-go="results">
    <label><span>Destination</span><select><option>Anguilla</option></select></label>
    <label><span>Flying from</span><select><option>London Gatwick</option></select></label>
    <label><span>Date</span><input type="text" value="20 Dec 2026"></label>
    <label><span>Duration</span><select><option>14 nights</option></select></label>
    <label><span>Room</span><button type="button" class="field-button" data-guests>2 adults · 1 room</button></label>
    <label class="cabin-field"><span>Cabin class</span><select><option>Economy</option></select></label>
    <button class="btn" type="submit">Search Holidays</button>
  </form>${state.guestsOpen ? guestPanel() : ""}`;
}

function guestPanel() {
  return `<div class="guest-popover">
    <div class="guest-row"><span><strong>Adults</strong><small>Aged 18+</small></span><span class="counter">− &nbsp; 2 &nbsp; +</span></div>
    <div class="guest-row"><span><strong>Children</strong><small>Aged 2–17</small></span><span class="counter"><button data-child="down">−</button><b>${state.children}</b><button data-child="up">+</button></span></div>
    ${Array.from({length: state.children}, (_, i) => `<label class="child-age">Child ${i + 1} age <select required><option>${8 + i * 3} years</option>${Array.from({length: 16}, (_, age) => `<option>${age + 2} years</option>`).join("")}</select></label>`).join("")}
    <p>Every child’s age is required for availability.</p><button class="text-link" data-guests type="button">Done</button>
  </div>`;
}

function renderSearch() {
  header();
  app.innerHTML = `<article class="editorial-page home-page">
    <section class="editorial-hero home-hero" aria-label="Tropic Breeze, Sri Lanka"></section>
    <section class="editorial-search"><a class="btn mobile-search-cta" href="#results">Search holidays</a>${searchBar()}</section>
    <section class="editorial-intro narrow"><h1>Explore our Caribbean and<br>Indian Ocean Holidays</h1><p>Tropic Breeze specialises in delivering bespoke, luxury holidays to the <b>Caribbean</b> and the <b>Indian Ocean</b>. One of our friendly team of travel specialists has personally visited every hotel we feature, so you can be sure you are speaking to an expert.</p><div class="intro-actions"><button class="btn">Live chat</button><button class="btn secondary">Call back</button></div></section>
    ${editorialCards("home-destinations", [
      ["The Caribbean","Explore the colourful and diverse islands of the Caribbean.","country"],
      ["Indian Ocean","Discover white sands and turquoise waters across the Indian Ocean.","country"],
      ["Sri Lanka","From tea plantations to beautiful beaches, discover Sri Lanka.","country"]
    ])}
    <section class="section-heading"><h2>Tropic Breeze Recommends</h2></section>
    ${editorialCards("recommendations", [
      ["Constance Moofushi","An all-inclusive resort in the Maldives, combining barefoot elegance with the high standards guests expect.","hotel-page"],
      ["Aliya Resort","A laid-back stay overlooking the magnificent Sigiriya Rock in Sri Lanka.","hotel-page"],
      ["Bequia Beach Hotel","A colonial-style hotel in the Grenadines combining luxury, timeless elegance and charm.","hotel-page"]
    ])}
    <section class="feature-split pale"><div><h2>Our recent travel experiences – Constance Resorts Maldives</h2><p>Imagine waking up in your water villa to crystal clear waters as far as the eye can see. This was recently experienced by our travel specialists.</p><button class="btn secondary">View our Travel Blog</button></div><div class="feature-image feature-maldives"></div></section>
    <section class="section-heading"><h2>Offers of the Week</h2></section>
    ${editorialCards("offers", [["Summer Offer","Save 15% on stays between July and December.","country"],["Summer Flash Sale – Meal Upgrade","Receive a complimentary meal plan upgrade.","country"],["Summer Offer","Receive a complimentary upgrade to a Beach Villa with Pool.","country"]])}
    <section class="testimonial"><b>“</b><p>We are repeat customers of Tropic Breeze and have been for several years now. Your service is always exceptional, friendly and good value.</p><small>Geoffrey, May 2026</small></section>
    <section class="feature-split about-split"><div class="feature-image feature-team"></div><div><h2>About Tropic Breeze</h2><p>Tropic Breeze is an independent tour operator that specialises in creating bespoke holidays to the beautiful Caribbean and Indian Ocean.</p><button class="btn secondary">Enquire Now</button></div></section>
  </article>`;
}

function editorialCards(className, cards) {
  return `<section class="editorial-cards ${className}">${cards.map((card, i) => `<article><div class="editorial-card-image image-${(i % 3) + 1}"></div><h2>${card[0]}</h2><p>${card[1]}</p><a href="#${card[2]}" aria-label="View ${card[0]}">→</a></article>`).join("")}</section>`;
}

function renderCountry() {
  header();
  const resorts = ["JA Manafaru","Dhawa Ihuru","Emerald Faarufushi","Adaaran Select Meedhupparu","Angsana Velavaru","Atmosphere Kanifushi","Baglioni Maldives","Baros Maldives","Coco Bodu Hithi","Coco Palm Dhuni Kolhu","Conrad Rangali","Constance Halaveli","Constance Moofushi","Cora Cora","Dusit Thani Maldives","Emerald Maldives","Filitheyo Island Resort","Finolhu","Furaveri Maldives","Gili Lankanfushi","Hideaway Beach Resort & Spa","Hurawalhi Island Resort","Komandoo Island Resort","Lily Beach Resort & Spa","LUX South Ari Atoll","Makamunudu Island","NH Collection Maldives Reethi Resort","Niyama Maldives","OBLU NATURE Helengeli by SENTIDO","Outrigger Maldives Maafushivaru"];
  app.innerHTML = `<article class="editorial-page country-page">
    <section class="editorial-hero country-hero" aria-label="The Maldives"></section>
    <section class="editorial-search"><a class="btn mobile-search-cta" href="#results">Search holidays</a>${searchBar()}</section>
    <section class="feature-split country-intro"><div><h1><span class="desktop-title">Maldives Holidays<br>from Tropic Breeze</span><span class="mobile-title">Caribbean Holidays from Tropic Breeze</span></h1><p><span class="desktop-title">The Maldives is made up of more than 1,200 small islands, situated in the Indian Ocean. The islands offer a choice of resorts to suit couples and families seeking a luxurious tropical escape.</span><span class="mobile-title">The islands of the Caribbean offer a vast range of holiday experiences, from colourful towns and lush scenery to beautiful beaches.</span></p><p><b>Take a look at our selection of luxury resorts below or contact us for our recommendations.</b></p><button class="btn secondary">Get a quote</button></div><div class="feature-image feature-lagoon"></div></section>
    <div class="desktop-catalogue"><section class="section-heading"><h2>Tropic Breeze Recommends</h2></section>${editorialCards("recommendations", resorts.slice(0,3).map(x=>[x,"A handpicked luxury island resort offering beautiful beaches and warm Maldivian hospitality.","hotel-page"]))}<section class="section-heading"><h2>All Maldives Resorts</h2></section><section class="resort-grid">${resorts.map((x,i)=>`<article><div class="editorial-card-image image-${i%3+1}"></div><h2>${x}</h2><p>Discover this handpicked Maldivian island and speak to our specialists for tailored advice.</p><a href="#hotel-page">→</a></article>`).join("")}</section></div>
  </article>`;
}

function renderDestination() {
  header();
  app.innerHTML = `<article class="editorial-page destination-page">
    <section class="editorial-hero destination-hero" aria-label="Anguilla"></section>
    <section class="editorial-search"><a class="btn mobile-search-cta" href="#results">Search holidays</a>${searchBar()}</section>
    <section class="section-heading"><h1>Hotels in Anguilla</h1></section>
    ${editorialCards("destination-hotels", [["Cap Juluca, A Belmond Hotel","A luxurious resort on the southwest coast of Anguilla, set in the crescent of Maundays Bay.","hotel-page"],["Malliouhana","Perched atop a panoramic cliff overlooking the azure waters of the Caribbean Sea.","hotel-page"],["Zemi Beach House","Set within six acres of pristine gardens on the north-west coast of Anguilla.","hotel-page"]])}
    <div class="destination-details"><section class="feature-split pale"><div><h2>Why visit Anguilla?</h2><p>Anguilla is a stunning holiday destination which is known as being a beach-lover’s paradise thanks to its long stretches of white-sand beach, chic restaurants and charming villages.</p></div><div class="feature-image feature-beach"></div></section><section class="feature-split reverse"><div class="feature-image feature-dining"></div><div><h2>Exclusive yet relaxed</h2><p>The island is a superb gastronomic destination with gourmet restaurants, beach bars and street-food shacks.</p></div></section><section class="feature-split pale"><div><h2>Which hotel will you choose?</h2><p>There is a great range of accommodation offered in Anguilla, from self-catered hideaways to the luxurious Cap Juluca.</p><button class="btn secondary">Enquire Now</button></div><div class="feature-image feature-coast"></div></section>${climate()}</div>
  </article>`;
}

function climate() {
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  return `<section class="climate"><h2>Best time to visit Anguilla</h2><p>Average monthly temperatures and rainfall...</p><div>${months.map((m,i)=>`<article class="${[0,1,2,3,10,11].includes(i)?"best":""}"><b>${m}</b><strong>${25 + (i>3&&i<10?3:1)}°c</strong><span>☼</span></article>`).join("")}</div></section>`;
}

const hotels = [
  { name: "Cap Juluca, A Belmond Hotel", place: "Maundays Bay", board: "All Inclusive", price: 2039, pos: "50%" },
  { name: "Malliouhana", place: "Meads Bay", board: "Breakfast", price: 2180, pos: "68%" },
  { name: "Zemi Beach House", place: "Shoal Bay East", board: "Breakfast", price: 2345, pos: "82%" }
];

function filters() {
  return `<aside class="filters"><div class="filters-title"><h2>Filter your results</h2><button>Clear all</button></div>
    ${[["Price per person",["Any price","Up to £2,000","£2,000–£3,500"]],["Hotel rating",["5 star","4 star"]],["Board basis",["All Inclusive","Half Board","Breakfast","Room Only"]],["Flight stops",["Direct","1 stop"]],["Facilities",["Adults only","Family friendly","Beachfront","Accessible rooms"]]].map(([title, values]) => `<fieldset><legend>${title}</legend>${values.map((v,i) => `<label><input type="${title === "Price per person" ? "radio" : "checkbox"}" name="${title}" ${title === "Price per person" && i === 0 ? "checked" : ""}> ${v}</label>`).join("")}</fieldset>`).join("")}
  </aside>`;
}

function hotelCard(hotel, index) {
  return `<article class="hotel-card">
    <div class="hotel-image" style="background-position:${hotel.pos} center"></div>
    <div class="hotel-copy"><small>AVAILABLE</small><h2>${hotel.name}</h2><p class="muted">${hotel.place} · 5 star</p><p>14 nights · Twin or Double Room<br>${hotel.board}</p><p class="muted">British Airways · Direct from London Gatwick</p><p class="micro">Includes accommodation, flights and private return transfers.</p></div>
    <div class="hotel-price"><span>From</span><strong>${money(hotel.price)}</strong><span>per person</span><small>${money(hotel.price * 2)} total package</small><a class="btn" href="${index === 0 ? "#hotel" : "#hotel"}">View holiday</a></div>
  </article>`;
}

function renderResults() {
  header();
  app.innerHTML = `<section class="results-search">${searchBar()}</section>
  <section class="page results-page">
    <div class="title-row"><div><h1>Holidays in Anguilla</h1><p>12 hotels with package availability</p></div><button class="sort">Sort: Recommended⌄</button></div>
    <div class="search-summary"><span>Anguilla <b>·</b> London Gatwick <b>·</b> 20 Dec 2026 <b>·</b> 14 nights <b>·</b> 2 adults, 1 room</span><button>Modify search</button></div>
    <div class="mobile-filter-row"><button>Filters (2)</button><button>Price</button><button>Board</button><button>Stops</button></div>
    <div class="airline-note">Showing packages using preferred airlines only, with direct or one-stop flights.</div>
    <div class="results-grid">${filters()}<div class="hotel-list">${hotels.map(hotelCard).join("")}</div></div>
  </section>`;
}

function selectionCard({title, label, lines, detail, selected, action}) {
  return `<button class="selection ${selected ? "selected" : ""}" type="button" data-select="${action}"><span class="selection-top"><small>${label}</small><strong>${selected ? "Included" : title.includes("Ocean") ? "+ £372" : "+ £240"}</strong></span>${lines.map(l => `<b>${l}</b>`).join("")}<span>${detail}</span></button>`;
}

function optionsPanel() {
  return `<section class="options-panel" id="configure">
    <div class="options-title"><h2>Choose your holiday</h2><p><a href="#results">‹ Back to results</a> &nbsp; · &nbsp; <button>Modify search</button></p></div>
    <div class="options-context"><b>Cap Juluca · Anguilla</b><span>London Gatwick</span><span>20 Dec 2026 · 14 nights</span><span>2 adults · 1 room</span></div>
    <div class="options-layout"><div class="option-groups">
      <h3>Flights</h3>
      ${selectionCard({title:"Recommended",label:"RECOMMENDED",lines:["OUTBOUND   LGW 09:40  →  AXA 14:05","RETURN       AXA 16:20  →  LGW 07:15 +1"],detail:"British Airways · Economy · 1 checked bag per person   View full flight details",selected:state.flight === "recommended",action:"flight:recommended"})}
      ${selectionCard({title:"One stop",label:"1 STOP · BA",lines:["OUTBOUND   LGW 10:25  →  MIA 15:10  →  AXA 18:20","RETURN       AXA 12:50  →  MIA 15:55  →  LHR 06:50 +1"],detail:"British Airways · Economy · 1 checked bag per person",selected:state.flight === "stop",action:"flight:stop"})}
      <h3>Room &amp; board</h3>
      ${selectionCard({title:"Twin or Double Room",label:"Twin or Double Room",lines:[],detail:"All Inclusive · Sleeps 2",selected:state.room === "twin",action:"room:twin"})}
      ${selectionCard({title:"Ocean View Premium Room",label:"Ocean View Premium Room",lines:[],detail:"All Inclusive · Balcony",selected:state.room === "ocean",action:"room:ocean"})}
      <h3>Transfers &amp; extras</h3>
      ${selectionCard({title:"Private transfers",label:"Private return airport transfers",lines:[],detail:"Meet & greet · Both directions",selected:state.transfer,action:"transfer:true"})}
    </div>
    <aside class="package-summary"><small>YOUR HOLIDAY</small><h3>Cap Juluca</h3><p>14 nights · 20 Dec 2026<br>2 adults · 1 room</p><hr><div><span>Package total</span><strong>${money(currentTotal())}</strong></div><p class="micro">Final price and deposit are confirmed when your quote is created.</p><a class="btn" href="#account">Continue</a></aside></div>
  </section>`;
}

function renderHotel() {
  header();
  app.innerHTML = `<article class="hotel-page">
    <section class="hotel-hero" aria-label="Cap Juluca, A Belmond Hotel, Anguilla"><div class="hotel-hero-title"><p>ANGUILLA</p><h1>Cap Juluca, A Belmond Hotel</h1><p>Maundays Bay</p></div></section>
    ${hotelSearchCard()}
    <div class="hotel-cta"><a class="btn" href="#configure">Search holidays</a></div>
    <nav class="hotel-nav"><a href="#overview">Overview</a><a href="#rooms">Rooms</a><a href="#restaurants">Restaurants</a><a href="#facilities">Facilities</a><a href="#offers">Special offers</a></nav>
    <section class="hotel-intro" id="overview"><div><p class="eyebrow">CAP JULUCA, ANGUILLA</p><h2>Relaxed luxury on one of the Caribbean’s finest beaches</h2><p>This iconic Belmond retreat sits on the sweeping white sands of Maundays Bay. Moorish-inspired villas, exceptional dining and warm Caribbean hospitality create a wonderfully elegant island escape.</p><button class="text-link">Read more</button></div><img src="assets/anguilla-hero.png" alt="Cap Juluca beach"></section>
    ${optionsPanel()}
    ${hotelMarketing()}
  </article>`;
  requestAnimationFrame(() => { if (location.hash === "#configure") document.querySelector("#configure")?.scrollIntoView(); });
}

function hotelSearchCard() {
  return `<section class="hotel-search-card"><div class="hotel-search-tabs"><button class="active">Search this hotel</button><button>London Gatwick</button><button>20 Dec 2026</button><button>14 nights</button><button>2 adults, 1 room</button><button>Economy · default</button><a class="btn" href="#configure">Search holidays</a></div><div class="hotel-search-room"><b>Room 1</b><span>Adults &nbsp; 2</span><span>Children &nbsp; 0</span><span>Infants &nbsp; 0</span><span class="hotel-search-total">1 adult per room</span></div></section>`;
}

function renderHotelStandard() {
  header();
  app.innerHTML = `<article class="hotel-page hotel-standard">
    <section class="hotel-hero" aria-label="Cap Juluca, A Belmond Hotel, Anguilla"><div class="hotel-hero-title"><p>ANGUILLA</p><h1>Cap Juluca, A Belmond Hotel</h1><p>Maundays Bay</p></div></section>
    <section class="editorial-search hotel-standard-search"><a class="btn mobile-search-cta" href="#results">Search holidays</a>${searchBar()}</section>
    <nav class="hotel-nav"><a href="#overview">Our Opinion</a><a href="#rooms">Rooms</a><a href="#facilities">Hotel Info</a></nav>
    <section class="hotel-intro" id="overview"><div><h1>Cap Juluca, A Belmond Hotel</h1><p><b>Cap Juluca, a Belmond Hotel</b> is a luxurious, award-winning resort on the southwest coast of Anguilla. Cradled in the crescent of Maundays Bay, the resort’s iconic architecture is set alongside a mile of powder white, sandy beach.</p><button class="btn secondary">Get a quote</button></div><img src="assets/anguilla-hero.png" alt="Cap Juluca beach"></section>
    ${hotelMarketing()}
  </article>`;
}

function hotelMarketing() {
  return `<section class="hotel-marketing" id="rooms"><section class="feature-split reverse"><div class="feature-image hotel-room-image"></div><div><h2>Luxurious rooms, suites and villas</h2><p>Cap Juluca offers a range of rooms, suites and villas, all located within steps of the beach and with views across the turquoise bay.</p></div></section><section class="feature-split pale"><div><h2>Ocean view fine dining</h2><p>Dining at Cap Juluca is an excellent reputation. Take a seat overlooking the bay and enjoy elegant island-inspired cuisine.</p></div><div class="feature-image hotel-dining-image"></div></section><section class="feature-split reverse"><div class="feature-image hotel-service-image"></div><div><h2>Relaxing days in the sunshine</h2><p>Days can be spent simply relaxing on the stunning crescent beach and enjoying the attentive service.</p><button class="btn secondary">Enquire Now</button></div></section><section class="hotel-opinion"><h2>Our opinion</h2><p>Belmond Cap Juluca has to be one of our personal favourite hotels in the Caribbean due to the location of the rooms, its spectacular beach and the warmth of its staff.</p><small>Last visited by Jo, Founder</small></section><section class="room-types"><h2>Room Types</h2><p>Cap Juluca offers a range of rooms, suites and villas overlooking the beach.</p>${editorialCards("room-grid",[["Deluxe Beachfront Room","Rooms are set at the western end of Maundays Bay.","hotel-page"],["Premium Beachfront Room","Spacious rooms feature a king bed and terrace.","hotel-page"],["Beachfront Junior Suites","Spacious suites have a sitting area and private terrace.","hotel-page"]])}</section><section class="hotel-info" id="facilities"><div><h2>Hotel Information</h2><p><b>Location:</b> Cap Juluca is 15 minutes’ drive from Clayton J. Lloyd airport.</p><p><b>Facilities:</b> Swimming pool, beach service, spa, fitness centre and watersports.</p><p><b>Dining:</b> A choice of restaurants and beachfront bars.</p></div><div><h2>You might also like...</h2>${editorialCards("related-hotels",[["La Samanna, A Belmond Hotel","St Martin","hotel-page"],["Malliouhana","Anguilla","hotel-page"]])}</div></section><div class="map-placeholder">ANGUILLA · MAUNDAYS BAY</div></section>`;
}

function compactSummary() {
  return `<div class="compact-summary"><b>Cap Juluca · 14 nights · 2 adults</b><span>Current total <strong>${money(currentTotal())}</strong></span></div>`;
}

function pageHead(title, intro) { return `<div class="page-head"><h1>${title}</h1><p>${intro}</p></div>`; }

function renderAccount() {
  header("Travellers");
  app.innerHTML = `<section class="page checkout-page">${pageHead("<span class=\"desktop-title\">Tell us who’s travelling</span><span class=\"mobile-title\">Who’s travelling?</span>", "Sign in to continue, or create an account so we can securely save your holiday details.")}
    <div class="account-grid">
      <form class="panel"><h2>Welcome back</h2><p>Sign in using your Tropic Breeze account details.</p><label>Email address<input type="email" value="alex@example.com"></label><label>Password<input type="password" value="example123"></label><button class="btn block" type="button" data-go="travellers">Sign in and continue</button></form>
      <form class="panel mint"><h2>New to Tropic Breeze?</h2><p>Create your account to continue with this booking.</p><label>Email address<input type="email" placeholder="you@example.com"></label><div class="two-fields"><label>Password<input type="password"></label><label>Confirm password<input type="password"></label></div><p class="micro">Your email address will be used as your username.</p><label class="check"><input type="checkbox"> I agree to the privacy policy</label><button class="btn block" type="button" data-go="travellers">Create account and continue</button></form>
    </div>${compactSummary()}
  </section>`;
}

function renderTravellers() {
  header("Travellers");
  app.innerHTML = `<section class="page checkout-page">${pageHead("Who’s travelling?", "Add the lead passenger and everyone travelling on this holiday. Names must match travel documents.")}
    <div class="checkout-columns"><div class="stack">
      <form class="panel"><div class="panel-heading"><h2>Lead traveller</h2><span>Adult 1</span></div><div class="two-fields"><label>Title<select><option>Mr</option></select></label><label>First name<input value="Alex"></label></div><label>Surname<input value="Morgan"></label><div class="three-fields"><label>Date of birth<input value="14 / 06 / 1985"></label><label>Email<input type="email" value="alex@example.com"></label><label>Phone<input value="07700 900123"></label></div></form>
      <form class="panel"><div class="panel-heading"><h2>Second traveller</h2><span>Adult 2</span></div><div class="two-fields"><label>Title<select><option>Mrs</option></select></label><label>First name<input value="Sam"></label></div><label>Surname<input value="Morgan"></label><label>Date of birth<input value="22 / 09 / 1987"></label></form>
      <button class="btn next" data-go="review">Review your holiday</button>
    </div><aside class="price-panel"><small>CURRENT TOTAL</small><strong>${money(currentTotal())}</strong><p>Includes selected flights, room and transfers.</p></aside></div>
  </section>`;
}

function reviewCard(title, content) { return `<article class="review-card"><div><h2>${title}</h2><button>Edit</button></div>${content}</article>`; }
function renderReview() {
  header("Travellers");
  app.innerHTML = `<section class="page checkout-page">${pageHead("Review your holiday", "Check the itinerary, rooms, extras and traveller details before asking TMS to create an authoritative quote.")}
    <div class="review-grid"><div class="review-stack">
      ${reviewCard("Itinerary", "<p><b>London Gatwick to Anguilla</b><br>20 Dec 2026 · British Airways · Economy<br>Return 3 Jan 2027</p>")}
      ${reviewCard("Rooms & extras", "<p><b>Cap Juluca · Twin or Double Room</b><br>All Inclusive · 14 nights<br>Private return airport transfers</p>")}
      ${reviewCard("Travellers", "<p><b>Alex Morgan</b> · Lead traveller<br><b>Sam Morgan</b> · Adult</p>")}
      <p class="api-note">Your selected availability and estimated price will be revalidated when the quote is created.</p>
    </div><aside class="price-panel quote"><small>CURRENT ESTIMATE</small><strong>${money(currentTotal())}</strong><p>The confirmed quote may differ if availability or supplier pricing has changed.</p><button class="btn block" data-go="quote-states">Create quote</button></aside></div>
  </section>`;
}

function renderQuoteStates() {
  header("Travellers");
  const variants = {
    changed: ["Your price has changed", `The latest confirmed total is ${money(currentTotal() + 96)}. Review the difference before continuing.`, "Accept new price", "warning"],
    unavailable: ["One selection is no longer available", "The selected room is unavailable. Return to your holiday options to choose an alternative.", "Choose another room", "danger"],
    failed: ["We couldn’t create your quote", "No payment has been taken. Please try again, or call our travel team for help.", "Try again", "danger"],
    success: ["Quote created", "Your selections have been revalidated and your quote is valid until 5pm on 18 July 2026.", "Continue to passport details", "success"]
  };
  const v = variants[state.quoteState];
  app.innerHTML = `<section class="page checkout-page state-page">${pageHead("Quote response states", "These states show how the journey responds to authoritative pricing and availability from TMS.")}
    <div class="state-tabs">${Object.keys(variants).map(k => `<button class="${state.quoteState === k ? "active" : ""}" data-quote-state="${k}">${k}</button>`).join("")}</div>
    <article class="state-card ${v[3]}"><span class="state-icon">${v[3] === "success" ? "✓" : "!"}</span><h2>${v[0]}</h2><p>${v[1]}</p><button class="btn" data-go="${state.quoteState === "success" ? "passport" : state.quoteState === "unavailable" ? "hotel" : "review"}">${v[2]}</button></article>
  </section>`;
}

const passportFields = [
  ["Nationality", "United Kingdom - GB", "select"], ["Travel document type", "Passport", "select"], ["Travel document number", "123456789", "input"], ["Country of issue", "United Kingdom - GB", "select"], ["Travel document expiry", "23 / 09 / 2030", "input"]
];
function passenger(number, name) {
  return `<article class="panel passenger"><div class="panel-heading"><div><small>PASSENGER ${number}</small><h2>${name}</h2></div><span>Date of birth: ${number === 1 ? "14 Jun 1985" : "22 Sep 1987"}</span></div><p class="micro">The fields, allowed values and required status below are supplied dynamically by TMS.</p><div class="passport-fields">${passportFields.map(([label,value,type],i) => `<label>${label}${i < 2 ? `<select><option>${value}</option></select>` : `<input value="${value}">`}<small>${i === 2 || i === 4 ? "Required by supplier for this passenger" : "Optional for this itinerary"}</small></label>`).join("")}</div></article>`;
}
function renderPassport() {
  header("Passport");
  app.innerHTML = `<section class="page checkout-page">${pageHead("Passport details", "Enter each traveller’s details exactly as shown on their travel document.")}<div class="stack">${passenger(1,"Alex Morgan")}${passenger(2,"Sam Morgan")}<button class="btn next" data-go="payment">Continue to payment</button></div></section>`;
}

function paymentChoice(id, title, text) {
  const values = { deposit: "£408", full: money(currentTotal()), custom: "Choose an amount" };
  return `<button type="button" class="pay-choice ${state.payment === id ? "selected" : ""}" data-pay="${id}"><span class="radio-dot"></span><span><b>${title}</b><small>${text}</small></span><strong>${values[id]}</strong></button>`;
}
function renderPayment() {
  header("Payment");
  const amount = state.payment === "full" ? currentTotal() : state.payment === "custom" ? state.customAmount : 408;
  app.innerHTML = `<section class="page checkout-page">${pageHead("Choose how much to pay", "Select one of the payment options returned for this reservation.")}
    <div class="payment-grid"><div class="stack">
      ${paymentChoice("deposit","Pay the deposit","Secure your booking with the minimum payment")}
      ${paymentChoice("full","Pay in full","Pay the complete confirmed balance today")}
      ${paymentChoice("custom","Choose another amount","Pay at least the minimum deposit")}
      ${state.payment === "custom" ? `<label class="custom-amount">Amount to pay now<div><span>£</span><input type="number" min="408" max="${currentTotal()}" value="${state.customAmount}" data-custom></div><small>Enter between £408 and ${money(currentTotal())}.</small></label>` : ""}
      <div class="secure-card"><h2>Secure card payment</h2><p>Available card types and any applicable fees will be supplied by TMS at this step.</p><label>Card type<select><option>Visa Debit</option><option>Visa Credit</option><option>Mastercard</option><option>American Express · fee may apply</option></select></label><label>Name on card<input value="Alex Morgan"></label><div class="two-fields"><label>Card number<input value="•••• •••• •••• 4242"></label><label>Expiry / CVC<input value="12/29 · •••"></label></div></div>
      <label class="check"><input type="checkbox" checked> I confirm the traveller and payment details are correct.</label>
    </div><aside class="price-panel payment-summary"><h2>Payment summary</h2><p>Confirmed holiday total</p><strong>${money(currentTotal())}</strong><hr><div><span>Pay now</span><b>${money(amount)}</b></div><button class="btn block" data-go="pending">Pay securely</button><small>You’ll be shown a confirmation state after payment.</small></aside></div>
  </section>`;
}

function renderPending() {
  header();
  app.innerHTML = `<section class="page pending-page">
    <article class="pending-hero"><span>✓</span><div><h1>Payment received — we’re confirming your booking</h1><p>Your payment was successful. Please don’t pay again while we complete the final reservation confirmation with our suppliers.</p><div class="reference"><span>Payment reference</span><b>TB-907214</b></div></div></article>
    <div class="pending-grid"><article class="panel"><h2>Your holiday</h2><p><b>Cap Juluca, A Belmond Hotel</b><br>20 Dec 2026 · 14 nights<br>2 adults · All Inclusive</p><a href="#hotel">View holiday details</a></article><article class="panel"><h2>Payment</h2><p>Amount received</p><strong class="large-price">£408</strong><p>Visa Debit ending 4242</p></article></div>
    <article class="panel happens"><h2>What happens now</h2><div><p><b>1. We confirm</b><br>We’re completing your reservation with the suppliers.</p><p><b>2. We email you</b><br>Your booking confirmation will be sent as soon as it is ready.</p><p><b>3. We’ll contact you</b><br>If anything needs attention, our team will call you.</p></div></article>
    <div class="pending-actions"><button class="btn">View payment receipt</button><a class="btn secondary" href="#search">Return to Tropic Breeze</a></div>
  </section>`;
}

function renderConfirmation() {
  header();
  app.innerHTML = `<section class="page confirmation"><div class="success-mark">✓</div><h1>Your holiday is confirmed</h1><p>Thank you, Alex. Your Tropic Breeze booking reference is <b>TB-48291</b>.</p><article class="panel"><h2>Cap Juluca, A Belmond Hotel</h2><p>20 Dec 2026 · 14 nights · 2 adults<br>London Gatwick · British Airways · Economy</p></article><a class="btn" href="#search">Return to Tropic Breeze</a></section>`;
}

function route() {
  let name = location.hash.replace(/^#/, "").split("?")[0] || "search";
  if (name === "options" || name === "configure") name = "hotel";
  const navigatorRoute = location.hash.replace(/^#/, "").split("?")[0] || "search";
  state.prototypeMenuOpen = false;
  prototypeNavigator(navigatorRoute);
  const renderers = { search: renderSearch, country: renderCountry, destination: renderDestination, "hotel-page": renderHotelStandard, results: renderResults, hotel: renderHotel, account: renderAccount, travellers: renderTravellers, review: renderReview, "quote-states": renderQuoteStates, passport: renderPassport, payment: renderPayment, pending: renderPending, confirmation: renderConfirmation };
  (renderers[name] || renderResults)(); footer(); window.scrollTo(0,0);
}

document.addEventListener("click", event => {
  if (event.target.closest("[data-prototype-toggle]")) { state.prototypeMenuOpen = !state.prototypeMenuOpen; prototypeNavigator(location.hash.replace(/^#/, "") || "search"); return; }
  if (event.target.closest("[data-prototype-route]")) state.prototypeMenuOpen = false;
  const go = event.target.closest("[data-go]");
  if (go) { event.preventDefault(); location.hash = go.dataset.go; }
  if (event.target.closest("[data-guests]")) { state.guestsOpen = !state.guestsOpen; route(); }
  const child = event.target.closest("[data-child]");
  if (child) { state.children = Math.max(0, Math.min(4, state.children + (child.dataset.child === "up" ? 1 : -1))); route(); }
  const select = event.target.closest("[data-select]");
  if (select) { const [key,value] = select.dataset.select.split(":"); state[key] = value === "true" ? true : value; renderHotel(); document.querySelector("#configure")?.scrollIntoView(); }
  const pay = event.target.closest("[data-pay]"); if (pay) { state.payment = pay.dataset.pay; renderPayment(); }
  const quote = event.target.closest("[data-quote-state]"); if (quote) { state.quoteState = quote.dataset.quoteState; renderQuoteStates(); }
  const menu = event.target.closest(".menu-button"); if (menu) { const nav = document.querySelector(".primary-nav"); const open = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(open)); }
});
document.addEventListener("input", event => { if (event.target.matches("[data-custom]")) { state.customAmount = Number(event.target.value) || 0; document.querySelector(".payment-summary div b").textContent = money(state.customAmount); } });
window.addEventListener("hashchange", route);
route();
