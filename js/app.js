const STORAGE_KEYS = {
  listings: "Market-Place:listings",
  user: "Market-Place:user"
};

const categories = {
  Electronics: ["Mobiles", "Laptops", "Audio", "Appliances"],
  Vehicles: ["Cars", "Bikes", "Scooters", "Parts"],
  Property: ["Rent", "Sale", "PG", "Commercial"],
  Jobs: ["Full-time", "Internship", "Freelance", "Service staff"],
  Services: ["Repair", "Design", "Education", "Events"],
  Home: ["Furniture", "Kitchen", "Garden", "Decor"]
};

const seedListings = [
  {
    id: "seed-1",
    type: "Product",
    name: "iPhone 13 with box",
    detail: "Well kept 128 GB phone with original charger cable and clean battery health.",
    category: "Electronics",
    subcategory: "Mobiles",
    country: "India",
    state: "Maharashtra",
    city: "Mumbai",
    area: "Andheri West",
    price: 38900,
    createdAt: "2026-05-20T08:00:00.000Z"
  },
  {
    id: "seed-2",
    type: "Service",
    name: "Same day AC repair",
    detail: "Certified technician available for split and window AC service, gas refill, and maintenance.",
    category: "Services",
    subcategory: "Repair",
    country: "India",
    state: "Karnataka",
    city: "Bengaluru",
    area: "Indiranagar",
    price: 699,
    createdAt: "2026-05-21T09:00:00.000Z"
  },
  {
    id: "seed-3",
    type: "Product",
    name: "Solid wood study table",
    detail: "Compact study desk with two drawers. Good for students and work from home setups.",
    category: "Home",
    subcategory: "Furniture",
    country: "India",
    state: "Delhi",
    city: "New Delhi",
    area: "Lajpat Nagar",
    price: 4200,
    createdAt: "2026-05-18T10:00:00.000Z"
  },
  {
    id: "seed-4",
    type: "Product",
    name: "Honda Activa 2022",
    detail: "Single owner scooter, serviced regularly, insurance valid, ideal for city commute.",
    category: "Vehicles",
    subcategory: "Scooters",
    country: "India",
    state: "Tamil Nadu",
    city: "Chennai",
    area: "Velachery",
    price: 61500,
    createdAt: "2026-05-19T11:00:00.000Z"
  },
  {
    id: "seed-5",
    type: "Service",
    name: "Math tutor for classes 8-10",
    detail: "Evening batches and one-to-one tutoring for CBSE and state board students.",
    category: "Services",
    subcategory: "Education",
    country: "India",
    state: "Telangana",
    city: "Hyderabad",
    area: "Madhapur",
    price: 4500,
    createdAt: "2026-05-22T12:00:00.000Z"
  },
  {
    id: "seed-6",
    type: "Service",
    name: "Frontend internship opening",
    detail: "Three month internship for HTML, CSS, JavaScript learners. Portfolio project required.",
    category: "Jobs",
    subcategory: "Internship",
    country: "India",
    state: "Gujarat",
    city: "Ahmedabad",
    area: "Satellite",
    price: 12000,
    createdAt: "2026-05-23T13:00:00.000Z"
  }
];

const app = document.querySelector("#app");
const registerModal = document.querySelector("#registerModal");
const registerForm = document.querySelector("#registerForm");
const authActions = document.querySelector("#authActions");
const closeRegister = document.querySelector("#closeRegister");

function getStoredListings() {
  const stored = localStorage.getItem(STORAGE_KEYS.listings);
  if (!stored) {
    localStorage.setItem(STORAGE_KEYS.listings, JSON.stringify(seedListings));
    return seedListings;
  }

  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : seedListings;
  } catch {
    return seedListings;
  }
}

function saveListings(listings) {
  localStorage.setItem(STORAGE_KEYS.listings, JSON.stringify(listings));
}

