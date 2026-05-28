/**
 * mandiService.js
 * ---------------
 * Live Indian Agricultural Market (Mandi) Price Service.
 *
 * Data Sources:
 *   1. Primary  → api.data.gov.in (AGMARKNET) — requires user's own API key.
 *   2. Fallback → Hardcoded wholesale baseline from Madurai APMC (May 2026 reports).
 *
 * Prices stored as wholesale ₹/kg. Unit conversion is applied per product unit string.
 */

// ---------------------------------------------------------------------------
// Mandi Locations (market multipliers applied to base Madurai wholesale rates)
// ---------------------------------------------------------------------------
export const MANDI_LOCATIONS = [
  { id: 'madurai',   label: 'Madurai (Mattuthavani APMC)',  multiplier: 1.00 },
  { id: 'chennai',   label: 'Chennai (Koyambedu APMC)',     multiplier: 1.12 },
  { id: 'bengaluru', label: 'Bengaluru (K.R. Market APMC)', multiplier: 1.08 },
  { id: 'delhi',     label: 'Delhi (Azadpur APMC)',         multiplier: 1.20 },
  { id: 'mumbai',    label: 'Mumbai (Vashi APMC)',          multiplier: 1.18 },
  { id: 'kolkata',   label: 'Kolkata (Koley Market)',       multiplier: 1.10 },
];

// ---------------------------------------------------------------------------
// Baseline Wholesale Rates (₹ per kg) — sourced from Madurai May 2026 reports
// ---------------------------------------------------------------------------
const BASELINE_RATES = {
  // ── Vegetables ──────────────────────────────────────────────────────────
  'Organic Tomatoes':             32,
  'Green Bell Peppers':           80,   // capsicum premium
  'Fresh Red Onions':             21,
  'Sweet Orange Carrots':         46,
  'Fresh Jyoti Potatoes':         21,
  'Fresh Cauliflower':            27,   // per head ~500g → 54/head; stored per kg
  'Crisp Green Cabbage':          27,   // per head ~800g → 22/head; stored per kg
  'Fresh Palak (Spinach)':        25,   // per bunch ~250g
  'Fresh Coriander Leaves':       40,   // per bunch ~100g
  'Aromatic Mint Leaves':         40,   // per bunch ~100g
  'Tender Ladies Finger (Okra)':  41,
  'Purple Round Brinjal':         30,
  'Crisp Salad Cucumber':         18,
  'Peeled Garlic Cloves':        125,
  'Fresh Spicy Ginger':           79,
  'Spicy Green Chilies':          51,
  'Juicy Lemons':                 60,
  'Fresh Bottle Gourd (Lauki)':   18,
  'Fresh Bitter Gourd (Karela)':  39,
  'Tender French Beans':          64,
  'Fresh Green Broccoli':         80,
  'Fresh Button Mushrooms':       90,
  'Fresh Organic Beetroot':       40,
  'Fresh Drumsticks (Moringa)':   40,
  'Sweet Yellow Pumpkin':         20,

  // ── Fruits ──────────────────────────────────────────────────────────────
  'Assorted Apples':             110,
  'Organic Bananas':              30,
  'Sweet Sugar Baby Watermelon':  15,
  'Seedless Black Grapes':        80,
  'Alphonso Mangoes':            160,
  'Fresh Pomegranate (Anar)':    120,
  'Organic Honey Papaya':         35,
  'Sweet Pineapple':              35,
  'Fresh Pink Guava':             55,
  'Seedless Green Grapes':        75,
  'Nagpur Sweet Oranges':         85,
  'Yelakki Bananas':              45,
  'Mahabaleshwar Strawberries':  280,   // per kg wholesale
  'Fresh Custard Apple (Seethaphal)': 90,
  'Sweet Chikoo (Sapodilla)':     55,
  'Exotic Zespri Kiwi':          240,
  'Exotic Dragon Fruit':         180,
  'Sweet Muskmelon (Kharbuj)':    20,
  'Fresh Red Plums':             220,

  // ── Juices ──────────────────────────────────────────────────────────────
  'Tropical Fusion Juice':        85,   // fixed retail price
  'Cold-Pressed Orange Juice':    75,   // fixed retail price
};

