const mock = {
  search: {
    destination: "Anguilla",
    airport: "London Gatwick",
    depart: "2026-12-20",
    duration: "14",
    guests: "2 adults · 1 room"
  },
  hotels: [
    {
      id: "cap-juluca",
      name: "Cap Juluca, A Belmond Hotel",
      resort: "Maundays Bay",
      rating: "5 star",
      room: "Twin or Double",
      board: "All Inclusive",
      airline: "British Airways",
      route: "Direct from LGW",
      total: 4077,
      status: "Available"
    },
    {
      id: "malliouhana",
      name: "Malliouhana",
      resort: "Meads Bay",
      rating: "5 star",
      room: "Garden View Deluxe",
      board: "Breakfast",
      airline: "Virgin Atlantic",
      route: "Direct from LHR",
      total: 4360,
      status: "Available"
    },
    {
      id: "zemi",
      name: "Zemi Beach House",
      resort: "Shoal Bay East",
      rating: "5 star",
      room: "Superior Room",
      board: "Breakfast",
      airline: "British Airways",
      route: "1 stop via Antigua",
      total: 4690,
      status: "On request"
    }
  ],
  flightOptions: [
    {
      id: "direct",
      label: "Recommended · Included",
      airline: "British Airways",
      outbound: "LGW 09:40 → AXA 14:05",
      inbound: "AXA 16:20 → LGW 07:15 +1",
      detail: "Economy · 1 checked bag per person",
      price: 850,
      supplement: 0
    },
    {
      id: "one-stop",
      label: "1 stop · +£240",
      airline: "British Airways",
      outbound: "LGW 10:25 → MIA 15:10 → AXA 18:20",
      inbound: "AXA 12:50 → MIA 15:55 → LHR 06:50 +1",
      detail: "Economy · 1 checked bag per person",
      price: 1090,
      supplement: 240
    }
  ],
  roomOptions: [
    { id: "twin", name: "Twin or Double Room", detail: "All Inclusive · Sleeps 2", supplement: 0 },
    { id: "ocean", name: "Ocean View Premium Room", detail: "All Inclusive · Balcony · Sleeps 2", supplement: 372 },
    { id: "beachfront", name: "Beachfront Junior Suite", detail: "All Inclusive · Terrace · Sleeps 3", supplement: 940 }
  ],
  extras: [
    { id: "transfer", name: "Private return airport transfers", detail: "Meet & greet · Both directions", price: 184, selected: true },
    { id: "none", name: "No transfers", detail: "Arrange your own travel", price: 0, selected: false }
  ]
};

const state = {
  screen: "search",
  entry: "general",
  selectedHotel: mock.hotels[0],
  selectedFlight: mock.flightOptions[0],
  selectedRoom: mock.roomOptions[0],
  selectedExtra: mock.extras[0],
  accountMode: "new",
  paymentType: "deposit"
};

const app = document.querySelector("#app");
const prototypeMenu = document.querySelector("#prototype-menu");
const prototypeMenuButton = document.querySelector(".prototype-menu-button");
const siteMenuButton = document.querySelector(".site-menu-button");
const siteNavigation = document.querySelector(".site-navigation");

const money = value => new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0
}).format(value);

function totalPrice() {
  return accommodationPrice() + state.selectedFlight.price + state.selectedRoom.supplement + state.selectedExtra.price;
}

function accommodationPrice() {
  return state.selectedHotel.total - mock.flightOptions[0].price - mock.extras[0].price;
}

function screenTitle(screen) {
  return ({
    options: "Options",
    account: "Travellers",
    travellers: "Travellers",
    passport: "Passport",
    payment: "Payment",
    confirmation: "Confirm"
  })[screen] || "";
}

function progress(screen) {
  const steps = ["Options", "Travellers", "Passport", "Payment", "Confirm"];
  const active = screenTitle(screen);
  const activeIndex = steps.indexOf(active);
  return `
    <nav class="checkout-steps" aria-label="Booking progress">
      ${steps.map((step, index) => `<span class="${index < activeIndex ? "is-complete" : ""} ${step === active ? "is-current" : ""}">${index < activeIndex ? "✓ " : ""}${index + 1} ${step}</span>`).join("")}
    </nav>`;
}

