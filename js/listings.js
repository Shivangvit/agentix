/* ═══════════════════════════════════════════════
   LISTINGS DATABASE
   ═══════════════════════════════════════════════ */

const LISTINGS = [
  {
    id: 1,
    title: "Luxury 3BHK in Koramangala",
    city: "Bangalore", area: "Koramangala", pin: "560034",
    type: "Residential", subtype: "Apartment",
    purpose: "both", price: 14500000, priceLabel: "₹1.45 Cr",
    status: "Available", bedrooms: 3, sqft: 1850,
    amenities: ["Pool", "Gym", "Parking", "Clubhouse"],
    description: "Premium apartment with lake view in heart of Koramangala",
    emoji: "🏢", bgColor: "rgba(46,204,138,.1)"
  },
  {
    id: 2,
    title: "4BHK Villa in Whitefield",
    city: "Bangalore", area: "Whitefield", pin: "560066",
    type: "Residential", subtype: "Villa",
    purpose: "buy", price: 32000000, priceLabel: "₹3.2 Cr",
    status: "Available", bedrooms: 4, sqft: 3200,
    amenities: ["Garden", "Pool", "Parking", "Smart Home"],
    description: "Gated villa community with premium amenities",
    emoji: "🏡", bgColor: "rgba(46,204,138,.1)"
  },
  {
    id: 3,
    title: "Tech Park Office in Electronic City",
    city: "Bangalore", area: "Electronic City", pin: "560100",
    type: "Commercial", subtype: "Office",
    purpose: "rent", price: 85000, priceLabel: "₹85K/mo",
    status: "Available", bedrooms: 0, sqft: 2500,
    amenities: ["Parking", "Cafeteria", "24/7 Security", "Power Backup"],
    description: "Grade-A office space in IT hub",
    emoji: "🏢", bgColor: "rgba(201,168,76,.1)"
  },
  {
    id: 4,
    title: "Co-working Space in Indiranagar",
    city: "Bangalore", area: "Indiranagar", pin: "560038",
    type: "Commercial", subtype: "Co-working",
    purpose: "rent", price: 15000, priceLabel: "₹15K/seat/mo",
    status: "Available", bedrooms: 0, sqft: 5000,
    amenities: ["WiFi", "Meeting Rooms", "Pantry", "Events"],
    description: "Premium co-working in trendy Indiranagar",
    emoji: "💼", bgColor: "rgba(201,168,76,.1)"
  },
  {
    id: 5,
    title: "3BHK in Koregaon Park",
    city: "Pune", area: "Koregaon Park", pin: "411001",
    type: "Residential", subtype: "Apartment",
    purpose: "both", price: 11200000, priceLabel: "₹1.12 Cr",
    status: "Available", bedrooms: 3, sqft: 1650,
    amenities: ["Pool", "Gym", "Garden", "Club"],
    description: "Upscale apartment in Pune's prime locality",
    emoji: "🏢", bgColor: "rgba(46,204,138,.1)"
  },
  {
    id: 6,
    title: "Row House in Baner",
    city: "Pune", area: "Baner", pin: "411045",
    type: "Residential", subtype: "Row House",
    purpose: "buy", price: 18500000, priceLabel: "₹1.85 Cr",
    status: "Sold", bedrooms: 4, sqft: 2400,
    amenities: ["Garden", "Parking", "Terrace"],
    description: "Spacious row house in fast-growing Baner",
    emoji: "🏘", bgColor: "rgba(46,204,138,.1)"
  },
  {
    id: 7,
    title: "IT Office in Hinjewadi",
    city: "Pune", area: "Hinjewadi", pin: "411057",
    type: "Commercial", subtype: "Office",
    purpose: "rent", price: 120000, priceLabel: "₹1.2L/mo",
    status: "Available", bedrooms: 0, sqft: 3500,
    amenities: ["Parking", "Power Backup", "Fiber Internet", "HVAC"],
    description: "Plug-and-play office in Hinjewadi Phase 2",
    emoji: "🏗", bgColor: "rgba(201,168,76,.1)"
  },
  {
    id: 8,
    title: "Retail Space in Kharadi",
    city: "Pune", area: "Kharadi", pin: "411014",
    type: "Commercial", subtype: "Retail",
    purpose: "rent", price: 95000, priceLabel: "₹95K/mo",
    status: "Rented", bedrooms: 0, sqft: 1200,
    amenities: ["Street Facing", "Parking", "AC"],
    description: "High-footfall retail in EON Free Zone area",
    emoji: "🛍", bgColor: "rgba(201,168,76,.1)"
  },
  {
    id: 9,
    title: "4BHK in DLF Phase 1",
    city: "Gurugram", area: "DLF Phase 1", pin: "122002",
    type: "Residential", subtype: "Apartment",
    purpose: "both", price: 28000000, priceLabel: "₹2.8 Cr",
    status: "Available", bedrooms: 4, sqft: 2800,
    amenities: ["Concierge", "Pool", "Gym", "Valet"],
    description: "Ultra-luxury apartment on Golf Course Road",
    emoji: "🏢", bgColor: "rgba(46,204,138,.1)"
  },
  {
    id: 10,
    title: "3BHK in Sector 56",
    city: "Gurugram", area: "Sector 56", pin: "122011",
    type: "Residential", subtype: "Apartment",
    purpose: "rent", price: 55000, priceLabel: "₹55K/mo",
    status: "Available", bedrooms: 3, sqft: 1950,
    amenities: ["Gym", "Park", "Parking", "Metro Access"],
    description: "Well-connected apartment near Rapid Metro",
    emoji: "🏠", bgColor: "rgba(46,204,138,.1)"
  },
  {
    id: 11,
    title: "Warehouse in Manesar",
    city: "Gurugram", area: "Manesar", pin: "122051",
    type: "Commercial", subtype: "Warehouse",
    purpose: "rent", price: 250000, priceLabel: "₹2.5L/mo",
    status: "Available", bedrooms: 0, sqft: 10000,
    amenities: ["Loading Bays", "24/7 Security", "Fire Safety"],
    description: "Industrial warehouse on NH-8 corridor",
    emoji: "🏭", bgColor: "rgba(201,168,76,.1)"
  },
  {
    id: 12,
    title: "Office in Cyber City",
    city: "Gurugram", area: "Cyber City", pin: "122002",
    type: "Commercial", subtype: "Office",
    purpose: "both", price: 45000000, priceLabel: "₹4.5 Cr / ₹3L/mo",
    status: "Available", bedrooms: 0, sqft: 4500,
    amenities: ["Parking", "Metro", "Cafeteria", "Fiber"],
    description: "Premium office space in DLF Cyber City hub",
    emoji: "🏙", bgColor: "rgba(201,168,76,.1)"
  },
  {
    id: 13,
    title: "2BHK in HSR Layout",
    city: "Bangalore", area: "HSR Layout", pin: "560102",
    type: "Residential", subtype: "Apartment",
    purpose: "rent", price: 32000, priceLabel: "₹32K/mo",
    status: "Rented", bedrooms: 2, sqft: 1100,
    amenities: ["Gym", "Parking", "Security"],
    description: "Modern 2BHK ideal for young professionals",
    emoji: "🏠", bgColor: "rgba(46,204,138,.1)"
  },
  {
    id: 14,
    title: "Penthouse in Magarpatta",
    city: "Pune", area: "Magarpatta", pin: "411013",
    type: "Residential", subtype: "Apartment",
    purpose: "buy", price: 42000000, priceLabel: "₹4.2 Cr",
    status: "Available", bedrooms: 5, sqft: 4500,
    amenities: ["Rooftop Pool", "Private Elevator", "Smart Home", "Concierge"],
    description: "Ultra-luxury penthouse with city views",
    emoji: "🌆", bgColor: "rgba(46,204,138,.1)"
  }
];