function getUser() {
  const stored = localStorage.getItem(STORAGE_KEYS.user);
  if (!stored) return null;

  try {
    const user = JSON.parse(stored);
    if (!user.id) {
      const upgradedUser = { ...user, id: crypto.randomUUID() };
      saveUser(upgradedUser);
      return upgradedUser;
    }
    return user;
  } catch {
    return null;
  }
}

function saveUser(user) {
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
}

function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.user);
  showToast("Logged out successfully.");
  renderAuthActions();
  route();
}

function money(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(value || 0));
}

function slug(value) {
  return String(value).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function bySlug(items, value) {
  return items.find((item) => slug(item) === value);
}

function unique(items) {
  return [...new Set(items.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

function el(tag, options = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(options).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (key === "className") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key === "htmlFor") node.htmlFor = value;
    else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value);
  });
  children.forEach((child) => node.append(child));
  return node;
}

function clearApp() {
  app.replaceChildren();
  app.focus({ preventScroll: true });
}

function renderAuthActions() {
  const user = getUser();
  const postLink = el("a", { className: "primary-button", href: "#/add", text: "Post listing" });

  if (!user) {
    authActions.replaceChildren(
      el("button", { className: "ghost-button", id: "registerButton", type: "button", text: "Register / login", onclick: () => registerModal.showModal() }),
      postLink
    );
    return;
  }

  authActions.replaceChildren(
    el("span", { className: "auth-user", text: `Logged in: ${user.name}` }),
    el("button", { className: "ghost-button", type: "button", text: "Logout", onclick: logoutUser }),
    postLink
  );
}

function showToast(message) {
  const toast = el("div", { className: "toast", role: "status", text: message });
  document.body.append(toast);
  setTimeout(() => toast.remove(), 2800);
}

function truncate(text, max = 112) {
  return text.length > max ? `${text.slice(0, max - 1)}...` : text;
}