function summary() {
  const template = document.querySelector("#summary-template");
  const node = template.content.firstElementChild.cloneNode(true);
  node.querySelector('[data-summary="hotel"]').textContent = state.selectedHotel.name;
  node.querySelector('[data-summary="flight"]').textContent = `${state.selectedFlight.airline} · LGW`;
  node.querySelector('[data-summary="room"]').textContent = `${state.selectedRoom.name} · ${state.selectedHotel.board}`;
  node.querySelector('[data-summary="accommodation"]').textContent = money(accommodationPrice());
  node.querySelector('[data-summary="flight-price"]').textContent = money(state.selectedFlight.price);
  node.querySelector('[data-summary="total"]').textContent = money(totalPrice());
  return node.outerHTML;
}

function searchFields() {
  return `
    <div class="search-grid">
      <div class="field">
        <label for="destination">Destination</label>
        <select id="destination" name="destination">
          <option selected>Anguilla</option>
          <option>Antigua</option>
          <option>Barbados</option>
          <option>Saint Lucia</option>
          <option>Mauritius</option>
        </select>
      </div>
      <div class="field">
        <label for="airport">Flying from</label>
        <select id="airport" name="airport">
          <option selected>London Gatwick</option>
          <option>London Heathrow</option>
          <option>Manchester</option>
        </select>
      </div>
      <div class="field">
        <label for="depart">Depart</label>
        <input id="depart" name="depart" type="date" value="${mock.search.depart}">
      </div>
      <div class="field">
        <label for="duration">Duration</label>
        <select id="duration" name="duration">
          <option>7 nights</option>
          <option>10 nights</option>
          <option selected>14 nights</option>
          <option>21 nights</option>
        </select>
      </div>
      <div class="field">
        <label for="guests">Guests &amp; rooms</label>
        <button class="fake-input" id="guests" type="button" data-guests aria-expanded="false">2 adults · 1 room</button>
      </div>
      <button class="button" type="submit">Search holidays</button>
    </div>`;
}

function trustBand() {
  return `
    <section class="trust-band" aria-label="Why book with Tropic Breeze">
      <div><strong>Handpicked hotels</strong><span>Visited by our travel specialists</span></div>
      <div><strong>ATOL protected</strong><span>Your package holiday is protected</span></div>
      <div><strong>Need a hand?</strong><span>Call 01752 880 880</span></div>
    </section>`;
}

function renderSearch({ hotel = false } = {}) {
  state.entry = hotel ? "hotel" : "general";
  const title = hotel ? state.selectedHotel.name : "Find your Caribbean escape";
  const intro = hotel ? "Anguilla" : "Search available hotels and flights across your chosen island.";
  const panelTitle = hotel ? "Check availability for this hotel" : "Search all available hotels in your destination";
  app.innerHTML = `
    <section class="screen hero">
      <div class="hero__content">
        <div class="hero__intro">
          <p class="eyebrow">${hotel ? "Hotel availability" : "Tailor-made holidays"}</p>
          <h1>${title}</h1>
          <p>${intro}</p>
        </div>
        <form class="search-panel" data-search-form>
          <h2 class="search-panel__title">${panelTitle}</h2>
          ${searchFields()}
          <div class="notice" data-guest-panel hidden>
            <strong>Room 1</strong> — Adults: 2 &nbsp; Children: 0 &nbsp; Infants: 0
          </div>
        </form>
      </div>
    </section>
    ${trustBand()}`;
}

function filterPanel() {
  return `
    <aside class="filter-panel" id="filters" aria-label="Filter search results">
      <h2>Filter your results</h2>
      <div class="filter-group"><strong>Price per person</strong>
        <label class="radio-row"><input type="radio" name="price" checked> Any price</label>
        <label class="radio-row"><input type="radio" name="price"> Up to £2,000</label>
        <label class="radio-row"><input type="radio" name="price"> £2,000–£3,500</label>
      </div>
      <div class="filter-group"><strong>Hotel rating</strong>
        <label class="check-row"><input type="checkbox"> 5 star</label>
        <label class="check-row"><input type="checkbox"> 4 star</label>
      </div>
      <div class="filter-group"><strong>Board basis</strong>
        <label class="check-row"><input type="checkbox"> All Inclusive</label>
        <label class="check-row"><input type="checkbox"> Half Board</label>
        <label class="check-row"><input type="checkbox"> Breakfast</label>
        <label class="check-row"><input type="checkbox"> Room Only</label>
      </div>
      <div class="filter-group"><strong>Flight stops</strong>
        <label class="check-row"><input type="checkbox"> Direct</label>
        <label class="check-row"><input type="checkbox"> 1 stop</label>
      </div>
      <div class="filter-group"><strong>Facilities</strong>
        <label class="check-row"><input type="checkbox"> Adults only</label>
        <label class="check-row"><input type="checkbox"> Family friendly</label>
        <label class="check-row"><input type="checkbox"> Beachfront</label>
        <label class="check-row"><input type="checkbox"> Accessible rooms</label>
      </div>
    </aside>`;
}