// ---------------------------------------------------------------------------
// Unit-to-kg conversion factors (how many kg does one "unit" represent)
// ---------------------------------------------------------------------------
const UNIT_KG_MAP = {
  '1kg':    1,
  '500g':   0.5,
  '250g':   0.25,
  '200g':   0.2,
  '300ml':  0.3,   // juices — use fixed retail price
  '1pc':    0.5,   // average single fruit/veg weight ~500g
  '3pcs':   0.4,   // 3 kiwis ≈ 400g
  '12 pcs': 1.2,   // dozen bananas
  '1 bunch':0.15,  // fresh herbs/leaves bunch
  '1 pack': 0.25,  // mushroom pack
};

// ---------------------------------------------------------------------------
// Retail markup factor over wholesale (local market markup ~45%)
// ---------------------------------------------------------------------------
const RETAIL_MARKUP = 1.45;

// ---------------------------------------------------------------------------
// Price rounding helper — round to nearest ₹5 for cleaner display
// ---------------------------------------------------------------------------
const roundTo5 = (n) => Math.max(5, Math.round(n / 5) * 5);

// ---------------------------------------------------------------------------
// Compute retail price for a product given a mandi location multiplier
// ---------------------------------------------------------------------------
export function computePrice(product, locationMultiplier = 1.0) {
  const baseWholesalePerKg = BASELINE_RATES[product.name];

  // Juices have fixed retail prices — skip wholesale calculation
  if (product.category === 'juices' || !baseWholesalePerKg) {
    return product.price;
  }

  const kgFactor = UNIT_KG_MAP[product.unit] ?? 0.5;

  // wholesale cost for this unit
  const wholesaleCost = baseWholesalePerKg * kgFactor;

  // apply location and retail markup
  const retailPrice = wholesaleCost * locationMultiplier * RETAIL_MARKUP;

  return roundTo5(retailPrice);
}

// ---------------------------------------------------------------------------
// Agmarknet API adapter (api.data.gov.in)
// Resource ID: 9ef84268-d588-465a-a308-a864a43d0070  (Daily Mandi Prices)
// ---------------------------------------------------------------------------
const AGMARKNET_RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070';
const AGMARKNET_BASE_URL = 'https://api.data.gov.in/resource';

/**
 * Fetch live wholesale prices from AGMARKNET for a given state.
 * Returns a map of { commodityName: modalPrice }.
 *
 * @param {string} apiKey   - data.gov.in API key
 * @param {string} state    - e.g. 'Tamil Nadu'
 * @returns {Promise<Object>}
 */
export async function fetchLiveMandiRates(apiKey, state = 'Tamil Nadu') {
  const url = `${AGMARKNET_BASE_URL}/${AGMARKNET_RESOURCE_ID}?api-key=${apiKey}&format=json&limit=100&filters[State]=${encodeURIComponent(state)}`;

  const response = await fetch(url);
  if (!response.ok) throw new Error(`AGMARKNET API error: ${response.status}`);

  const json = await response.json();
  const records = json.records ?? [];

  const rateMap = {};
  records.forEach((rec) => {
    const commodity = rec.commodity?.trim();
    const modal = parseFloat(rec.modal_price ?? rec.modalPrice ?? rec.Modal_Price ?? 0);
    if (commodity && modal > 0) {
      rateMap[commodity.toLowerCase()] = modal;
    }
  });
  return rateMap;
}

/**
 * Merge live Agmarknet rates into the BASELINE_RATES map.
 * Keys in the live feed are fuzzy-matched by substring.
 * Returns the merged rate object.
 *
 * @param {Object} liveRates  - { commodityName: modalPrice }
 */
export function mergeLiveRates(liveRates) {
  const merged = { ...BASELINE_RATES };
  Object.entries(liveRates).forEach(([commodity, price]) => {
    Object.keys(merged).forEach((key) => {
      if (key.toLowerCase().includes(commodity) || commodity.includes(key.toLowerCase().split(' ')[0])) {
        // live modal price is wholesale; keep it
        merged[key] = price;
      }
    });
  });
  return merged;
}

// ---------------------------------------------------------------------------
// localStorage helpers for persisting user's API key
// ---------------------------------------------------------------------------
export const getStoredApiKey = () => localStorage.getItem('mandi_api_key') ?? '';
export const saveApiKey = (key) => localStorage.setItem('mandi_api_key', key);

// ---------------------------------------------------------------------------
// State → Mandi location mapping
// ---------------------------------------------------------------------------
export const LOCATION_STATE_MAP = {
  madurai:   'Tamil Nadu',
  chennai:   'Tamil Nadu',
  bengaluru: 'Karnataka',
  delhi:     'Delhi',
  mumbai:    'Maharashtra',
  kolkata:   'West Bengal',
};