function defaultListingImage(listing) {
  const theme = {
    Electronics: ["#0f766e", "#dbeeea", "TECH"],
    Vehicles: ["#d85b45", "#f5dfd5", "RIDE"],
    Property: ["#3c6e9f", "#e2e8f2", "HOME"],
    Jobs: ["#18212f", "#f4b740", "WORK"],
    Services: ["#7b9e45", "#edf2df", "HELP"],
    Home: ["#8a5a44", "#f3eadb", "LIFE"]
  };
  const [primary, soft, label] = theme[listing.category] || ["#18212f", "#f3eadb", "SALE"];
  const initial = String(listing.name || "?").charAt(0).toUpperCase();
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 440">
      <rect width="720" height="440" rx="0" fill="${soft}"/>
      <circle cx="590" cy="80" r="120" fill="${primary}" opacity=".16"/>
      <circle cx="110" cy="360" r="150" fill="${primary}" opacity=".12"/>
      <rect x="74" y="70" width="572" height="300" rx="28" fill="#ffffff" opacity=".82"/>
      <rect x="112" y="108" width="164" height="164" rx="26" fill="${primary}"/>
      <text x="194" y="219" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="92" font-weight="800" fill="#ffffff">${initial}</text>
      <text x="314" y="174" font-family="Inter, Arial, sans-serif" font-size="34" font-weight="800" fill="#18212f">${label}</text>
      <text x="314" y="224" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="700" fill="#647084">${listing.category || "Marketplace"}</text>
      <path d="M314 272h240" stroke="${primary}" stroke-width="14" stroke-linecap="round"/>
      <path d="M314 312h154" stroke="#e6ded0" stroke-width="14" stroke-linecap="round"/>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function listingCard(listing) {
  const image = el("img", { src: listing.image || defaultListingImage(listing), alt: listing.name });
  const card = el("article", { className: "listing-card" }, [
    el("div", { className: "card-image has-photo" }, [image]),
    el("div", { className: "card-body" }, [
      el("div", { className: "card-meta" }, [
        el("span", { className: "pill", text: listing.type }),
        el("span", { className: "pill", text: listing.category })
      ]),
      el("h3", { text: listing.name }),
      el("p", { text: truncate(listing.detail) }),
      el("p", { className: "pill", text: `${listing.city} - ${listing.area}` }),
      el("div", { className: "price", text: money(listing.price) }),
      el("a", { className: "primary-button full", href: `#/listing/${listing.id}` , text: "View details" })
    ])
  ]);
  return card;
}

function emptyState() {
  return document.querySelector("#emptyTemplate").content.cloneNode(true);
}

function loginGate(title, copy) {
  return el("section", { className: "empty-state" }, [
    el("h2", { text: title }),
    el("p", { text: copy }),
    el("button", { className: "primary-button", type: "button", text: "Register / login", onclick: () => registerModal.showModal() })
  ]);
}

function renderListingGrid(listings) {
  if (!listings.length) return emptyState();
  return el("div", { className: "listing-grid" }, listings.map(listingCard));
}

function heroSection(listings) {
  const cities = unique(listings.map((listing) => listing.city));
  return el("section", { className: "hero" }, [
    el("div", { className: "hero-copy" }, [
      el("p", { className: "eyebrow", text: "Buy, sell, rent, hire" }),
      el("h1", { text: "A warmer local marketplace for everyday deals." }),
      el("p", {
        className: "lead",
        text: "This Market-Place connects nearby buyers and sellers across products, services, jobs, vehicles, homes, and useful local offers."
      }),
      el("div", { className: "hero-actions" }, [
        el("a", { className: "primary-button", href: "#/add", text: "Post your listing" }),
        el("a", { className: "ghost-button", href: "#/listings", text: "Browse listings" })
      ])
    ]),
    el("div", { className: "hero-visual", "aria-label": "Marketplace highlights" }, [
      el("div", { className: "market-board" }, [
        el("div", { className: "market-tile tile-teal" }, [el("strong", { text: "Phones" }), el("span", { text: "Verified local sellers near you" })]),
        el("div", { className: "market-tile tile-coral" }, [el("strong", { text: "Services" }), el("span", { text: "Repairs, classes, design, events" })]),
        el("div", { className: "market-tile tile-blue" }, [el("strong", { text: "Homes" }), el("span", { text: "Rentals, furniture, daily needs" })]),
        el("div", { className: "market-tile tile-ink" }, [el("strong", { text: "Jobs" }), el("span", { text: "Internships and local openings" })])
      ]),
      el("div", { className: "stats-strip" }, [
        el("div", { className: "stat" }, [el("strong", { text: listings.length }), el("span", { text: "active listings" })]),
        el("div", { className: "stat" }, [el("strong", { text: cities.length }), el("span", { text: "cities covered" })]),
        el("div", { className: "stat" }, [el("strong", { text: Object.keys(categories).length }), el("span", { text: "major categories" })])
      ])
    ])
  ]);
}

function renderHome() {
  const listings = getStoredListings();
  clearApp();
  app.append(
    heroSection(listings),
    sectionHeader("Featured listings", "Fresh posts from different cities and categories.", "#/listings", "View all"),
    el("section", { className: "section" }, [renderListingGrid(listings.slice(0, 6))]),
    sectionHeader("Explore by category", "Jump into the pages requested in the assignment.", "#/categories", "All categories"),
    el("section", { className: "section" }, [categoryGrid()])
  );
}

function sectionHeader(title, copy, href, action) {
  return el("section", { className: "section" }, [
    el("div", { className: "section-head" }, [
      el("div", {}, [el("h2", { text: title }), el("p", { text: copy })]),
      href ? el("a", { className: "ghost-button", href, text: action }) : el("span")
    ])
  ]);
}

function categoryGrid() {
  return el("div", { className: "grid" }, Object.keys(categories).map((category) => {
    const listings = getStoredListings().filter((item) => item.category === category);
    return el("a", { className: "panel", href: `#/category/${slug(category)}` }, [
      el("strong", { text: category }),
      el("p", { text: categories[category].join(", ") }),
      el("span", { className: "pill", text: `${listings.length} listings` })
    ]);
  }));
}

function cityGrid() {
  const listings = getStoredListings();
  return el("div", { className: "grid" }, unique(listings.map((listing) => listing.city)).map((city) => {
    const count = listings.filter((listing) => listing.city === city).length;
    return el("a", { className: "panel", href: `#/city/${slug(city)}` }, [
      el("strong", { text: city }),
      el("p", { text: "Browse products and services posted in this city." }),
      el("span", { className: "pill", text: `${count} listings` })
    ]);
  }));
}

function renderCategories() {
  clearApp();
  app.append(sectionHeader("Category pages", "Each category has its own listing page.", "", ""), el("section", { className: "section" }, [categoryGrid()]));
}

function renderCities() {
  clearApp();
  app.append(sectionHeader("City wise listings", "Browse all listings grouped by city.", "", ""), el("section", { className: "section" }, [cityGrid()]));
}

function renderFilteredPage({ title, copy, filter, chips = [] }) {
  const listings = getStoredListings().filter(filter);
  clearApp();
  app.append(
    el("section", { className: "section" }, [
      el("div", { className: "section-head" }, [
        el("div", {}, [el("h1", { text: title }), el("p", { className: "lead", text: copy })]),
        el("a", { className: "primary-button", href: "#/add", text: "Post listing" })
      ]),
      el("div", { className: "filter-row" }, chips),
      renderListingGrid(listings)
    ])
  );
}

function renderAllListings() {
  const listings = getStoredListings();
  clearApp();
  const search = el("input", { type: "search", placeholder: "Search by name, detail, area, city", "aria-label": "Search listings" });
  const categorySelect = el("select", { "aria-label": "Filter by category" }, [
    el("option", { value: "", text: "All categories" }),
    ...Object.keys(categories).map((category) => el("option", { value: category, text: category }))
  ]);
  const citySelect = el("select", { "aria-label": "Filter by city" }, [
    el("option", { value: "", text: "All cities" }),
    ...unique(listings.map((listing) => listing.city)).map((city) => el("option", { value: city, text: city }))
  ]);
  const results = el("div");

  function update() {
    const query = search.value.trim().toLowerCase();
    const category = categorySelect.value;
    const city = citySelect.value;
    const filtered = listings.filter((listing) => {
      const haystack = `${listing.name} ${listing.detail} ${listing.area} ${listing.city}`.toLowerCase();
      return (!query || haystack.includes(query)) && (!category || listing.category === category) && (!city || listing.city === city);
    });
    results.replaceChildren(renderListingGrid(filtered));
  }

  [search, categorySelect, citySelect].forEach((input) => input.addEventListener("input", update));
  app.append(
    el("section", { className: "section" }, [
      el("div", { className: "section-head" }, [
        el("div", {}, [el("h1", { text: "Listing page" }), el("p", { className: "lead", text: "Search and filter every submitted product or service." })]),
        el("a", { className: "primary-button", href: "#/add", text: "Add listing" })
      ]),
      el("div", { className: "filters" }, [search, categorySelect, citySelect]),
      results
    ])
  );
  update();
}

function inputField(labelText, name, attrs = {}) {
  const input = attrs.tag === "textarea"
    ? el("textarea", { name, required: true, placeholder: attrs.placeholder || "" })
    : el("input", { name, required: true, placeholder: attrs.placeholder || "", type: attrs.type || "text", inputmode: attrs.inputmode });
  return el("label", { className: attrs.wide ? "wide" : "" }, [document.createTextNode(labelText), input]);
}

function selectField(labelText, name, options, attrs = {}) {
  return el("label", { className: attrs.wide ? "wide" : "" }, [
    document.createTextNode(labelText),
    el("select", { name, required: true }, [
      el("option", { value: "", text: attrs.placeholder || "Select" }),
      ...options.map((option) => el("option", { value: option, text: option }))
    ])
  ]);
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve("");
      return;
    }

    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", () => reject(new Error("Unable to read image file.")));
    reader.readAsDataURL(file);
  });
}