function hotelCard(hotel, index) {
  return `
    <article class="hotel-card">
      <div class="hotel-card__image" role="img" aria-label="Aerial view of an Anguilla beach"></div>
      <div class="hotel-card__body">
        <span class="status ${hotel.status === "On request" ? "status--request" : ""}">${hotel.status}</span>
        <h2>${hotel.name}</h2>
        <p class="hotel-card__meta">${hotel.resort} · ${hotel.rating}</p>
        <p>14 nights · ${hotel.room} · ${hotel.board}</p>
        <p class="hotel-card__meta">${hotel.airline} · ${hotel.route}</p>
        <p class="microcopy">Includes accommodation, flights and private return transfers.</p>
      </div>
      <div class="hotel-card__price">
        <small>From</small>
        <strong>${money(hotel.total)}</strong>
        <small>total package · ${money(Math.ceil(hotel.total / 2))} per person</small>
        <button class="button" type="button" data-select-hotel="${index}">View holiday</button>
      </div>
    </article>`;
}

function renderResults() {
  app.innerHTML = `
    <section class="screen page-shell">
      <div class="container">
        <header class="page-heading">
          <div><p class="eyebrow">12 hotels available</p><h1>Holidays in Anguilla</h1><p>Live availability will be supplied by TMS.</p></div>
          <div class="field"><label for="sort">Sort</label><select id="sort"><option>Recommended</option><option>Price: low to high</option><option>Hotel name</option></select></div>
        </header>
        <div class="search-summary"><span>Anguilla · London Gatwick · 20 Dec 2026 · 14 nights · 2 adults, 1 room</span><button class="button button--text" type="button" data-jump="search">Modify search</button></div>
        <div class="notice">Showing packages using preferred airlines only, with direct or one-stop flights.</div>
        <div class="results-toolbar"><span>12 matching hotels</span><button class="button button--secondary filter-toggle" type="button" aria-expanded="false" aria-controls="filters">Filters</button></div>
        <div class="results-layout">
          ${filterPanel()}
          <div class="hotel-list">${mock.hotels.map(hotelCard).join("")}</div>
        </div>
      </div>
    </section>`;
}

function optionCard(type, item, index, checked) {
  if (type === "flight") {
    return `<label class="choice-card"><input type="radio" name="flight" value="${index}" ${checked ? "checked" : ""}>
      <span class="content-card">
        <span class="choice-card__heading"><strong>${item.label}</strong><strong>${item.supplement ? `+${money(item.supplement)}` : "Included"}</strong></span>
        <span class="flight-lines"><span><strong>Outbound</strong>${item.outbound}</span><span><strong>Return</strong>${item.inbound}</span></span>
        <span class="microcopy">${item.airline} · ${item.detail} · View full flight details</span>
      </span></label>`;
  }
  return `<label class="choice-card"><input type="radio" name="room" value="${index}" ${checked ? "checked" : ""}>
    <span class="content-card"><span class="choice-card__heading"><strong>${item.name}</strong><strong>${item.supplement ? `+${money(item.supplement)}` : "Included"}</strong></span><span class="microcopy">${item.detail}</span></span>
  </label>`;
}