const AGENTS = [
  { name: "Priya Sharma",  city: "Bangalore", color: "var(--grn)",  emoji: "👩‍💼" },
  { name: "Amit Rathi",    city: "Pune",      color: "var(--gold)", emoji: "👨‍💼" },
  { name: "Rahul Verma",   city: "Gurugram",  color: "var(--blue)", emoji: "🧑‍💼" }
];

const FLOW_STEPS = [
  "Purpose (Buy / Sell / Rent)",
  "Client name",
  "City (Bangalore / Pune / Gurugram)",
  "Property type & subtype",
  "Budget range",
  "Preferred area / locality",
  "Configuration (BHK / sqft)",
  "Timeline",
  "Phone number",
  "Summary & confirmation"
];

/* ─── Render: Listings ─── */
function renderListings() {
  const city   = document.getElementById('filterCity').value;
  const type   = document.getElementById('filterType').value;
  const status = document.getElementById('filterStatus').value;

  const filtered = LISTINGS.filter(l => {
    if (city   !== 'all' && l.city   !== city)   return false;
    if (type   !== 'all' && l.type   !== type)   return false;
    if (status !== 'all' && l.status !== status) return false;
    return true;
  });

  document.getElementById('listingsContainer').innerHTML = filtered.map(l => `
    <div class="listing-card">
      <div class="lc-emoji" style="background:${l.bgColor}">${l.emoji}</div>
      <div class="lc-info">
        <div class="lc-title">${l.title}</div>
        <div class="lc-area">${l.area}, ${l.city} · ${l.pin}</div>
        <div class="lc-bottom">
          <span class="lc-price">${l.priceLabel}</span>
          <span class="lc-badge ${l.status.toLowerCase()}">${l.status}</span>
          <span class="lc-badge ${l.type === 'Residential' ? 'res' : 'com'}">${l.type}</span>
          ${l.bedrooms ? `<span class="lc-badge res">${l.bedrooms}BHK</span>` : ''}
          <span class="lc-badge com">${l.sqft} sqft</span>
        </div>
      </div>
    </div>
  `).join('');
}