function renderAddListing() {
  clearApp();
  const user = getUser();
  if (!user) {
    app.append(
      el("section", { className: "section" }, [
        loginGate(
          "Login required before posting",
          "Create your account first so every product or service is connected to a real seller identity."
        )
      ])
    );
    return;
  }

  const categorySelect = selectField("Category", "category", Object.keys(categories));
  const subcategorySelect = selectField("Subcategory", "subcategory", []);
  const categoryInput = categorySelect.querySelector("select");
  const subcategoryInput = subcategorySelect.querySelector("select");
  const imagePreview = el("div", { className: "image-preview", text: "Image preview" });
  const imageField = el("label", { className: "wide file-field" }, [
    document.createTextNode("Listing picture"),
    el("input", { name: "image", type: "file", accept: "image/png,image/jpeg,image/webp" }),
    el("small", { text: "Use a clear product or service photo. JPG, PNG, or WebP works best." }),
    imagePreview
  ]);
  const imageInput = imageField.querySelector("input");

  categoryInput.addEventListener("change", () => {
    const values = categories[categoryInput.value] || [];
    subcategoryInput.replaceChildren(
      el("option", { value: "", text: "Select subcategory" }),
      ...values.map((value) => el("option", { value, text: value }))
    );
  });

  imageInput.addEventListener("change", async () => {
    const file = imageInput.files[0];
    if (!file) {
      imagePreview.replaceChildren("Image preview");
      imagePreview.classList.remove("has-photo");
      return;
    }

    if (!file.type.startsWith("image/")) {
      imageInput.value = "";
      showToast("Please choose an image file.");
      return;
    }

    if (file.size > 900 * 1024) {
      imageInput.value = "";
      showToast("Please choose an image under 900 KB for this local demo.");
      return;
    }

    const previewUrl = await fileToDataUrl(file);
    imagePreview.replaceChildren(el("img", { src: previewUrl, alt: "Selected listing preview" }));
    imagePreview.classList.add("has-photo");
  });

  const form = el("form", { className: "form-panel" }, [
    el("p", { className: "eyebrow", text: user ? `Posting as ${user.name}` : "Registration recommended" }),
    el("h1", { text: "Add product or service" }),
    el("p", { className: "lead", text: "Fill the required marketplace data fields. After submission the listing appears immediately on the frontend." }),
    el("div", { className: "form-grid" }, [
      selectField("Product / service", "type", ["Product", "Service"]),
      inputField("Name", "name", { placeholder: "MacBook Air M2 or Logo design service" }),
      inputField("Detail", "detail", { tag: "textarea", wide: true, placeholder: "Condition, offer details, availability, or important notes" }),
      imageField,
      categorySelect,
      subcategorySelect,
      inputField("Country", "country", { placeholder: "India" }),
      inputField("State", "state", { placeholder: "Maharashtra" }),
      inputField("City", "city", { placeholder: "Mumbai" }),
      inputField("Area", "area", { placeholder: "Bandra West" }),
      inputField("Price", "price", { type: "number", inputmode: "numeric", placeholder: "2500" })
    ]),
    el("div", { className: "form-actions" }, [
      el("button", { className: "primary-button", type: "submit", text: "Submit listing" })
    ])
  ]);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const image = await fileToDataUrl(imageInput.files[0]);
    const listing = {
      id: crypto.randomUUID(),
      ...data,
      userId: user.id,
      sellerName: user.name,
      sellerPhone: user.phone,
      sellerCity: user.city,
      image,
      price: Number(data.price),
      createdAt: new Date().toISOString()
    };
    const listings = [listing, ...getStoredListings()];
    saveListings(listings);
    showToast("Listing submitted and published on the frontend.");
    location.hash = `#/listing/${listing.id}`;
  });

  app.append(el("section", { className: "section" }, [form]));
}