function renderOptions() {
  app.innerHTML = `
    ${progress("options")}
    <section class="screen page-shell"><div class="container">
      <header class="page-heading"><div><p class="eyebrow">Package options</p><h1>Choose your holiday</h1></div><button class="button button--text" type="button" data-jump="${state.entry === "general" ? "results" : "hotel-search"}">‹ Back to ${state.entry === "general" ? "results" : "hotel"}</button></header>
      <div class="search-summary"><span>${state.selectedHotel.name} · London Gatwick · 20 Dec 2026 · 14 nights · 2 adults</span><button class="button button--text" type="button" data-jump="search">Modify search</button></div>
      <div class="checkout-layout">
        <div class="task-column">
          <section><h2 class="section-title">Flights</h2>${mock.flightOptions.map((item, i) => optionCard("flight", item, i, state.selectedFlight.id === item.id)).join("")}</section>
          <section><h2 class="section-title">Room &amp; board</h2>${mock.roomOptions.map((item, i) => optionCard("room", item, i, state.selectedRoom.id === item.id)).join("")}</section>
          <section><h2 class="section-title">Transfers &amp; extras</h2>
            ${mock.extras.map((item, i) => `<label class="choice-card"><input type="radio" name="extra" value="${i}" ${state.selectedExtra.id === item.id ? "checked" : ""}><span class="content-card"><span class="choice-card__heading"><strong>${item.name}</strong><strong>${item.price ? money(item.price) : "Included"}</strong></span><span class="microcopy">${item.detail}</span></span></label>`).join("")}
          </section>
        </div>
        <div class="summary-column">${summary()}<a class="button button--block" href="#account" data-jump="account">Continue with this holiday</a></div>
      </div>
    </div></section>`;
}

function renderAccount() {
  app.innerHTML = `
    ${progress("account")}
    <section class="screen page-shell"><div class="container">
      <header class="page-heading"><div><p class="eyebrow">Your details</p><h1>How would you like to continue?</h1><p>A TMS customer code is required for the documented booking route.</p></div></header>
      <div class="checkout-layout">
        <div>
          <div class="account-grid">
            <article class="content-card account-card"><h2 class="card-title">I already have an account</h2><p>Sign in to retrieve your existing TMS customer details.</p><button class="button button--secondary" type="button" data-account="existing">Sign in</button></article>
            <article class="content-card account-card"><h2 class="card-title">I'm new to Tropic Breeze</h2><p>Create the customer record required to save your holiday as a quote.</p><button class="button" type="button" data-account="new">Continue as a new customer</button></article>
          </div>
          <form class="content-card account-form" data-account-form>
            <h2 class="card-title">${state.accountMode === "existing" ? "Sign in" : "Create your account"}</h2>
            <div class="form-grid">
              <div class="field span-6"><label for="account-email">Email address</label><input id="account-email" type="email" value="matt@example.com" required></div>
              <div class="field span-6"><label for="account-password">Password</label><input id="account-password" type="password" value="example-password" required></div>
            </div>
            <p class="microcopy">Prototype only: credentials are not submitted or stored.</p>
            <div class="actions"><button class="button button--text" type="button" data-back="options">Back to options</button><button class="button" type="submit">${state.accountMode === "existing" ? "Sign in & continue" : "Create account & continue"}</button></div>
          </form>
        </div>
        ${summary()}
      </div>
    </div></section>`;
}

function travellerFields(prefix, values = {}) {
  return `
    <div class="form-grid">
      <div class="field span-2"><label for="${prefix}-title">Title</label><select id="${prefix}-title"><option>${values.title || "Mr"}</option><option>Ms</option><option>Mrs</option><option>Miss</option></select></div>
      <div class="field span-4"><label for="${prefix}-first">First name</label><input id="${prefix}-first" value="${values.first || "Matthew"}" required></div>
      <div class="field span-4"><label for="${prefix}-last">Last name</label><input id="${prefix}-last" value="${values.last || "Hinchliffe"}" required></div>
      <div class="field span-2"><label for="${prefix}-gender">Gender</label><select id="${prefix}-gender"><option>${values.gender || "Male"}</option><option>Female</option><option>Another value</option></select></div>
      <div class="field span-4"><label for="${prefix}-dob">Date of birth</label><input id="${prefix}-dob" type="date" value="${values.dob || "1985-01-01"}" required></div>
    </div>`;
}