function renderListingDetail(id) {
  const listing = getStoredListings().find((item) => item.id === id);
  clearApp();
  if (!listing) {
    app.append(el("section", { className: "section" }, [emptyState()]));
    return;
  }

  const relatedHref = `#/city/${slug(listing.city)}/category/${slug(listing.category)}`;
  const detailImage = el("img", { src: listing.image || defaultListingImage(listing), alt: listing.name });
  const currentUser = getUser();
  const contactButton = currentUser
    ? el("button", { className: "primary-button", type: "button", text: "Contact seller", onclick: () => showToast(`Seller contact: ${listing.sellerPhone || "Contact details available after seller verification."}`) })
    : el("button", { className: "primary-button", type: "button", text: "Login to contact seller", onclick: () => registerModal.showModal() });

  app.append(
    el("section", { className: "section" }, [
      el("article", { className: "detail-panel" }, [
        el("div", { className: "detail-art has-photo" }, [detailImage]),
        el("div", { className: "detail-body" }, [
          el("div", { className: "detail-meta" }, [
            el("span", { className: "pill", text: listing.type }),
            el("a", { className: "pill", href: `#/category/${slug(listing.category)}`, text: listing.category }),
            el("a", { className: "pill", href: `#/city/${slug(listing.city)}`, text: listing.city })
          ]),
          el("h1", { text: listing.name }),
          el("p", { className: "lead", text: listing.detail }),
          el("div", { className: "detail-price", text: money(listing.price) }),
          el("div", { className: "spec-list" }, [
            spec("Subcategory", listing.subcategory),
            spec("Country", listing.country),
            spec("State", listing.state),
            spec("City", listing.city),
            spec("Area", listing.area),
            spec("Seller", listing.sellerName || "Verified local seller"),
            spec("Posted", new Date(listing.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }))
          ]),
          el("div", { className: "hero-actions" }, [
            contactButton,
            el("a", { className: "ghost-button", href: relatedHref, text: "Same city + category" }),
            el("a", { className: "ghost-button", href: "#/listings", text: "Back to listings" })
          ])
        ])
      ])
    ])
  );
}