function renderTravellers() {
  app.innerHTML = `
    ${progress("travellers")}
    <section class="screen page-shell"><div class="container">
      <header class="page-heading"><div><p class="eyebrow">Traveller details</p><h1>Your traveller details</h1><p>Names must match passports. Passport numbers are requested after the quote is secured.</p></div></header>
      <div class="checkout-layout">
        <form class="task-column" data-travellers-form>
          <section class="content-card"><h2 class="card-title">Lead traveller</h2>${travellerFields("lead")}
            <h3 class="subheading">Contact and address</h3>
            <div class="form-grid">
              <div class="field span-6"><label for="email">Email</label><input id="email" type="email" value="matt@example.com" required></div>
              <div class="field span-6"><label for="phone">Phone</label><input id="phone" type="tel" value="01234 567890" required></div>
              <div class="field span-6"><label for="address1">Address line 1</label><input id="address1" value="123 High Street" required></div>
              <div class="field span-6"><label for="address2">Address line 2</label><input id="address2" value="St Pauls"></div>
              <div class="field span-4"><label for="town">Town / city</label><input id="town" value="Bristol" required></div>
              <div class="field span-4"><label for="county">County</label><input id="county" value="City of Bristol"></div>
              <div class="field span-4"><label for="postcode">Postcode</label><input id="postcode" value="BS1 2AB" required></div>
              <div class="field span-6"><label for="country">Country</label><select id="country"><option>United Kingdom</option></select></div>
            </div>
          </section>
          <section class="content-card"><h2 class="card-title">Traveller 2 <span class="dynamic-field-badge">Adult</span></h2>${travellerFields("traveller-2", { title: "Ms", first: "Alex", last: "Morgan", gender: "Female", dob: "1988-06-12" })}</section>
          <section class="content-card"><h2 class="card-title">Special requests</h2><p class="card-note">Requests cannot be guaranteed, but we'll pass them to the hotel.</p><div class="field"><label for="requests">Accommodation request</label><textarea id="requests" placeholder="For example: accessibility, dietary or room requests"></textarea></div></section>
          <section class="content-card"><h2 class="card-title">Preferences &amp; declarations</h2>
            <label class="check-row"><input type="checkbox"> Send me occasional Tropic Breeze travel inspiration</label>
            <label class="check-row"><input type="checkbox" required> I understand that adequate travel insurance is required</label>
            <label class="check-row"><input type="checkbox" required> I confirm the traveller details above are accurate</label>
            <label class="check-row"><input type="checkbox" required> I accept the booking terms and privacy notice</label>
          </section>
          <div class="actions"><button class="button button--text" type="button" data-back="account">Back</button><button class="button" type="submit">Review &amp; create quote</button></div>
        </form>
        ${summary()}
      </div>
    </div></section>`;
}

function renderPassport() {
  app.innerHTML = `
    ${progress("passport")}
    <section class="screen page-shell"><div class="container">
      <header class="page-heading"><div><p class="eyebrow">Passenger API details</p><h1>Passport information</h1><p>These fields demonstrate the runtime schema returned by TMS for this quote.</p></div></header>
      <div class="checkout-layout">
        <form class="task-column" data-passport-form>
          <div class="notice"><strong>Quote TB-202670 created.</strong> Example quote price confirmed at ${money(totalPrice())}. This prototype has not called TMS.</div>
          ${["Matthew Hinchliffe", "Alex Morgan"].map((name, i) => `<section class="content-card"><h2 class="card-title">${name} <span class="dynamic-field-badge">TMS dynamic fields</span></h2>
            <div class="form-grid">
              <div class="field span-6"><label for="nationality-${i}">Nationality</label><select id="nationality-${i}" required><option>United Kingdom - GB</option><option>France - FR</option><option>United States - US</option></select></div>
              <div class="field span-6"><label for="document-type-${i}">Travel document type</label><select id="document-type-${i}" required><option>Passport</option></select></div>
              <div class="field span-6"><label for="document-number-${i}">Travel document number</label><input id="document-number-${i}" value="${i ? "987654321" : "123456789"}" required></div>
              <div class="field span-6"><label for="issue-country-${i}">Country of issue</label><select id="issue-country-${i}" required><option>United Kingdom - GB</option></select></div>
              <div class="field span-6"><label for="expiry-${i}">Travel document expiry</label><input id="expiry-${i}" type="text" inputmode="numeric" value="23/09/2030" pattern="^((0[1-9])|([1-2][0-9])|(3[0-1]))/((0[1-9])|(1[0-2]))/[0-9]{4}$" required><span class="microcopy">Use dd/mm/yyyy</span></div>
            </div></section>`).join("")}
          <div class="actions"><button class="button button--text" type="button" data-back="travellers">Back</button><button class="button" type="submit">Continue to payment</button></div>
        </form>
        ${summary()}
      </div>
    </div></section>`;
}

function renderPayment() {
  const total = totalPrice();
  app.innerHTML = `
    ${progress("payment")}
    <section class="screen page-shell"><div class="container">
      <header class="page-heading"><div><p class="eyebrow">Payment options</p><h1>Choose how to pay</h1><p>Amounts and expiry are refreshed from TMS immediately before payment.</p></div></header>
      <div class="checkout-layout">
        <div class="task-column">
          <div class="notice notice--warning"><strong>Prototype only.</strong> The buttons below do not open Cardstream or collect card data.</div>
          <section class="content-card"><h2 class="card-title">Payment amount</h2><div class="payment-options">
            <label class="content-card payment-choice"><input type="radio" name="payment" value="deposit" ${state.paymentType === "deposit" ? "checked" : ""}><span><strong>Pay the deposit</strong><br><span class="microcopy">Remaining balance due 1 September 2026</span></span><strong>${money(750)}</strong></label>
            <label class="content-card payment-choice"><input type="radio" name="payment" value="full" ${state.paymentType === "full" ? "checked" : ""}><span><strong>Pay in full</strong><br><span class="microcopy">Complete the holiday payment today</span></span><strong>${money(total)}</strong></label>
          </div></section>
          <section class="content-card"><h2 class="card-title">Secure card payment</h2><p>Card entry will be provided by Cardstream or the approved hosted payment flow. Tropic Breeze will not receive or store your full card number or security code.</p><p class="microcopy">Payment options expire at 17:30 on 13 July 2026 in this example.</p></section>
          <div class="actions"><button class="button button--text" type="button" data-back="passport">Back</button><button class="button" type="button" data-pay>Continue to secure payment</button></div>
        </div>
        ${summary()}
      </div>
    </div></section>`;
}

function renderConfirmation() {
  app.innerHTML = `
    ${progress("confirmation")}
    <section class="screen page-shell"><div class="container">
      <div class="success-panel">
        <div class="success-icon" aria-hidden="true">✓</div>
        <p class="eyebrow" style="color: var(--yellow)">Booking confirmed</p>
        <h1>Your Caribbean escape is booked</h1>
        <p>Thank you, Matthew. A confirmation email has been sent to matt@example.com.</p>
        <p><strong>Booking reference: TB-202670</strong></p>
        <div class="confirmation-grid">
          <div><strong>Holiday</strong>${state.selectedHotel.name}<br>20 Dec 2026 · 14 nights</div>
          <div><strong>Payment</strong>${state.paymentType === "deposit" ? `${money(750)} deposit paid` : `${money(totalPrice())} paid in full`}<br>Example authorisation only</div>
          <div><strong>What happens next?</strong>Our travel specialists will check every detail and contact you if anything else is required.</div>
        </div>
        <div class="actions actions--right"><button class="button" type="button" data-jump="search">Start prototype again</button></div>
      </div>
    </div></section>`;
}

function renderRecovery() {
  const states = [
    ["Your quote has expired", "Prices and availability need to be checked again before payment.", "Refresh availability", "options", "warning"],
    ["The price has changed", `Your previous total was £4,077. The refreshed example total is £4,147.`, "Review new price", "options", "warning"],
    ["This room is no longer available", "Choose another returned room without re-entering traveller information.", "Choose another room", "options", "danger"],
    ["Payment received — confirmation pending", "Please do not pay again. A Tropic Breeze specialist will reconcile the payment and TMS booking.", "Call 01752 880 880", "payment", "success"]
  ];
  app.innerHTML = `
    <section class="screen page-shell"><div class="container">
      <header class="page-heading"><div><p class="eyebrow">Recovery states</p><h1>When plans need another look</h1><p>Examples for expiry, repricing, unavailable inventory, and payment reconciliation.</p></div></header>
      <div class="recovery-grid">${states.map(([title, body, action, target, type]) => `<article class="content-card recovery-card"><div class="notice notice--${type}">${type === "success" ? "Assisted recovery" : "Action required"}</div><h2 class="card-title">${title}</h2><p>${body}</p><button class="button ${type === "danger" ? "button--secondary" : ""}" type="button" data-jump="${target}">${action}</button></article>`).join("")}</div>
    </div></section>`;
}