function spec(label, value) {
  return el("div", { className: "spec" }, [el("span", { text: label }), el("strong", { text: value })]);
}

function route() {
  const path = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const listings = getStoredListings();

  if (!path.length) return renderHome();
  if (path[0] === "categories") return renderCategories();
  if (path[0] === "cities") return renderCities();
  if (path[0] === "listings") return renderAllListings();
  if (path[0] === "add") return renderAddListing();
  if (path[0] === "listing") return renderListingDetail(path[1]);
  if (path[0] === "category") {
    const category = bySlug(Object.keys(categories), path[1]);
    return renderFilteredPage({
      title: category ? `${category} listings` : "Category listings",
      copy: "A dedicated category page with all matching products and services.",
      filter: (listing) => listing.category === category,
      chips: category ? categories[category].map((item) => el("span", { className: "pill", text: item })) : []
    });
  }
  if (path[0] === "city") {
    const city = bySlug(unique(listings.map((listing) => listing.city)), path[1]);
    if (path[2] === "category") {
      const category = bySlug(Object.keys(categories), path[3]);
      return renderFilteredPage({
        title: `${city || "City"} + ${category || "category"} listings`,
        copy: "This page combines city and category filters as required in the assignment.",
        filter: (listing) => listing.city === city && listing.category === category,
        chips: [el("span", { className: "pill", text: city || "City" }), el("span", { className: "pill", text: category || "Category" })]
      });
    }
    return renderFilteredPage({
      title: city ? `${city} listings` : "City listings",
      copy: "A city wise listing page for nearby products and services.",
      filter: (listing) => listing.city === city,
      chips: unique(listings.filter((listing) => listing.city === city).map((listing) => listing.category)).map((category) =>
        el("a", { className: "chip-button", href: `#/city/${slug(city)}/category/${slug(category)}`, text: category })
      )
    });
  }

  renderHome();
}

closeRegister.addEventListener("click", () => registerModal.close());
registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const user = Object.fromEntries(new FormData(registerForm).entries());
  saveUser({ id: crypto.randomUUID(), ...user, joinedAt: new Date().toISOString() });
  registerModal.close();
  registerForm.reset();
  showToast("Login saved locally. You can now post and contact sellers.");
  renderAuthActions();
  route();
});

window.addEventListener("hashchange", route);
renderAuthActions();
route();