function render() {
  switch (state.screen) {
    case "hotel-search": renderSearch({ hotel: true }); break;
    case "results": renderResults(); break;
    case "options": renderOptions(); break;
    case "account": renderAccount(); break;
    case "travellers": renderTravellers(); break;
    case "passport": renderPassport(); break;
    case "payment": renderPayment(); break;
    case "confirmation": renderConfirmation(); break;
    case "recovery": renderRecovery(); break;
    default: renderSearch();
  }
  document.title = `Tropic Breeze prototype — ${state.screen.replace("-", " ")}`;
  window.scrollTo({ top: 0, behavior: "auto" });
}

function navigate(screen, { hash = true } = {}) {
  state.screen = screen;
  if (hash) history.pushState({ screen }, "", `#${screen}`);
  render();
}

document.addEventListener("click", event => {
  const jump = event.target.closest("[data-jump]");
  if (jump) {
    prototypeMenu.hidden = true;
    prototypeMenuButton.setAttribute("aria-expanded", "false");
    navigate(jump.dataset.jump);
    return;
  }

  const back = event.target.closest("[data-back]");
  if (back) navigate(back.dataset.back);

  const selectHotel = event.target.closest("[data-select-hotel]");
  if (selectHotel) {
    state.selectedHotel = mock.hotels[Number(selectHotel.dataset.selectHotel)];
    navigate("options");
  }

  const account = event.target.closest("[data-account]");
  if (account) {
    state.accountMode = account.dataset.account;
    renderAccount();
    document.querySelector("[data-account-form]")?.scrollIntoView({ behavior: "smooth" });
  }

  const guestButton = event.target.closest("[data-guests]");
  if (guestButton) {
    const panel = document.querySelector("[data-guest-panel]");
    panel.hidden = !panel.hidden;
    guestButton.setAttribute("aria-expanded", String(!panel.hidden));
  }

  const filterToggle = event.target.closest(".filter-toggle");
  if (filterToggle) {
    const panel = document.querySelector("#filters");
    panel.classList.toggle("is-open");
    filterToggle.setAttribute("aria-expanded", String(panel.classList.contains("is-open")));
  }

  if (event.target.closest("[data-pay]")) navigate("confirmation");
});

document.addEventListener("change", event => {
  if (event.target.name === "flight") {
    state.selectedFlight = mock.flightOptions[Number(event.target.value)];
    renderOptions();
  }
  if (event.target.name === "room") {
    state.selectedRoom = mock.roomOptions[Number(event.target.value)];
    renderOptions();
  }
  if (event.target.name === "extra") {
    state.selectedExtra = mock.extras[Number(event.target.value)];
    renderOptions();
  }
  if (event.target.name === "payment") state.paymentType = event.target.value;
});

document.addEventListener("submit", event => {
  event.preventDefault();
  if (!event.target.reportValidity()) return;
  if (event.target.matches("[data-search-form]")) navigate(state.entry === "hotel" ? "options" : "results");
  if (event.target.matches("[data-account-form]")) navigate("travellers");
  if (event.target.matches("[data-travellers-form]")) navigate("passport");
  if (event.target.matches("[data-passport-form]")) navigate("payment");
});

prototypeMenuButton.addEventListener("click", () => {
  prototypeMenu.hidden = !prototypeMenu.hidden;
  prototypeMenuButton.setAttribute("aria-expanded", String(!prototypeMenu.hidden));
});

siteMenuButton.addEventListener("click", () => {
  siteNavigation.classList.toggle("is-open");
  siteMenuButton.setAttribute("aria-expanded", String(siteNavigation.classList.contains("is-open")));
});

window.addEventListener("popstate", () => {
  state.screen = location.hash.slice(1) || "search";
  render();
});

window.addEventListener("hashchange", () => {
  const screen = location.hash.slice(1);
  if (screen && screen !== state.screen) navigate(screen, { hash: false });
});

const initialScreen = location.hash.slice(1);
if (["search", "hotel-search", "results", "options", "account", "travellers", "passport", "payment", "confirmation", "recovery"].includes(initialScreen)) state.screen = initialScreen;
render();
