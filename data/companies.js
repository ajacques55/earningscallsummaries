// One entry per company one-pager. To add a company: add an object here,
// drop its page in /companies, and set status to "live".
// groups: any of fortune100, top10, tmt, healthcare, fig, industrials, transport, consumer, energy, realestate
window.GROUPS = [
  { id: "sp500", label: "S&P 500", blurb: "All 500 S&P 500 companies. Every company has a one-page summary built from the earnings call transcript, or from the release and filings where no call was held." },
  { id: "fortune100", label: "Fortune 100",             blurb: "US companies on the 2026 Fortune 100 (ranked by revenue). Berkshire Hathaway, mutual insurers, Fannie Mae and Freddie Mac hold no earnings calls and are skipped." },
  { id: "top10",      label: "Top 10 by Market Cap",       blurb: "The 10 largest US companies by market cap as of the Nov 27, 2026 close (finhacker.cz)." },
  { id: "tmt",        label: "TMT",                          blurb: "Technology, media and telecom." },
  { id: "healthcare", label: "Healthcare",                   blurb: "Pharma, biotech, managed care and devices." },
  { id: "biopharma", label: "Biopharma", blurb: "Large-cap pharma and biotech." },
  { id: "healthservices", label: "Health Services & Managed Care", blurb: "Health insurers, hospitals and drug distributors." },
  { id: "fig",        label: "Financial Institutions (FIG)", blurb: "Banks, asset managers, insurers, exchanges and payments." },
  { id: "banks", label: "Banks", blurb: "Money-center banks, large regional banks and card lenders." },
  { id: "insurance", label: "Insurance", blurb: "Property and casualty, life and retirement insurers." },
  { id: "industrials",label: "Industrials",                  blurb: "Aerospace, machinery and diversified industrials." },
  { id: "aerospace", label: "Aerospace & Defense", blurb: "Defense primes, commercial aerospace and engines." },
  { id: "autos", label: "Autos", blurb: "Automakers." },
  { id: "transport",  label: "Transportation & Logistics",   blurb: "Parcel, rail, airlines and freight." },
  { id: "consumer",   label: "Consumer & Retail",            blurb: "Retailers, food, apparel and consumer brands." },
  { id: "energy",     label: "Energy & Natural Resources",   blurb: "Oil and gas, power, metals and mining." },
  { id: "utilities", label: "Utilities", blurb: "Regulated and independent power, gas and water utilities." },
  { id: "materials", label: "Materials", blurb: "Chemicals, metals, mining, packaging and construction materials." },
  { id: "realestate", label: "Real Estate",                  blurb: "REITs and real estate operators." }
];

window.COMPANIES = [
  {
    name: "Apple Inc.", ticker: "AAPL", groups: ["sp500", "tmt", "fortune100", "top10", "consumer"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 2, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, next day", value: "-1.90%" } ],
    href: "companies/apple-q4-fy26.html"
  },
  {
    name: "Eli Lilly", ticker: "LLY", groups: ["sp500", "healthcare", "fortune100", "top10", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+39%" }, { label: "Stock, call day", value: "+6.63%" } ],
    href: "companies/lilly-q3-26.html"
  },

  {
    name: "JPMorgan Chase", ticker: "JPM", groups: ["sp500", "fig", "fortune100", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 13, 2026", read: "Mixed",
    stats: [ { label: "NII", value: "+13%" }, { label: "Stock, call day", value: "-0.9%" } ],
    href: "companies/jpm-q3-26.html"
  },

  {
    name: "GE Aerospace", ticker: "GE", groups: ["sp500", "industrials", "transport", "aerospace"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Orders", value: "+49%" }, { label: "Stock, call day", value: "-3.7%" } ],
    href: "companies/ge-q3-26.html"
  },

  {
    name: "Union Pacific", ticker: "UNP", groups: ["sp500", "transport", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+15%" }, { label: "Stock, call day", value: "+3.6%" } ],
    href: "companies/unp-q3-26.html"
  },

  {
    name: "UPS", ticker: "UPS", groups: ["sp500", "transport", "industrials", "fortune100", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6.7%" }, { label: "Stock, call day", value: "+5.8%" } ],
    href: "companies/ups-q3-26.html"
  },

  {
    name: "Caterpillar", ticker: "CAT", groups: ["sp500", "industrials", "fortune100", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+17%" }, { label: "Stock, call day", value: "-9.3%" } ],
    href: "companies/cat-q3-26.html"
  },

  {
    name: "Bank of America", ticker: "BAC", groups: ["sp500", "fig", "fortune100", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 14, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+3%" }, { label: "Stock, call day", value: "-4.8%" } ],
    href: "companies/bac-q3-26.html"
  },

  {
    name: "Johnson & Johnson", ticker: "JNJ", groups: ["sp500", "healthcare", "fortune100", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 13, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5.9%" }, { label: "Stock, call day", value: "-5.7%" } ],
    href: "companies/jnj-q3-26.html"
  },

  {
    name: "Goldman Sachs", ticker: "GS", groups: ["sp500", "fig", "fortune100", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 13, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+23%" }, { label: "Stock, call day", value: "-0.2%" } ],
    href: "companies/gs-q3-26.html"
  },

  {
    name: "NVIDIA", ticker: "NVDA", groups: ["sp500", "tmt", "fortune100", "top10"], status: "live",
    quarter: "Q3 FY2027", callDate: "Nov 17, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+103%" }, { label: "Stock, next day", value: "-2.9%" } ],
    href: "companies/nvda-q3-fy27.html"
  },

  {
    name: "Microsoft", ticker: "MSFT", groups: ["sp500", "tmt", "fortune100", "top10"], status: "live",
    quarter: "Q1 FY2027", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+19%" }, { label: "Stock, call day", value: "-0.1%" } ],
    href: "companies/msft-q1-fy27.html"
  },

  {
    name: "Alphabet", ticker: "GOOGL", groups: ["sp500", "tmt", "fortune100", "top10"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+25%" }, { label: "Stock, next day", value: "-12.6%" } ],
    href: "companies/googl-q3-26.html"
  },

  {
    name: "Amazon", ticker: "AMZN", groups: ["sp500", "consumer", "tmt", "fortune100", "top10", "transport"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, next day", value: "-1.41%" } ],
    href: "companies/amzn-q3-26.html"
  },

  {
    name: "Meta Platforms", ticker: "META", groups: ["sp500", "tmt", "fortune100", "top10"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+26%" }, { label: "Stock, next day", value: "-7.0%" } ],
    href: "companies/meta-q3-26.html"
  },

  {
    name: "Tesla", ticker: "TSLA", groups: ["sp500", "consumer", "fortune100", "top10", "autos"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "flat" }, { label: "Stock, next day", value: "-3.1%" } ],
    href: "companies/tsla-q3-26.html"
  },

  {
    name: "SpaceX", ticker: "SPCX", groups: ["tmt", "top10"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+161%" }, { label: "Stock, next day", value: "+7.8%" } ],
    href: "companies/spcx-q3-26.html"
  },

  {
    name: "Broadcom", ticker: "AVGO", groups: ["sp500", "tmt", "fortune100", "top10"], status: "live",
    quarter: "Q3 FY2026", callDate: "Sep 2, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+86%" }, { label: "Stock, next day", value: "-2.7%" } ],
    href: "companies/avgo-q3-fy26.html"
  },

  {
    name: "UnitedHealth Group", ticker: "UNH", groups: ["sp500", "healthcare", "fig", "fortune100", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 13, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$4.69" }, { label: "Stock, call day", value: "-0.2%" } ],
    href: "companies/unh-q3-26.html"
  },

  {
    name: "Walmart", ticker: "WMT", groups: ["sp500", "consumer", "fortune100"], status: "live",
    quarter: "Q3 FY2027", callDate: "Nov 19, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5.2%" }, { label: "Stock, call day", value: "-1.0%" } ],
    href: "companies/wmt-q3-fy27.html"
  },

  {
    name: "Home Depot", ticker: "HD", groups: ["sp500", "consumer", "fortune100"], status: "live",
    quarter: "Q3 FY2026", callDate: "Nov 17, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+4.9%" }, { label: "Stock, call day", value: "-2.4%" } ],
    href: "companies/hd-q3-fy26.html"
  },

  {
    name: "Exxon Mobil", ticker: "XOM", groups: ["sp500", "energy", "fortune100"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$4.23" }, { label: "Stock, call day", value: "+2.2%" } ],
    href: "companies/xom-q3-26.html"
  },

  {
    name: "Chevron", ticker: "CVX", groups: ["sp500", "energy", "fortune100"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$5.28" }, { label: "Stock, call day", value: "+1.8%" } ],
    href: "companies/cvx-q3-26.html"
  },

  {
    name: "Prologis", ticker: "PLD", groups: ["sp500", "realestate", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 15, 2026", read: "Mixed",
    stats: [ { label: "Core FFO", value: "$1.60" }, { label: "Stock, call day", value: "-2.7%" } ],
    href: "companies/pld-q3-26.html"
  },

  {
    name: "American Tower", ticker: "AMT", groups: ["sp500", "realestate", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "AFFO / share", value: "$2.87" }, { label: "Stock, same day", value: "-2.36%" } ],
    href: "companies/amt-q3-26.html"
  },

  {
    name: "Citigroup", ticker: "C", groups: ["sp500", "fig", "fortune100", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 13, 2026", read: "Mixed",
    stats: [ { label: "EPS", value: "$2.85" }, { label: "Stock, call day", value: "-5.6%" } ],
    href: "companies/c-q3-26.html"
  },

  {
    name: "Costco", ticker: "COST", groups: ["sp500", "consumer", "fortune100"], status: "live",
    quarter: "Q4 FY2026", callDate: "Sep 24, 2026", read: "Positive",
    stats: [ { label: "EPS", value: "$6.75" }, { label: "Stock, next day", value: "+2.9%" } ],
    href: "companies/cost-q4-fy26.html"
  },

  {
    name: "Marriott International", ticker: "MAR", groups: ["sp500", "consumer", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 2, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$3.02" }, { label: "Stock, call day", value: "+4.3%" } ],
    href: "companies/mar-q3-26.html"
  },

  {
    name: "Delta Air Lines", ticker: "DAL", groups: ["sp500", "transport", "industrials", "fortune100"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 9, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$1.72" }, { label: "Stock, call day", value: "+0.0%" } ],
    href: "companies/dal-q3-26.html"
  },

  {
    name: "Mastercard", ticker: "MA", groups: ["sp500", "fig", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$5.31" }, { label: "Stock, call day", value: "+4.2%" } ],
    href: "companies/ma-q3-26.html"
  },

  {
    name: "Visa", ticker: "V", groups: ["sp500", "fig", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$3.48" }, { label: "Stock, call day", value: "-0.6%" } ],
    href: "companies/v-q4-fy26.html"
  },

  {
    name: "AMD", ticker: "AMD", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Non-GAAP EPS", value: "$2.09" }, { label: "Stock, next day", value: "+1.01%" } ],
    href: "companies/amd-q3-26.html"
  },

  {
    name: "Micron Technology", ticker: "MU", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Sep 30, 2026", read: "Positive",
    stats: [ { label: "EPS", value: "$33.42" }, { label: "Stock, next day", value: "+3.0%" } ],
    href: "companies/mu-q4-fy26.html"
  },

  {
    name: "Morgan Stanley", ticker: "MS", groups: ["sp500", "fig", "fortune100", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 14, 2026", read: "Mixed",
    stats: [ { label: "EPS", value: "$3.03" }, { label: "Stock, call day", value: "-2.7%" } ],
    href: "companies/ms-q3-26.html"
  },

  {
    name: "Wells Fargo", ticker: "WFC", groups: ["sp500", "fig", "fortune100", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 13, 2026", read: "Mixed",
    stats: [ { label: "EPS", value: "$1.87" }, { label: "Stock, call day", value: "-3.1%" } ],
    href: "companies/wfc-q3-26.html"
  },

  {
    name: "FedEx", ticker: "FDX", groups: ["sp500", "transport", "industrials", "fortune100"], status: "live",
    quarter: "Q3 CY2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$3.74" }, { label: "Stock, next day", value: "+1.1%" } ],
    href: "companies/fdx-q3-cy26.html"
  },

  {
    name: "McDonald's", ticker: "MCD", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$3.57" }, { label: "Stock, call day", value: "+6.5%" } ],
    href: "companies/mcd-q3-26.html"
  },

  {
    name: "RTX", ticker: "RTX", groups: ["sp500", "industrials", "fortune100", "transport", "aerospace"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$2.26" }, { label: "Stock, call day", value: "+0.6%" } ],
    href: "companies/rtx-q3-26.html"
  },

  {
    name: "ConocoPhillips", ticker: "COP", groups: ["sp500", "energy", "fortune100"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$3.27" }, { label: "Stock, next day", value: "+0.6%" } ],
    href: "companies/cop-q3-26.html"
  },

  {
    name: "Equinix", ticker: "EQIX", groups: ["sp500", "realestate", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "AFFO / share", value: "$11.64" }, { label: "Stock, next day", value: "+2.9%" } ],
    href: "companies/eqix-q3-26.html"
  },

  {
    name: "AbbVie", ticker: "ABBV", groups: ["sp500", "healthcare", "fortune100", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$3.82" }, { label: "Stock, call day", value: "+1.4%" } ],
    href: "companies/abbv-q3-26.html"
  },

  {
    name: "Merck", ticker: "MRK", groups: ["sp500", "healthcare", "fortune100", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+5%" }, { label: "Stock, call day", value: "+3.8%" } ],
    href: "companies/mrk-q3-26.html"
  },

  {
    name: "Pfizer", ticker: "PFE", groups: ["sp500", "healthcare", "fortune100", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "~0%" }, { label: "Stock, call day", value: "-2.2%" } ],
    href: "companies/pfe-q3-26.html"
  },

  {
    name: "Chubb", ticker: "CB", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+1.9% NPW" }, { label: "Stock, next day", value: "+2.5%" } ],
    href: "companies/cb-q3-26.html"
  },

  {
    name: "PayPal", ticker: "PYPL", groups: ["sp500", "fig", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+2%" }, { label: "Stock, call day", value: "+2.0%" } ],
    href: "companies/pypl-q3-26.html"
  },

  {
    name: "Deere & Company", ticker: "DE", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 25, 2026", read: "Mixed",
    stats: [ { label: "Q4 EPS", value: "$3.89" }, { label: "Stock, next day", value: "+2.1%" } ],
    href: "companies/de-q4-fy26.html"
  },

  {
    name: "United Airlines", ticker: "UAL", groups: ["sp500", "transport", "industrials", "fortune100"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$2.54" }, { label: "Stock, next day", value: "+4.0%" } ],
    href: "companies/ual-q3-26.html"
  },

  {
    name: "CSX", ticker: "CSX", groups: ["sp500", "transport", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, next day", value: "+6.8%" } ],
    href: "companies/csx-q3-26.html"
  },

  {
    name: "J.B. Hunt", ticker: "JBHT", groups: ["sp500", "transport", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 15, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+20%" }, { label: "Stock, next day", value: "-2.8%" } ],
    href: "companies/jbht-q3-26.html"
  },

  {
    name: "CVS Health", ticker: "CVS", groups: ["sp500", "fortune100", "healthcare", "consumer", "fig", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5.4%" }, { label: "Stock, call day", value: "-12.5%" } ],
    href: "companies/cvs-q3-26.html"
  },

  {
    name: "McKesson", ticker: "MCK", groups: ["sp500", "fortune100", "healthcare", "healthservices"], status: "live",
    quarter: "Q2 FY2027", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8%" }, { label: "Stock, next day", value: "+0.2%" } ],
    href: "companies/mck-q2-fy27.html"
  },

  {
    name: "The Cigna Group", ticker: "CI", groups: ["sp500", "fortune100", "healthcare", "fig", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, call day", value: "-1.3%" } ],
    href: "companies/ci-q3-26.html"
  },

  {
    name: "Elevance Health", ticker: "ELV", groups: ["sp500", "fortune100", "healthcare", "fig", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+0.7%" }, { label: "Stock, call day", value: "-1.4%" } ],
    href: "companies/elv-q3-26.html"
  },

  {
    name: "Cencora", ticker: "COR", groups: ["sp500", "fortune100", "healthcare", "healthservices"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, call day", value: "+4.0%" } ],
    href: "companies/cor-q4-fy26.html"
  },

  {
    name: "Cardinal Health", ticker: "CAH", groups: ["sp500", "fortune100", "healthcare", "healthservices"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+5%" }, { label: "Stock, call day", value: "+2.2%" } ],
    href: "companies/cah-q1-fy27.html"
  },

  {
    name: "Centene", ticker: "CNC", groups: ["sp500", "fortune100", "healthcare", "fig", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+0.5%" }, { label: "Stock, call day", value: "+1.0%" } ],
    href: "companies/cnc-q3-26.html"
  },

  {
    name: "Humana", ticker: "HUM", groups: ["sp500", "fortune100", "healthcare", "fig", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 6, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "-$0.70" }, { label: "Stock, call day", value: "+5.3%" } ],
    href: "companies/hum-q3-26.html"
  },

  {
    name: "Ford Motor", ticker: "F", groups: ["sp500", "fortune100", "consumer", "industrials", "autos"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-2%" }, { label: "Stock, next day", value: "+3.4%" } ],
    href: "companies/f-q3-26.html"
  },

  {
    name: "General Motors", ticker: "GM", groups: ["sp500", "fortune100", "consumer", "industrials", "autos"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+2.9%" }, { label: "Stock, call day", value: "-6.8%" } ],
    href: "companies/gm-q3-26.html"
  },

  {
    name: "Verizon", ticker: "VZ", groups: ["sp500", "fortune100", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 26, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$1.31" }, { label: "Stock, call day", value: "-3.5%" } ],
    href: "companies/vz-q3-26.html"
  },

  {
    name: "AT&T", ticker: "T", groups: ["sp500", "fortune100", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$0.65" }, { label: "Stock, call day", value: "-6.4%" } ],
    href: "companies/t-q3-26.html"
  },

  {
    name: "Comcast", ticker: "CMCSA", groups: ["sp500", "fortune100", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+0.5% pf" }, { label: "Stock, call day", value: "+3.4%" } ],
    href: "companies/cmcsa-q3-26.html"
  },

  {
    name: "Walt Disney", ticker: "DIS", groups: ["sp500", "fortune100", "tmt", "consumer"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 17, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+16%" }, { label: "Stock, call day", value: "-1.5%" } ],
    href: "companies/dis-q4-fy26.html"
  },

  {
    name: "Target", ticker: "TGT", groups: ["sp500", "fortune100", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 18, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$2.65" }, { label: "Stock, call day", value: "+4.0%" } ],
    href: "companies/tgt-q3-26.html"
  },

  {
    name: "Lowe's", ticker: "LOW", groups: ["sp500", "fortune100", "consumer"], status: "live",
    quarter: "Q3 FY2026", callDate: "Nov 18, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+9.3%" }, { label: "Stock, call day", value: "+1.1%" } ],
    href: "companies/low-q3-26.html"
  },

  {
    name: "Boeing", ticker: "BA", groups: ["sp500", "fortune100", "industrials", "aerospace"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+4%" }, { label: "Stock, call day", value: "-10.7%" } ],
    href: "companies/ba-q3-26.html"
  },

  {
    name: "Lockheed Martin", ticker: "LMT", groups: ["sp500", "fortune100", "industrials", "aerospace"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+11%" }, { label: "Stock, call day", value: "+7.0%" } ],
    href: "companies/lmt-q3-26.html"
  },

  {
    name: "General Dynamics", ticker: "GD", groups: ["sp500", "fortune100", "industrials", "aerospace"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+12.9%" }, { label: "Stock, call day", value: "+0.5%" } ],
    href: "companies/gd-q3-26.html"
  },

  {
    name: "Uber", ticker: "UBER", groups: ["sp500", "fortune100", "tmt", "transport"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Gross bookings", value: "$59.8B" }, { label: "Stock, call day", value: "+4.9%" } ],
    href: "companies/uber-q3-26.html"
  },

  {
    name: "Phillips 66", ticker: "PSX", groups: ["sp500", "fortune100", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$14.08" }, { label: "Stock, call day", value: "+1.9%" } ],
    href: "companies/psx-q3-26.html"
  },

  {
    name: "Marathon Petroleum", ticker: "MPC", groups: ["sp500", "fortune100", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$26.93" }, { label: "Stock, call day", value: "-0.7%" } ],
    href: "companies/mpc-q3-26.html"
  },

  {
    name: "Valero Energy", ticker: "VLO", groups: ["sp500", "fortune100", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$23.90" }, { label: "Stock, call day", value: "-2.4%" } ],
    href: "companies/vlo-q3-26.html"
  },

  {
    name: "Kroger", ticker: "KR", groups: ["sp500", "fortune100", "consumer"], status: "live",
    quarter: "Q2 FY2026", callDate: "Sep 11, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$1.09" }, { label: "Stock, call day", value: "+2.7%" } ],
    href: "companies/kr-q2-fy26.html"
  },

  {
    name: "PepsiCo", ticker: "PEP", groups: ["sp500", "fortune100", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 8, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5.6%" }, { label: "Stock, call day", value: "+3.7%" } ],
    href: "companies/pep-q3-26.html"
  },

  {
    name: "Progressive", ticker: "PGR", groups: ["sp500", "fortune100", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$4.60" }, { label: "Stock, call day", value: "-2.1%" } ],
    href: "companies/pgr-q3-26.html"
  },

  {
    name: "Procter & Gamble", ticker: "PG", groups: ["sp500", "fortune100", "consumer"], status: "live",
    quarter: "Q1 FY2027", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+4.0%" }, { label: "Stock, call day", value: "+5.6%" } ],
    href: "companies/pg-q1-fy27.html"
  },

  {
    name: "American Express", ticker: "AXP", groups: ["sp500", "fortune100", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 23, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+9%" }, { label: "Stock, call day", value: "-3.7%" } ],
    href: "companies/axp-q3-26.html"
  },

  {
    name: "Sysco", ticker: "SYY", groups: ["sp500", "fortune100", "consumer"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$1.19" }, { label: "Stock, call day", value: "-9.3%" } ],
    href: "companies/syy-q1-fy27.html"
  },

  {
    name: "Dell Technologies", ticker: "DELL", groups: ["sp500", "fortune100", "tmt"], status: "live",
    quarter: "Q3 FY2027", callDate: "Nov 24, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+103%" }, { label: "Stock, next day", value: "+0.6%" } ],
    href: "companies/dell-q3-fy27.html"
  },

  {
    name: "Energy Transfer", ticker: "ET", groups: ["fortune100", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Adj. EBITDA", value: "$5.03B" }, { label: "Stock, next day", value: "-1.4%" } ],
    href: "companies/et-q3-26.html"
  },

  {
    name: "Archer-Daniels-Midland", ticker: "ADM", groups: ["sp500", "fortune100", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "$22.3B" }, { label: "Stock, call day", value: "-6.8%" } ],
    href: "companies/adm-q3-26.html"
  },

  {
    name: "MetLife", ticker: "MET", groups: ["sp500", "fortune100", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "EPS ex-notables", value: "$2.85" }, { label: "Stock, next day", value: "-3.1%" } ],
    href: "companies/met-q3-26.html"
  },

  {
    name: "HCA Healthcare", ticker: "HCA", groups: ["sp500", "fortune100", "healthcare", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+3.6%" }, { label: "Stock, call day", value: "-3.3%" } ],
    href: "companies/hca-q3-26.html"
  },

  {
    name: "Capital One", ticker: "COF", groups: ["sp500", "fortune100", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "$16.3B" }, { label: "Stock, next day", value: "+2.5%" } ],
    href: "companies/cof-q3-26.html"
  },

  {
    name: "Allstate", ticker: "ALL", groups: ["sp500", "fortune100", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+0.5%" }, { label: "Stock, next day", value: "-0.9%" } ],
    href: "companies/all-q3-26.html"
  },

  {
    name: "IBM", ticker: "IBM", groups: ["sp500", "fortune100", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+6% cc" }, { label: "Stock, next day", value: "+0.3%" } ],
    href: "companies/ibm-q3-26.html"
  },

  {
    name: "Oracle", ticker: "ORCL", groups: ["sp500", "fortune100", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Sep 10, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+30%" }, { label: "Stock, next day", value: "-1.7%" } ],
    href: "companies/orcl-q1-fy27.html"
  },

  {
    name: "Cisco", ticker: "CSCO", groups: ["sp500", "fortune100", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 12, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+24%" }, { label: "Stock, next day", value: "-6.2%" } ],
    href: "companies/csco-q1-fy27.html"
  },

  {
    name: "Intel", ticker: "INTC", groups: ["sp500", "fortune100", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+21%" }, { label: "Stock, next day", value: "-28.6%" } ],
    href: "companies/intc-q3-26.html"
  },

  {
    name: "Charter Communications", ticker: "CHTR", groups: ["sp500", "fortune100", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 6, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+9.1%" }, { label: "Stock, call day", value: "-6.2%" } ],
    href: "companies/chtr-q3-26.html"
  },

  {
    name: "Tyson Foods", ticker: "TSN", groups: ["sp500", "fortune100", "consumer"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 16, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$0.61" }, { label: "Stock, call day", value: "+8.7%" } ],
    href: "companies/tsn-q4-fy26.html"
  },

  {
    name: "Coca-Cola", ticker: "KO", groups: ["sp500", "fortune100", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7%" }, { label: "Stock, call day", value: "-1.6%" } ],
    href: "companies/ko-q3-26.html"
  },

  {
    name: "Nike", ticker: "NKE", groups: ["sp500", "fortune100", "consumer"], status: "live",
    quarter: "Q1 FY2027", callDate: "Oct 1, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "-4%" }, { label: "Stock, next day", value: "-3.6%" } ],
    href: "companies/nke-q1-fy27.html"
  },

  {
    name: "Bristol Myers Squibb", ticker: "BMY", groups: ["sp500", "fortune100", "healthcare", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7%" }, { label: "Stock, call day", value: "+1.4%" } ],
    href: "companies/bmy-q3-26.html"
  },

  {
    name: "TJX Companies", ticker: "TJX", groups: ["sp500", "fortune100", "consumer"], status: "live",
    quarter: "Q3 FY2027", callDate: "Nov 18, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.34" }, { label: "Stock, call day", value: "+8.0%" } ],
    href: "companies/tjx-q3-fy27.html"
  },

  {
    name: "Prudential Financial", ticker: "PRU", groups: ["sp500", "fortune100", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "operating EPS", value: "$3.77" }, { label: "Stock, next day", value: "+6.6%" } ],
    href: "companies/pru-q3-26.html"
  },

  {
    name: "Travelers", ticker: "TRV", groups: ["sp500", "fortune100", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 16, 2026", read: "Positive",
    stats: [ { label: "Core EPS", value: "$9.18" }, { label: "Stock, call day", value: "+1.5%" } ],
    href: "companies/trv-q3-26.html"
  },

  {
    name: "American Airlines", ticker: "AAL", groups: ["fortune100", "transport", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+19.3%" }, { label: "Stock, call day", value: "+2.9%" } ],
    href: "companies/aal-q3-26.html"
  },

  {
    name: "Enterprise Products Partners", ticker: "EPD", groups: ["fortune100", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "EBITDA", value: "$2.8B" }, { label: "Stock, call day", value: "+2.6%" } ],
    href: "companies/epd-q3-26.html"
  },

  {
    name: "TD SYNNEX", ticker: "SNX", groups: ["fortune100", "tmt"], status: "live",
    quarter: "Q3 FY2026", callDate: "Sep 24, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+40%" }, { label: "Stock, call day", value: "-9.9%" } ],
    href: "companies/snx-q3-fy26.html"
  },

  {
    name: "Performance Food Group", ticker: "PFGC", groups: ["fortune100", "consumer"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+5.5%" }, { label: "Stock, call day", value: "+13.5%" } ],
    href: "companies/pfgc-q1-fy27.html"
  },

  {
    name: "Albertsons Companies", ticker: "ACI", groups: ["fortune100", "consumer"], status: "live",
    quarter: "Q2 FY2026", callDate: "Oct 13, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "-0.1%" }, { label: "Stock, call day", value: "+1.4%" } ],
    href: "companies/aci-q2-fy26.html"
  },

  {
    name: "Ingram Micro", ticker: "INGM", groups: ["fortune100", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+20.8%" }, { label: "Stock, next day", value: "-0.7%" } ],
    href: "companies/ingm-q3-26.html"
  },

  {
    name: "Galaxy Digital", ticker: "GLXY", groups: ["fortune100", "fig", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Adj. EBITDA", value: "$455M" }, { label: "Stock, call day", value: "+9.6%" } ],
    href: "companies/glxy-q3-26.html"
  },

  {
    name: "StoneX Group", ticker: "SNEX", groups: ["fortune100", "fig"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 18, 2026", read: "Negative",
    stats: [ { label: "Q4 EPS", value: "$0.66" }, { label: "Stock, next day", value: "-26.7%" } ],
    href: "companies/snex-q4-fy26.html"
  },

  {
    name: "HP Inc.", ticker: "HPQ", groups: ["sp500", "fortune100", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 24, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+9.3%" }, { label: "Stock, next day", value: "+11.5%" } ],
    href: "companies/hpq-q4-fy26.html"
  },


  // BEGIN SNAPSHOTS (generated by build/build_snapshots.py)
  // END SNAPSHOTS
  {
    name: "Netflix", ticker: "NFLX", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, next day", value: "-5.3%" } ],
    href: "companies/nflx-q3-26.html"
  },

  {
    name: "Lam Research", ticker: "LRCX", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Oct 21, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+54%" }, { label: "Stock, next day", value: "-11.8%" } ],
    href: "companies/lrcx-q1-fy27.html"
  },

  {
    name: "KLA", ticker: "KLAC", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+29%" }, { label: "Stock, next day", value: "+5.5%" } ],
    href: "companies/klac-q1-fy27.html"
  },

  {
    name: "Qualcomm", ticker: "QCOM", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "~$10.4B" }, { label: "Stock, next day", value: "-9.5%" } ],
    href: "companies/qcom-q4-fy26.html"
  },

  {
    name: "Palo Alto Networks", ticker: "PANW", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 18, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+39%" }, { label: "Stock, next day", value: "+6.4%" } ],
    href: "companies/panw-q1-fy27.html"
  },

  {
    name: "Palantir", ticker: "PLTR", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 2, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+96%" }, { label: "Stock, next day", value: "-1.6%" } ],
    href: "companies/pltr-q3-26.html"
  },

  {
    name: "Motorola Solutions", ticker: "MSI", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, next day", value: "+4.0%" } ],
    href: "companies/msi-q3-26.html"
  },

  {
    name: "NXP Semiconductors", ticker: "NXPI", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+19%" }, { label: "Stock, next day", value: "-0.7%" } ],
    href: "companies/nxpi-q3-26.html"
  },

  {
    name: "Microchip Technology", ticker: "MCHP", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q2 FY2027", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+42.2%" }, { label: "Stock, next day", value: "-10.0%" } ],
    href: "companies/mchp-q2-fy27.html"
  },

  {
    name: "IQVIA", ticker: "IQV", groups: ["sp500", "healthcare", "biopharma", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+8%" }, { label: "Stock, call day", value: "-0.8%" } ],
    href: "companies/iqv-q3-26.html"
  },

  {
    name: "PNC Financial Services", ticker: "PNC", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 15, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$5.09" }, { label: "Stock, call day", value: "-0.4%" } ],
    href: "companies/pnc-q3-26.html"
  },

  {
    name: "M&T Bank", ticker: "MTB", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 16, 2026", read: "Mixed",
    stats: [ { label: "Net operating EPS", value: "$5.08" }, { label: "Stock, call day", value: "-1.5%" } ],
    href: "companies/mtb-q3-26.html"
  },

  {
    name: "Moody's", ticker: "MCO", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+1%" }, { label: "Stock, call day", value: "+1.2%" } ],
    href: "companies/mco-q3-26.html"
  },

  {
    name: "MSCI", ticker: "MSCI", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+12.4%" }, { label: "Stock, call day", value: "+5.0%" } ],
    href: "companies/msci-q3-26.html"
  },

  {
    name: "Nasdaq, Inc.", ticker: "NDAQ", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+14%" }, { label: "Stock, call day", value: "+7.5%" } ],
    href: "companies/ndaq-q3-26.html"
  },

  {
    name: "Parker-Hannifin", ticker: "PH", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+18%" }, { label: "Stock, call day", value: "-2.0%" } ],
    href: "companies/ph-q1-fy27.html"
  },

  {
    name: "Quanta Services", ticker: "PWR", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+57%" }, { label: "Stock, call day", value: "+4.7%" } ],
    href: "companies/pwr-q3-26.html"
  },

  {
    name: "Johnson Controls", ticker: "JCI", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q4 FY2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+12% organic" }, { label: "Stock, call day", value: "+5.7%" } ],
    href: "companies/jci-q4-fy26.html"
  },

  {
    name: "Mondelez International", ticker: "MDLZ", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+2.3%" }, { label: "Stock, next day", value: "+3.9%" } ],
    href: "companies/mdlz-q3-26.html"
  },

  {
    name: "Kimberly-Clark", ticker: "KMB", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-0.4%" }, { label: "Stock, call day", value: "+1.5%" } ],
    href: "companies/kmb-q3-26.html"
  },

  {
    name: "Kraft Heinz", ticker: "KHC", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-2.0%" }, { label: "Stock, call day", value: "+3.8%" } ],
    href: "companies/khc-q3-26.html"
  },

  {
    name: "Keurig Dr Pepper", ticker: "KDP", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "$7.34B" }, { label: "Stock, call day", value: "-5.7%" } ],
    href: "companies/kdp-q3-26.html"
  },

  {
    name: "Philip Morris International", ticker: "PM", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5.5%" }, { label: "Stock, call day", value: "-1.2%" } ],
    href: "companies/pm-q3-26.html"
  },

  {
    name: "Monster Beverage", ticker: "MNST", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+16.7%" }, { label: "Stock, next day", value: "-4.4%" } ],
    href: "companies/mnst-q3-26.html"
  },

  {
    name: "O'Reilly Automotive", ticker: "ORLY", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+9%" }, { label: "Stock, next day", value: "-2.6%" } ],
    href: "companies/orly-q3-26.html"
  },

  {
    name: "Lululemon", ticker: "LULU", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q2 FY2026", callDate: "Sep 3, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "-4%" }, { label: "Stock, next day", value: "-17.4%" } ],
    href: "companies/lulu-q2-fy26.html"
  },

  {
    name: "Kinder Morgan", ticker: "KMI", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$0.35" }, { label: "Stock, next day", value: "-0.7%" } ],
    href: "companies/kmi-q3-26.html"
  },

  {
    name: "Public Storage", ticker: "PSA", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "FFO per share", value: "$4.34" }, { label: "Stock, next day", value: "+1.8%" } ],
    href: "companies/psa-q3-26.html"
  },

  {
    name: "Iron Mountain", ticker: "IRM", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+13%" }, { label: "Stock, call day", value: "-11.1%" } ],
    href: "companies/irm-q3-26.html"
  },

  {
    name: "Kimco Realty", ticker: "KIM", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "FFO per share", value: "$0.47" }, { label: "Stock, call day", value: "+4.4%" } ],
    href: "companies/kim-q3-26.html"
  },

  {
    name: "NextEra Energy", ticker: "NEE", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$1.24" }, { label: "Stock, call day", value: "-0.7%" } ],
    href: "companies/nee-q3-26.html"
  },

  {
    name: "PG&E", ticker: "PCG", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$0.41" }, { label: "Stock, next day", value: "-1.3%" } ],
    href: "companies/pcg-q3-26.html"
  },

  {
    name: "Linde", ticker: "LIN", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+9%" }, { label: "Stock, call day", value: "-1.0%" } ],
    href: "companies/lin-q3-26.html"
  },

  {
    name: "Newmont", ticker: "NEM", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$2.20" }, { label: "Stock, next day", value: "-4.6%" } ],
    href: "companies/nem-q3-26.html"
  },

  {
    name: "Nucor", ticker: "NUE", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+32%" }, { label: "Stock, next day", value: "+5.2%" } ],
    href: "companies/nue-q3-26.html"
  },

  {
    name: "PPG Industries", ticker: "PPG", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7%" }, { label: "Stock, next day", value: "+4.4%" } ],
    href: "companies/ppg-q3-26.html"
  },

  {
    name: "LyondellBasell", ticker: "LYB", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+10%" }, { label: "Stock, call day", value: "+5.0%" } ],
    href: "companies/lyb-q3-26.html"
  },

  {
    name: "Martin Marietta", ticker: "MLM", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+28%" }, { label: "Stock, call day", value: "+2.4%" } ],
    href: "companies/mlm-q3-26.html"
  },

  {
    name: "Las Vegas Sands", ticker: "LVS", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-3%" }, { label: "Stock, next day", value: "-2.6%" } ],
    href: "companies/lvs-q3-26.html"
  },

  {
    name: "MGM Resorts", ticker: "MGM", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-1%" }, { label: "Stock, next day", value: "+5.7%" } ],
    href: "companies/mgm-q3-26.html"
  },

  {
    name: "Norwegian Cruise Line", ticker: "NCLH", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.12" }, { label: "Stock, call day", value: "+13.4%" } ],
    href: "companies/nclh-q3-26.html"
  },

  {
    name: "Old Dominion Freight Line", ticker: "ODFL", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+13.1%" }, { label: "Stock, call day", value: "-7.3%" } ],
    href: "companies/odfl-q3-26.html"
  },

  {
    name: "Norfolk Southern", ticker: "NSC", groups: ["sp500", "industrials", "transport"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+14%" }, { label: "Stock, call day", value: "+3.1%" } ],
    href: "companies/nsc-q3-26.html"
  },

  {
    name: "Occidental Petroleum", ticker: "OXY", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 10, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.91" }, { label: "Stock, next day", value: "+2.0%" } ],
    href: "companies/oxy-q3-26.html"
  },

  {
    name: "PPL Corporation", ticker: "PPL", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 6, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+14%" }, { label: "Stock, call day", value: "-0.6%" } ],
    href: "companies/ppl-q3-26.html"
  },

  {
    name: "Medtronic", ticker: "MDT", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q2 FY2027", callDate: "Nov 24, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+4.5%" }, { label: "Stock, call day", value: "-4.6%" } ],
    href: "companies/mdt-q2-fy27.html"
  },

  {
    name: "KKR & Co.", ticker: "KKR", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 9, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.78" }, { label: "Stock, call day", value: "+1.7%" } ],
    href: "companies/kkr-q3-26.html"
  },

  {
    name: "PACCAR", ticker: "PCAR", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+19%" }, { label: "Stock, call day", value: "-0.6%" } ],
    href: "companies/pcar-q3-26.html"
  },

  {
    name: "Marvell Technology", ticker: "MRVL", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q2 FY2027", callDate: "Aug 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+37%" }, { label: "Stock, next day", value: "-10.3%" } ],
    href: "companies/mrvl-q2-fy27.html"
  },

  {
    name: "Moderna", ticker: "MRNA", groups: ["sp500", "healthcare", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 6, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+29%" }, { label: "Stock, call day", value: "+5.3%" } ],
    href: "companies/mrna-q3-26.html"
  },

  {
    name: "ServiceNow", ticker: "NOW", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+20.5% subs cc" }, { label: "Stock, next day", value: "-26.9%" } ],
    href: "companies/now-q3-26.html"
  },

  {
    name: "T-Mobile US", ticker: "TMUS", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Diluted EPS", value: "$3.22" }, { label: "Stock, next day", value: "-0.5%" } ],
    href: "companies/tmus-q3-26.html"
  },

  {
    name: "Thermo Fisher Scientific", ticker: "TMO", groups: ["sp500", "healthcare", "biopharma", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+9%" }, { label: "Stock, call day", value: "+1.0%" } ],
    href: "companies/tmo-q3-26.html"
  },

  {
    name: "Texas Instruments", ticker: "TXN", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+28%" }, { label: "Stock, next day", value: "-1.8%" } ],
    href: "companies/txn-q3-26.html"
  },

  {
    name: "Salesforce", ticker: "CRM", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q2 FY2027", callDate: "Aug 26, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+11%" }, { label: "Stock, next day", value: "+22.6%" } ],
    href: "companies/crm-q3-26.html"
  },

  {
    name: "S&P Global", ticker: "SPGI", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7%" }, { label: "Stock, call day", value: "-0.4%" } ],
    href: "companies/spgi-q3-26.html"
  },

  {
    name: "Starbucks", ticker: "SBUX", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q4 FY2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "-3.9%" }, { label: "Stock, next day", value: "-1.7%" } ],
    href: "companies/sbux-q3-26.html"
  },

  {
    name: "Stryker", ticker: "SYK", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+7.7%" }, { label: "Stock, next day", value: "-6.4%" } ],
    href: "companies/syk-q3-26.html"
  },

  {
    name: "Northrop Grumman", ticker: "NOC", groups: ["sp500", "industrials", "aerospace"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7%" }, { label: "Stock, call day", value: "+4.6%" } ],
    href: "companies/noc-q3-26.html"
  },

  {
    name: "Trane Technologies", ticker: "TT", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+18%" }, { label: "Stock, call day", value: "-3.9%" } ],
    href: "companies/tt-q3-26.html"
  },

  {
    name: "TransDigm", ticker: "TDG", groups: ["sp500", "industrials", "aerospace"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 10, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+23%" }, { label: "Stock, call day", value: "+0.6%" } ],
    href: "companies/tdg-q3-26.html"
  },

  {
    name: "U.S. Bancorp", ticker: "USB", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 15, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8.7%" }, { label: "Stock, call day", value: "+2.0%" } ],
    href: "companies/usb-q3-26.html"
  },

  {
    name: "Truist Financial", ticker: "TFC", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 16, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$1.16" }, { label: "Stock, call day", value: "+1.1%" } ],
    href: "companies/tfc-q3-26.html"
  },

  {
    name: "Vertex Pharmaceuticals", ticker: "VRTX", groups: ["sp500", "healthcare", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 2, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, next day", value: "-4.0%" } ],
    href: "companies/vrtx-q3-26.html"
  },

  {
    name: "Regeneron Pharmaceuticals", ticker: "REGN", groups: ["sp500", "healthcare", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+36%" }, { label: "Stock, call day", value: "+13.3%" } ],
    href: "companies/regn-q3-26.html"
  },

  {
    name: "Zoetis", ticker: "ZTS", groups: ["sp500", "healthcare", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-1%" }, { label: "Stock, call day", value: "-8.0%" } ],
    href: "companies/zts-q3-26.html"
  },

  {
    name: "WM", ticker: "WM", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+6.3%" }, { label: "Stock, next day", value: "-4.5%" } ],
    href: "companies/wm-q3-26.html"
  },

  {
    name: "Roper Technologies", ticker: "ROP", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8%" }, { label: "Stock, call day", value: "+9.7%" } ],
    href: "companies/rop-q3-26.html"
  },

  {
    name: "Ross Stores", ticker: "ROST", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 19, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, next day", value: "-2.9%" } ],
    href: "companies/rost-q3-26.html"
  },

  {
    name: "Royal Caribbean Group", ticker: "RCL", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+9%" }, { label: "Stock, call day", value: "+5.5%" } ],
    href: "companies/rcl-q3-26.html"
  },

  {
    name: "Synopsys", ticker: "SNPS", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 FY2026", callDate: "Aug 26, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+42%" }, { label: "Stock, next day", value: "+13.4%" } ],
    href: "companies/snps-q3-26.html"
  },

  {
    name: "Simon Property Group", ticker: "SPG", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "FFO", value: "$3.37" }, { label: "Stock, next day", value: "+0.8%" } ],
    href: "companies/spg-q3-26.html"
  },

  {
    name: "Sandisk", ticker: "SNDK", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+378%" }, { label: "Stock, next day", value: "-13.5%" } ],
    href: "companies/sndk-q3-26.html"
  },

  {
    name: "Western Digital", ticker: "WDC", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+55%" }, { label: "Stock, next day", value: "-3.0%" } ],
    href: "companies/wdc-q3-26.html"
  },

  {
    name: "Welltower", ticker: "WELL", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+38%" }, { label: "Stock, next day", value: "-5.8%" } ],
    href: "companies/well-q3-26.html"
  },

  {
    name: "Williams Companies", ticker: "WMB", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$0.54" }, { label: "Stock, next day", value: "+1.8%" } ],
    href: "companies/wmb-q3-26.html"
  },

  {
    name: "Yum! Brands", ticker: "YUM", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$1.56" }, { label: "Stock, call day", value: "-0.4%" } ],
    href: "companies/yum-q3-26.html"
  },

  {
    name: "United Rentals", ticker: "URI", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+16%" }, { label: "Stock, next day", value: "+3.9%" } ],
    href: "companies/uri-q3-26.html"
  },

  {
    name: "Republic Services", ticker: "RSG", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8.2%" }, { label: "Stock, next day", value: "+3.3%" } ],
    href: "companies/rsg-q3-26.html"
  },

  {
    name: "L3Harris Technologies", ticker: "LHX", groups: ["sp500", "industrials", "aerospace"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7%" }, { label: "Stock, call day", value: "+6.8%" } ],
    href: "companies/lhx-q3-26.html"
  },

  {
    name: "Ralph Lauren", ticker: "RL", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q2 FY2027", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+10%" }, { label: "Stock, call day", value: "-7.3%" } ],
    href: "companies/rl-q3-26.html"
  },

  {
    name: "Raymond James Financial", ticker: "RJF", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q4 FY2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+15%" }, { label: "Stock, next day", value: "+2.5%" } ],
    href: "companies/rjf-q3-26.html"
  },

  {
    name: "Monolithic Power Systems", ticker: "MPWR", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+63%" }, { label: "Stock, next day", value: "+1.1%" } ],
    href: "companies/mpwr-q3-26.html"
  },

  {
    name: "onsemi", ticker: "ON", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 2, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+11%" }, { label: "Stock, next day", value: "+3.5%" } ],
    href: "companies/on-q3-26.html"
  },

  {
    name: "Teradyne", ticker: "TER", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+70%" }, { label: "Stock, next day", value: "-3.2%" } ],
    href: "companies/ter-q3-26.html"
  },

  {
    name: "TE Connectivity", ticker: "TEL", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+13%" }, { label: "Stock, call day", value: "-1.8%" } ],
    href: "companies/tel-q3-26.html"
  },

  {
    name: "Quest Diagnostics", ticker: "DGX", groups: ["sp500", "healthcare", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+10.0%" }, { label: "Stock, call day", value: "+1.8%" } ],
    href: "companies/dgx-q3-26.html"
  },

  {
    name: "Realty Income", ticker: "O", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 2, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+10.3%" }, { label: "Stock, next day", value: "-0.1%" } ],
    href: "companies/o-q3-26.html"
  },

  {
    name: "ONEOK", ticker: "OKE", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+44.3%" }, { label: "Stock, next day", value: "-1.5%" } ],
    href: "companies/oke-q3-26.html"
  },

  {
    name: "Sempra", ticker: "SRE", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$1.40" }, { label: "Stock, call day", value: "-3.7%" } ],
    href: "companies/sre-q3-26.html"
  },

  {
    name: "Stanley Black & Decker", ticker: "SWK", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "-1%" }, { label: "Stock, call day", value: "+13.1%" } ],
    href: "companies/swk-q3-26.html"
  },

  {
    name: "Southwest Airlines", ticker: "LUV", groups: ["sp500", "industrials", "transport"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+21.2%" }, { label: "Stock, next day", value: "+5.4%" } ],
    href: "companies/luv-q3-26.html"
  },

  {
    name: "Omnicom Group", ticker: "OMC", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+7.3%" }, { label: "Stock, next day", value: "+0.1%" } ],
    href: "companies/omc-q3-26.html"
  },

  {
    name: "NRG Energy", ticker: "NRG", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 9, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$4.68" }, { label: "Stock, call day", value: "+10.3%" } ],
    href: "companies/nrg-q3-26.html"
  },

  {
    name: "Robinhood Markets", ticker: "HOOD", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, next day", value: "-3.3%" } ],
    href: "companies/hood-q3-26.html"
  },

  {
    name: "Rockwell Automation", ticker: "ROK", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+1%" }, { label: "Stock, call day", value: "-14.2%" } ],
    href: "companies/rok-q3-26.html"
  },

  {
    name: "Tractor Supply", ticker: "TSCO", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5.1%" }, { label: "Stock, call day", value: "+6.2%" } ],
    href: "companies/tsco-q3-26.html"
  },

  {
    name: "State Street", ticker: "STT", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 14, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+13%" }, { label: "Stock, call day", value: "-4.1%" } ],
    href: "companies/stt-q3-26.html"
  },

  {
    name: "Paychex", ticker: "PAYX", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q1 FY2027", callDate: "Sep 23, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, call day", value: "-8.8%" } ],
    href: "companies/payx-q3-26.html"
  },

  {
    name: "Snap-on", ticker: "SNA", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+0.6%" }, { label: "Stock, call day", value: "-3.4%" } ],
    href: "companies/sna-q3-26.html"
  },

  {
    name: "Sherwin-Williams", ticker: "SHW", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+7.9%" }, { label: "Stock, call day", value: "-2.7%" } ],
    href: "companies/shw-q3-26.html"
  },

  {
    name: "Seagate Technology", ticker: "STX", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+61%" }, { label: "Stock, next day", value: "+4.5%" } ],
    href: "companies/stx-q3-26.html"
  },

  {
    name: "Workday", ticker: "WDAY", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 FY2027", callDate: "Nov 24, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+11.2%" }, { label: "Stock, next day", value: "+0.7%" } ],
    href: "companies/wday-q3-26.html"
  },

  {
    name: "SLB", ticker: "SLB", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 23, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, call day", value: "+7.1%" } ],
    href: "companies/slb-q3-26.html"
  },

  {
    name: "Vistra", ticker: "VST", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 6, 2026", read: "Positive",
    stats: [ { label: "Adj. EBITDA", value: "$2.378B" }, { label: "Stock, call day", value: "+10.6%" } ],
    href: "companies/vst-q3-26.html"
  },

  {
    name: "Zimmer Biomet", ticker: "ZBH", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+3.1%" }, { label: "Stock, call day", value: "+13.5%" } ],
    href: "companies/zbh-q3-26.html"
  },

  {
    name: "NiSource", ticker: "NI", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$0.27" }, { label: "Stock, call day", value: "+0.6%" } ],
    href: "companies/ni-q3-26.html"
  },

  {
    name: "ResMed", ticker: "RMD", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q1 FY2027", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, next day", value: "-9.1%" } ],
    href: "companies/rmd-q3-26.html"
  },

  {
    name: "KeyCorp", ticker: "KEY", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8%" }, { label: "Stock, call day", value: "+4.5%" } ],
    href: "companies/key-q3-26.html"
  },

  {
    name: "Regions Financial", ticker: "RF", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 16, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$0.73" }, { label: "Stock, call day", value: "+0.5%" } ],
    href: "companies/rf-q3-26.html"
  },

  {
    name: "Northern Trust", ticker: "NTRS", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+11%" }, { label: "Stock, call day", value: "+0.9%" } ],
    href: "companies/ntrs-q3-26.html"
  },

  {
    name: "T. Rowe Price", ticker: "TROW", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5%" }, { label: "Stock, call day", value: "+2.5%" } ],
    href: "companies/trow-q3-26.html"
  },

  {
    name: "Xcel Energy", ticker: "XEL", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, call day", value: "+2.4%" } ],
    href: "companies/xel-q3-26.html"
  },

  {
    name: "Labcorp", ticker: "LH", groups: ["sp500", "healthcare", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6.9%" }, { label: "Stock, call day", value: "+8.8%" } ],
    href: "companies/lh-q3-26.html"
  },

  {
    name: "CMS Energy", ticker: "CMS", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+8%" }, { label: "Stock, call day", value: "-0.8%" } ],
    href: "companies/cms-q3-26.html"
  },

  {
    name: "Leidos", ticker: "LDOS", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+4%" }, { label: "Stock, call day", value: "-6.5%" } ],
    href: "companies/ldos-q3-26.html"
  },

  {
    name: "Masco", ticker: "MAS", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+3%" }, { label: "Stock, call day", value: "+1.2%" } ],
    href: "companies/mas-q3-26.html"
  },

  {
    name: "Lennox International", ticker: "LII", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+10.2%" }, { label: "Stock, call day", value: "-10.6%" } ],
    href: "companies/lii-q3-26.html"
  },

  {
    name: "Synchrony Financial", ticker: "SYF", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+2%" }, { label: "Stock, call day", value: "-1.2%" } ],
    href: "companies/syf-q3-26.html"
  },

  {
    name: "Steel Dynamics", ticker: "STLD", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 19, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+29%" }, { label: "Stock, next day", value: "-0.3%" } ],
    href: "companies/stld-q3-26.html"
  },

  {
    name: "PulteGroup", ticker: "PHM", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-9%" }, { label: "Stock, call day", value: "+5.8%" } ],
    href: "companies/phm-q3-26.html"
  },

  {
    name: "Textron", ticker: "TXT", groups: ["sp500", "industrials", "aerospace"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+4%" }, { label: "Stock, call day", value: "+11.7%" } ],
    href: "companies/txt-q3-26.html"
  },

  {
    name: "Otis Worldwide", ticker: "OTIS", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+6% org." }, { label: "Stock, call day", value: "-1.8%" } ],
    href: "companies/otis-q3-26.html"
  },

  {
    name: "Invitation Homes", ticker: "INVH", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+6.3%" }, { label: "Stock, next day", value: "-0.4%" } ],
    href: "companies/invh-q3-26.html"
  },

  {
    name: "Jack Henry", ticker: "JKHY", groups: ["sp500", "fig"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7.2%" }, { label: "Stock, next day", value: "+10.8%" } ],
    href: "companies/jkhy-q3-26.html"
  },

  {
    name: "Live Nation", ticker: "LYV", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+19%" }, { label: "Stock, next day", value: "-3.3%" } ],
    href: "companies/lyv-q3-26.html"
  },

  {
    name: "Mettler-Toledo", ticker: "MTD", groups: ["sp500", "healthcare", "biopharma", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, next day", value: "+2.6%" } ],
    href: "companies/mtd-q3-26.html"
  },

  {
    name: "Marsh McLennan", ticker: "MRSH", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 15, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8%" }, { label: "Stock, call day", value: "+4.6%" } ],
    href: "companies/mrsh-q3-26.html"
  },

  {
    name: "W. R. Berkley", ticker: "WRB", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 19, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.17" }, { label: "Stock, next day", value: "-1.3%" } ],
    href: "companies/wrb-q3-26.html"
  },

  {
    name: "Wabtec", ticker: "WAB", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8.1%" }, { label: "Stock, call day", value: "+1.9%" } ],
    href: "companies/wab-q3-26.html"
  },

  {
    name: "Teledyne", ticker: "TDY", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+9.4%" }, { label: "Stock, call day", value: "-0.3%" } ],
    href: "companies/tdy-q3-26.html"
  },

  {
    name: "Packaging Corp. of America", ticker: "PKG", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+12.5%" }, { label: "Stock, next day", value: "+4.2%" } ],
    href: "companies/pkg-q3-26.html"
  },

  {
    name: "Rollins", ticker: "ROL", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+6.2%" }, { label: "Stock, call day", value: "+5.6%" } ],
    href: "companies/rol-q3-26.html"
  },

  {
    name: "VeriSign", ticker: "VRSN", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5.7%" }, { label: "Stock, next day", value: "-1.4%" } ],
    href: "companies/vrsn-q3-26.html"
  },

  {
    name: "Principal Financial", ticker: "PFG", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 26, 2026", read: "Mixed",
    stats: [ { label: "op. EPS", value: "$2.22" }, { label: "Stock, next day", value: "+1.7%" } ],
    href: "companies/pfg-q3-26.html"
  },

  {
    name: "Pentair", ticker: "PNR", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "-4%" }, { label: "Stock, call day", value: "+12.8%" } ],
    href: "companies/pnr-q3-26.html"
  },

  {
    name: "Xylem", ticker: "XYL", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "flat" }, { label: "Stock, call day", value: "-14.2%" } ],
    href: "companies/xyl-q3-26.html"
  },

  {
    name: "Smurfit Westrock", ticker: "SW", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+2%" }, { label: "Stock, call day", value: "-5.2%" } ],
    href: "companies/sw-q3-26.html"
  },

  {
    name: "Universal Health Services", ticker: "UHS", groups: ["sp500", "healthcare", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5.3%" }, { label: "Stock, next day", value: "-2.9%" } ],
    href: "companies/uhs-q3-26.html"
  },

  {
    name: "Ventas", ticker: "VTR", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Normalized FFO/share", value: "$0.99" }, { label: "Stock, next day", value: "-2.7%" } ],
    href: "companies/vtr-q3-26.html"
  },

  {
    name: "Vertiv", ticker: "VRT", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+61%" }, { label: "Stock, call day", value: "+16.5%" } ],
    href: "companies/vrt-q3-26.html"
  },

  {
    name: "West Pharmaceutical Services", ticker: "WST", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8.7%" }, { label: "Stock, call day", value: "+3.2%" } ],
    href: "companies/wst-q3-26.html"
  },

  {
    name: "WTW", ticker: "WTW", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+8%" }, { label: "Stock, call day", value: "-0.3%" } ],
    href: "companies/wtw-q3-26.html"
  },

  {
    name: "Tyler Technologies", ticker: "TYL", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8.7%" }, { label: "Stock, next day", value: "+3.6%" } ],
    href: "companies/tyl-q3-26.html"
  },

  {
    name: "Mid-America Apartment", ticker: "MAA", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-0.4%" }, { label: "Stock, next day", value: "+1.3%" } ],
    href: "companies/maa-q3-26.html"
  },

  {
    name: "Vulcan Materials", ticker: "VMC", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-5%" }, { label: "Stock, next day", value: "+5.8%" } ],
    href: "companies/vmc-q3-26.html"
  },

  {
    name: "VICI Properties", ticker: "VICI", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5.8%" }, { label: "Stock, next day", value: "+4.2%" } ],
    href: "companies/vici-q3-26.html"
  },

  {
    name: "WEC Energy Group", ticker: "WEC", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Diluted EPS", value: "$1.18" }, { label: "Stock, next day", value: "+1.3%" } ],
    href: "companies/wec-q3-26.html"
  },

  {
    name: "Twilio", ticker: "TWLO", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+20%" }, { label: "Stock, next day", value: "-15.2%" } ],
    href: "companies/twlo-q3-26.html"
  },

  {
    name: "Reddit", ticker: "RDDT", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+53%" }, { label: "Stock, next day", value: "-29.2%" } ],
    href: "companies/rddt-q3-26.html"
  },

  {
    name: "Veralto", ticker: "VLTO", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7.5%" }, { label: "Stock, next day", value: "+6.8%" } ],
    href: "companies/vlto-q3-26.html"
  },

  {
    name: "Weyerhaeuser", ticker: "WY", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, next day", value: "+3.0%" } ],
    href: "companies/wy-q3-26.html"
  },

  {
    name: "Public Service Enterprise Group", ticker: "PEG", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 2, 2026", read: "Mixed",
    stats: [ { label: "op. EPS", value: "$1.15" }, { label: "Stock, call day", value: "+0.1%" } ],
    href: "companies/peg-q3-26.html"
  },

  {
    name: "SBA Communications", ticker: "SBAC", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 2, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+1.4%" }, { label: "Stock, next day", value: "-0.1%" } ],
    href: "companies/sbac-q3-26.html"
  },

  {
    name: "Waters", ticker: "WAT", groups: ["sp500", "healthcare", "biopharma", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+9%" }, { label: "Stock, call day", value: "+2.3%" } ],
    href: "companies/wat-q3-26.html"
  },

  {
    name: "Zebra Technologies", ticker: "ZBRA", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+22.3%" }, { label: "Stock, call day", value: "-8.8%" } ],
    href: "companies/zbra-q3-26.html"
  },

  {
    name: "UDR", ticker: "UDR", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+1.8%" }, { label: "Stock, next day", value: "+3.6%" } ],
    href: "companies/udr-q3-26.html"
  },

  {
    name: "Revvity", ticker: "RVTY", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7% org." }, { label: "Stock, call day", value: "+7.8%" } ],
    href: "companies/rvty-q3-26.html"
  },

  {
    name: "Pinnacle West", ticker: "PNW", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 2, 2026", read: "Positive",
    stats: [ { label: "Diluted EPS", value: "$3.49" }, { label: "Stock, next day", value: "+1.7%" } ],
    href: "companies/pnw-q3-26.html"
  },

  {
    name: "Skyworks", ticker: "SWKS", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$1.28" }, { label: "Stock, next day", value: "-2.9%" } ],
    href: "companies/swks-q3-26.html"
  },

  {
    name: "Super Micro Computer", ticker: "SMCI", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+298%" }, { label: "Stock, next day", value: "-5.7%" } ],
    href: "companies/smci-q3-26.html"
  },

  {
    name: "Trimble", ticker: "TRMB", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+7%" }, { label: "Stock, call day", value: "-17.3%" } ],
    href: "companies/trmb-q3-26.html"
  },

  {
    name: "Qnity Electronics", ticker: "Q", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+22%" }, { label: "Stock, call day", value: "-0.1%" } ],
    href: "companies/q-q3-26.html"
  },

  {
    name: "Grainger", ticker: "GWW", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+11.3%" }, { label: "Stock, call day", value: "+6.5%" } ],
    href: "companies/gww-q3-26.html"
  },

  {
    name: "Mosaic", ticker: "MOS", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "$3.1B" }, { label: "Stock, next day", value: "+17.4%" } ],
    href: "companies/mos-q3-26.html"
  },

  {
    name: "TKO Group", ticker: "TKO", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+21%" }, { label: "Stock, next day", value: "-2.2%" } ],
    href: "companies/tko-q3-26.html"
  },

  {
    name: "STERIS", ticker: "STE", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q2 FY2027", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+9%" }, { label: "Stock, next day", value: "+2.5%" } ],
    href: "companies/ste-q3-26.html"
  },

  {
    name: "News Corp", ticker: "NWSA", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, next day", value: "-13.3%" } ],
    href: "companies/nwsa-q3-26.html"
  },

  {
    name: "Tapestry", ticker: "TPR", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, call day", value: "+7.1%" } ],
    href: "companies/tpr-q3-26.html"
  },

  {
    name: "Verisk", ticker: "VRSK", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+5%" }, { label: "Stock, next day", value: "+6.9%" } ],
    href: "companies/vrsk-q3-26.html"
  },

  {
    name: "Targa Resources", ticker: "TRGP", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Adj. EBITDA", value: "$1.5B" }, { label: "Stock, next day", value: "-4.6%" } ],
    href: "companies/trgp-q3-26.html"
  },

  {
    name: "Viatris", ticker: "VTRS", groups: ["sp500", "healthcare", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "flat" }, { label: "Stock, call day", value: "-1.3%" } ],
    href: "companies/vtrs-q3-26.html"
  },

  {
    name: "Southern Company", ticker: "SO", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+13%" }, { label: "Stock, call day", value: "+0.2%" } ],
    href: "companies/so-q3-26.html"
  },

  {
    name: "Texas Pacific Land", ticker: "TPL", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+35%" }, { label: "Stock, next day", value: "-5.4%" } ],
    href: "companies/tpl-q3-26.html"
  },

  {
    name: "Solventum", ticker: "SOLV", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-7%" }, { label: "Stock, next day", value: "+3.7%" } ],
    href: "companies/solv-q3-26.html"
  },

  {
    name: "Wynn Resorts", ticker: "WYNN", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "-8%" }, { label: "Stock, next day", value: "+4.8%" } ],
    href: "companies/wynn-q3-26.html"
  },

  {
    name: "Regency Centers", ticker: "REG", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Nareit FFO/share", value: "$1.23" }, { label: "Stock, next day", value: "-1.9%" } ],
    href: "companies/reg-q3-26.html"
  },

  {
    name: "Paramount Skydance", ticker: "SKYD", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 9, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5%" }, { label: "Stock, next day", value: "-7.6%" } ],
    href: "companies/skyd-q3-26.html"
  },

  {
    name: "Take-Two Interactive", ticker: "TTWO", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q2 FY2027", callDate: "Nov 9, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-16%" }, { label: "Stock, next day", value: "+8.3%" } ],
    href: "companies/ttwo-q3-26.html"
  },

  {
    name: "Williams-Sonoma", ticker: "WSM", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 FY2026", callDate: "Nov 19, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5.8%" }, { label: "Stock, call day", value: "-15.2%" } ],
    href: "companies/wsm-q3-26.html"
  },

  {
    name: "Keysight", ticker: "KEYS", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 19, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+41%" }, { label: "Stock, next day", value: "-7.1%" } ],
    href: "companies/keys-q3-26.html"
  },

  {
    name: "Jacobs", ticker: "J", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 23, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+15.7%" }, { label: "Stock, next day", value: "-3.5%" } ],
    href: "companies/j-q3-26.html"
  },

  {
    name: "NetApp", ticker: "NTAP", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Sep 2, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+30%" }, { label: "Stock, next day", value: "+2.5%" } ],
    href: "companies/ntap-q3-26.html"
  },

  {
    name: "Lennar", ticker: "LEN", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Sep 16, 2026", read: "Negative",
    stats: [ { label: "Adj. EPS", value: "$1.23" }, { label: "Stock, next day", value: "+1.7%" } ],
    href: "companies/len-q3-26.html"
  },

  {
    name: "Jabil", ticker: "JBL", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Sep 30, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+29%" }, { label: "Stock, call day", value: "-10.0%" } ],
    href: "companies/jbl-q3-26.html"
  },

  {
    name: "McCormick", ticker: "MKC", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 1, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+17.4%" }, { label: "Stock, call day", value: "-4.9%" } ],
    href: "companies/mkc-q3-26.html"
  },

  {
    name: "3M", ticker: "MMM", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+3.3% org." }, { label: "Stock, call day", value: "+5.8%" } ],
    href: "companies/mmm-q3-26.html"
  },

  {
    name: "A. O. Smith", ticker: "AOS", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "flat" }, { label: "Stock, call day", value: "+4.3%" } ],
    href: "companies/aos-q3-26.html"
  },

  {
    name: "Abbott Laboratories", ticker: "ABT", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+14.5%" }, { label: "Stock, call day", value: "-1.9%" } ],
    href: "companies/abt-q3-26.html"
  },

  {
    name: "Accenture", ticker: "ACN", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Oct 1, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, call day", value: "+15.8%" } ],
    href: "companies/acn-q4-fy26.html"
  },

  {
    name: "Adobe", ticker: "ADBE", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 FY2026", callDate: "Sep 10, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+13%" }, { label: "Stock, next day", value: "+1.4%" } ],
    href: "companies/adbe-q3-fy26.html"
  },

  {
    name: "Aflac", ticker: "AFL", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "-30%" }, { label: "Stock, call day", value: "+0.8%" } ],
    href: "companies/afl-q3-26.html"
  },

  {
    name: "Agilent Technologies", ticker: "A", groups: ["sp500", "healthcare", "biopharma", "healthservices"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 23, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+9.6%" }, { label: "Stock, next day", value: "+4.2%" } ],
    href: "companies/a-q4-fy26.html"
  },

  {
    name: "Air Products", ticker: "APD", groups: ["sp500", "materials"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+8% FY" }, { label: "Stock, call day", value: "-2.9%" } ],
    href: "companies/apd-q4-fy26.html"
  },

  {
    name: "Airbnb", ticker: "ABNB", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+19%" }, { label: "Stock, next day", value: "+11.7%" } ],
    href: "companies/abnb-q3-26.html"
  },

  {
    name: "Akamai Technologies", ticker: "AKAM", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, next day", value: "+6.7%" } ],
    href: "companies/akam-q3-26.html"
  },

  {
    name: "Albemarle", ticker: "ALB", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+19%" }, { label: "Stock, call day", value: "+3.6%" } ],
    href: "companies/alb-q3-26.html"
  },

  {
    name: "Alexandria Real Estate", ticker: "ARE", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Negative",
    stats: [ { label: "Adjusted FFO", value: "$1.54" }, { label: "Stock, call day", value: "-5.9%" } ],
    href: "companies/are-q3-26.html"
  },

  {
    name: "Align Technology", ticker: "ALGN", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+1.9%" }, { label: "Stock, next day", value: "+0.1%" } ],
    href: "companies/algn-q3-26.html"
  },

  {
    name: "Allegion", ticker: "ALLE", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+9.6%" }, { label: "Stock, call day", value: "+11.0%" } ],
    href: "companies/alle-q3-26.html"
  },

  {
    name: "Alliant Energy", ticker: "LNT", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "Ongoing EPS", value: "$1.52" }, { label: "Stock, call day", value: "+1.4%" } ],
    href: "companies/lnt-q3-26.html"
  },

  {
    name: "Altria", ticker: "MO", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+1%" }, { label: "Stock, call day", value: "+5.2%" } ],
    href: "companies/mo-q3-26.html"
  },

  {
    name: "Amcor", ticker: "AMCR", groups: ["sp500", "materials"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 4, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+7%" }, { label: "Stock, next day", value: "-5.5%" } ],
    href: "companies/amcr-q1-fy27.html"
  },

  {
    name: "Ameren", ticker: "AEE", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 6, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$2.42" }, { label: "Stock, call day", value: "+0.0%" } ],
    href: "companies/aee-q3-26.html"
  },

  {
    name: "AIG", ticker: "AIG", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$2.06" }, { label: "Stock, call day", value: "+1.5%" } ],
    href: "companies/aig-q3-26.html"
  },

  {
    name: "American Water Works", ticker: "AWK", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$2.00" }, { label: "Stock, call day", value: "+1.7%" } ],
    href: "companies/awk-q3-26.html"
  },

  {
    name: "Ameriprise Financial", ticker: "AMP", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+10%" }, { label: "Stock, call day", value: "+1.7%" } ],
    href: "companies/amp-q3-26.html"
  },

  {
    name: "AMETEK", ticker: "AME", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+17%" }, { label: "Stock, next day", value: "-4.6%" } ],
    href: "companies/ame-q3-26.html"
  },

  {
    name: "Amgen", ticker: "AMGN", groups: ["sp500", "healthcare", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8%" }, { label: "Stock, next day", value: "+3.7%" } ],
    href: "companies/amgn-q3-26.html"
  },

  {
    name: "Amphenol", ticker: "APH", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+65%" }, { label: "Stock, call day", value: "+3.5%" } ],
    href: "companies/aph-q3-26.html"
  },

  {
    name: "Analog Devices", ticker: "ADI", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 24, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+42%" }, { label: "Stock, call day", value: "-17.4%" } ],
    href: "companies/adi-q4-fy26.html"
  },

  {
    name: "Aon", ticker: "AON", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+3%" }, { label: "Stock, call day", value: "+4.4%" } ],
    href: "companies/aon-q3-26.html"
  },

  {
    name: "APA Corporation", ticker: "APA", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.94" }, { label: "Stock, call day", value: "-2.3%" } ],
    href: "companies/apa-q3-26.html"
  },

  {
    name: "Apollo Global Management", ticker: "APO", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "n/a" }, { label: "Stock, call day", value: "-4.9%" } ],
    href: "companies/apo-q3-26.html"
  },

  {
    name: "Applied Materials", ticker: "AMAT", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 12, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+53%" }, { label: "Stock, next day", value: "-2.7%" } ],
    href: "companies/amat-q4-fy26.html"
  },

  {
    name: "AppLovin", ticker: "APP", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+55%" }, { label: "Stock, next day", value: "+31.0%" } ],
    href: "companies/app-q3-26.html"
  },

  {
    name: "Aptiv", ticker: "APTV", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+2%" }, { label: "Stock, call day", value: "-6.5%" } ],
    href: "companies/aptv-q3-26.html"
  },

  {
    name: "Arch Capital Group", ticker: "ACGL", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$2.67" }, { label: "Stock, call day", value: "+2.2%" } ],
    href: "companies/acgl-q3-26.html"
  },

  {
    name: "Ares Management", ticker: "ARES", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "n/a" }, { label: "Stock, call day", value: "+2.9%" } ],
    href: "companies/ares-q3-26.html"
  },

  {
    name: "Arista Networks", ticker: "ANET", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+58.5%" }, { label: "Stock, next day", value: "+5.0%" } ],
    href: "companies/anet-q3-26.html"
  },

  {
    name: "Arthur J. Gallagher & Co.", ticker: "AJG", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+17%" }, { label: "Stock, next day", value: "+2.9%" } ],
    href: "companies/ajg-q3-26.html"
  },

  {
    name: "Assurant", ticker: "AIZ", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "EPS ex-cat", value: "$6.46" }, { label: "Stock, call day", value: "+4.2%" } ],
    href: "companies/aiz-q3-26.html"
  },

  {
    name: "Atmos Energy", ticker: "ATO", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "FY26 diluted EPS", value: "$8.49" }, { label: "Stock, call day", value: "-0.8%" } ],
    href: "companies/ato-q4-fy26.html"
  },

  {
    name: "Autodesk", ticker: "ADSK", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 FY2027", callDate: "Nov 24, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+17%" }, { label: "Stock, next day", value: "-3.5%" } ],
    href: "companies/adsk-q3-fy27.html"
  },

  {
    name: "Automatic Data Processing", ticker: "ADP", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q1 FY2027", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, call day", value: "-2.6%" } ],
    href: "companies/adp-q1-fy27.html"
  },

  {
    name: "AutoZone", ticker: "AZO", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q4 FY2026", callDate: "Sep 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5.6%" }, { label: "Stock, call day", value: "+3.3%" } ],
    href: "companies/azo-q4-fy26.html"
  },

  {
    name: "Avery Dennison", ticker: "AVY", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5%" }, { label: "Stock, call day", value: "+0.8%" } ],
    href: "companies/avy-q3-26.html"
  },

  {
    name: "Axon Enterprise", ticker: "AXON", groups: ["sp500", "industrials", "aerospace"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+28%" }, { label: "Stock, next day", value: "-18.2%" } ],
    href: "companies/axon-q3-26.html"
  },

  {
    name: "Baker Hughes", ticker: "BKR", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+14%" }, { label: "Stock, call day", value: "-7.4%" } ],
    href: "companies/bkr-q3-26.html"
  },

  {
    name: "Ball Corporation", ticker: "BALL", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Comparable EPS", value: "$1.10" }, { label: "Stock, call day", value: "-7.1%" } ],
    href: "companies/ball-q3-26.html"
  },

  {
    name: "Baxter International", ticker: "BAX", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+5%" }, { label: "Stock, call day", value: "-7.7%" } ],
    href: "companies/bax-q3-26.html"
  },

  {
    name: "Becton Dickinson", ticker: "BDX", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+5.6%" }, { label: "Stock, call day", value: "+2.1%" } ],
    href: "companies/bdx-q4-fy26.html"
  },

  {
    name: "Best Buy", ticker: "BBY", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 FY2027", callDate: "Nov 24, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+5.8%" }, { label: "Stock, call day", value: "+2.7%" } ],
    href: "companies/bby-q3-fy27.html"
  },

  {
    name: "Biogen", ticker: "BIIB", groups: ["sp500", "healthcare", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+11%" }, { label: "Stock, call day", value: "-3.4%" } ],
    href: "companies/biib-q3-26.html"
  },

  {
    name: "BlackRock", ticker: "BLK", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 14, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+19%" }, { label: "Stock, call day", value: "+0.7%" } ],
    href: "companies/blk-q3-26.html"
  },

  {
    name: "Blackstone Inc.", ticker: "BX", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8%" }, { label: "Stock, call day", value: "+8.4%" } ],
    href: "companies/bx-q3-26.html"
  },

  {
    name: "Block, Inc.", ticker: "XYZ", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.13" }, { label: "Stock, next day", value: "+15.3%" } ],
    href: "companies/xyz-q3-26.html"
  },

  {
    name: "Bloom Energy", ticker: "BE", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+138%" }, { label: "Stock, next day", value: "-11.2%" } ],
    href: "companies/be-q3-26.html"
  },

  {
    name: "BNY Mellon", ticker: "BNY", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 15, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, call day", value: "+3.2%" } ],
    href: "companies/bny-q3-26.html"
  },

  {
    name: "Booking Holdings", ticker: "BKNG", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+9%" }, { label: "Stock, next day", value: "+9.8%" } ],
    href: "companies/bkng-q3-26.html"
  },

  {
    name: "Boston Scientific", ticker: "BSX", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+1.5%" }, { label: "Stock, call day", value: "-5.8%" } ],
    href: "companies/bsx-q3-26.html"
  },

  {
    name: "Broadridge Financial Solutions", ticker: "BR", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+5%" }, { label: "Stock, call day", value: "-0.2%" } ],
    href: "companies/br-q1-fy27.html"
  },

  {
    name: "Brown & Brown", ticker: "BRO", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+7.4%" }, { label: "Stock, call day", value: "-5.0%" } ],
    href: "companies/bro-q3-26.html"
  },

  {
    name: "Bunge Global", ticker: "BG", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$2.56" }, { label: "Stock, call day", value: "-4.7%" } ],
    href: "companies/bg-q3-26.html"
  },

  {
    name: "BXP, Inc.", ticker: "BXP", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Q3 FFO/share", value: "$1.89" }, { label: "Stock, call day", value: "+1.0%" } ],
    href: "companies/bxp-q3-26.html"
  },

  {
    name: "C.H. Robinson", ticker: "CHRW", groups: ["sp500", "industrials", "transport"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+29.5%" }, { label: "Stock, call day", value: "-11.1%" } ],
    href: "companies/chrw-q3-26.html"
  },

  {
    name: "Cadence Design Systems", ticker: "CDNS", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 26, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+22%" }, { label: "Stock, next day", value: "+6.5%" } ],
    href: "companies/cdns-q3-26.html"
  },

  {
    name: "Carnival Corporation", ticker: "CCL", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Sep 29, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.43" }, { label: "Stock, call day", value: "+13.4%" } ],
    href: "companies/ccl-q3-26.html"
  },

  {
    name: "Carrier Global", ticker: "CARR", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, call day", value: "-1.3%" } ],
    href: "companies/carr-q3-26.html"
  },

  {
    name: "Carvana", ticker: "CVNA", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+42%" }, { label: "Stock, next day", value: "+15.7%" } ],
    href: "companies/cvna-q3-26.html"
  },

  {
    name: "Casey's", ticker: "CASY", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q1 FY2027", callDate: "Sep 9, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+24.3%" }, { label: "Stock, call day", value: "-14.2%" } ],
    href: "companies/casy-q1-fy27.html"
  },

  {
    name: "CBRE Group", ticker: "CBRE", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+13%" }, { label: "Stock, call day", value: "-2.5%" } ],
    href: "companies/cbre-q3-26.html"
  },

  {
    name: "CDW Corporation", ticker: "CDW", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+18%" }, { label: "Stock, call day", value: "+12.7%" } ],
    href: "companies/cdw-q3-26.html"
  },

  {
    name: "CenterPoint Energy", ticker: "CNP", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "adj. EPS", value: "$0.53" }, { label: "Stock, call day", value: "+1.9%" } ],
    href: "companies/cnp-q3-26.html"
  },

  {
    name: "CF Industries", ticker: "CF", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Diluted EPS", value: "$2.87" }, { label: "Stock, call day", value: "+6.2%" } ],
    href: "companies/cf-q3-26.html"
  },

  {
    name: "Charles River Laboratories", ticker: "CRL", groups: ["sp500", "healthcare", "biopharma", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-2.2%" }, { label: "Stock, call day", value: "-7.3%" } ],
    href: "companies/crl-q3-26.html"
  },

  {
    name: "Charles Schwab Corporation", ticker: "SCHW", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 15, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+17%" }, { label: "Stock, next day", value: "-2.3%" } ],
    href: "companies/schw-q3-26.html"
  },

  {
    name: "Chipotle Mexican Grill", ticker: "CMG", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+9.6%" }, { label: "Stock, next day", value: "+8.9%" } ],
    href: "companies/cmg-q3-26.html"
  },

  {
    name: "Church & Dwight", ticker: "CHD", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+1%" }, { label: "Stock, call day", value: "+1.2%" } ],
    href: "companies/chd-q3-26.html"
  },

  {
    name: "Ciena", ticker: "CIEN", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 FY2026", callDate: "Sep 3, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+37%" }, { label: "Stock, call day", value: "-10.4%" } ],
    href: "companies/cien-q3-fy26.html"
  },

  {
    name: "Cincinnati Financial", ticker: "CINF", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "-18%" }, { label: "Stock, call day", value: "+2.3%" } ],
    href: "companies/cinf-q3-26.html"
  },

  {
    name: "Cintas", ticker: "CTAS", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q1 FY2027", callDate: "Sep 23, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+10.9%" }, { label: "Stock, call day", value: "-3.4%" } ],
    href: "companies/ctas-q1-fy27.html"
  },

  {
    name: "Citizens Financial Group", ticker: "CFG", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 16, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+10%" }, { label: "Stock, call day", value: "-0.1%" } ],
    href: "companies/cfg-q3-26.html"
  },

  {
    name: "Clorox", ticker: "CLX", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 2, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+33%" }, { label: "Stock, next day", value: "+4.3%" } ],
    href: "companies/clx-q1-fy27.html"
  },

  {
    name: "CME Group", ticker: "CME", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+13%" }, { label: "Stock, call day", value: "+0.2%" } ],
    href: "companies/cme-q3-26.html"
  },

  {
    name: "Cognizant", ticker: "CTSH", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+4.8%" }, { label: "Stock, call day", value: "-5.8%" } ],
    href: "companies/ctsh-q3-26.html"
  },

  {
    name: "Coherent Corp.", ticker: "COHR", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+50%" }, { label: "Stock, next day", value: "-13.0%" } ],
    href: "companies/cohr-q1-fy27.html"
  },

  {
    name: "Coinbase", ticker: "COIN", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Adj. EBITDA", value: "$333M" }, { label: "Stock, next day", value: "-10.6%" } ],
    href: "companies/coin-q3-26.html"
  },

  {
    name: "Colgate-Palmolive", ticker: "CL", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+4.6%" }, { label: "Stock, call day", value: "+2.3%" } ],
    href: "companies/cl-q3-26.html"
  },

  {
    name: "Comfort Systems USA", ticker: "FIX", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 23, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+54%" }, { label: "Stock, call day", value: "-9.3%" } ],
    href: "companies/fix-q3-26.html"
  },

  {
    name: "Constellation Brands", ticker: "STZ", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q2 FY2027", callDate: "Oct 7, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, call day", value: "+2.4%" } ],
    href: "companies/stz-q2-fy27.html"
  },

  {
    name: "Constellation Energy", ticker: "CEG", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 9, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+45%" }, { label: "Stock, call day", value: "+10.5%" } ],
    href: "companies/ceg-q3-26.html"
  },

  {
    name: "The Cooper Companies", ticker: "COO", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 FY2026", callDate: "Sep 9, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+1%" }, { label: "Stock, next day", value: "-14.7%" } ],
    href: "companies/coo-q3-fy26.html"
  },

  {
    name: "Copart", ticker: "CPRT", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q4 FY2026", callDate: "Sep 10, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+2.4%" }, { label: "Stock, next day", value: "-2.6%" } ],
    href: "companies/cprt-q4-fy26.html"
  },

  {
    name: "Corning Inc.", ticker: "GLW", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+19%" }, { label: "Stock, call day", value: "-1.1%" } ],
    href: "companies/glw-q3-26.html"
  },

  {
    name: "Corpay", ticker: "CPAY", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+18%" }, { label: "Stock, next day", value: "+6.8%" } ],
    href: "companies/cpay-q3-26.html"
  },

  {
    name: "CoStar Group", ticker: "CSGP", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+14%" }, { label: "Stock, next day", value: "-14.0%" } ],
    href: "companies/csgp-q3-26.html"
  },

  {
    name: "CRH plc", ticker: "CRH", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+3%" }, { label: "Stock, call day", value: "+4.7%" } ],
    href: "companies/crh-q3-26.html"
  },

  {
    name: "CrowdStrike", ticker: "CRWD", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 FY2027", callDate: "Nov 23, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+28%" }, { label: "Stock, call day", value: "-8.9%" } ],
    href: "companies/crwd-q3-fy27.html"
  },

  {
    name: "Crown Castle", ticker: "CCI", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "-5%" }, { label: "Stock, next day", value: "+0.2%" } ],
    href: "companies/cci-q3-26.html"
  },

  {
    name: "Cummins", ticker: "CMI", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+13%" }, { label: "Stock, call day", value: "-4.9%" } ],
    href: "companies/cmi-q3-26.html"
  },

  {
    name: "Danaher Corporation", ticker: "DHR", groups: ["sp500", "healthcare", "biopharma", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 21, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8.5%" }, { label: "Stock, call day", value: "+4.3%" } ],
    href: "companies/dhr-q3-26.html"
  },

  {
    name: "Darden Restaurants", ticker: "DRI", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q1 FY2027", callDate: "Sep 24, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+5.1%" }, { label: "Stock, call day", value: "-3.0%" } ],
    href: "companies/dri-q1-fy27.html"
  },

  {
    name: "Datadog", ticker: "DDOG", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+35%" }, { label: "Stock, call day", value: "-14.4%" } ],
    href: "companies/ddog-q3-26.html"
  },

  {
    name: "DaVita", ticker: "DVA", groups: ["sp500", "healthcare", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+4.6%" }, { label: "Stock, next day", value: "-3.0%" } ],
    href: "companies/dva-q3-26.html"
  },

  {
    name: "Deckers Brands", ticker: "DECK", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q2 FY2027", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+3.5%" }, { label: "Stock, next day", value: "-4.9%" } ],
    href: "companies/deck-q2-fy27.html"
  },

  {
    name: "Devon Energy", ticker: "DVN", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 6, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.42" }, { label: "Stock, call day", value: "-1.6%" } ],
    href: "companies/dvn-q3-26.html"
  },

  {
    name: "Diamondback Energy", ticker: "FANG", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "GAAP EPS", value: "$5.69" }, { label: "Stock, call day", value: "-3.7%" } ],
    href: "companies/fang-q3-26.html"
  },

  {
    name: "Dexcom", ticker: "DXCM", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+11%" }, { label: "Stock, next day", value: "+3.0%" } ],
    href: "companies/dxcm-q3-26.html"
  },

  {
    name: "Digital Realty", ticker: "DLR", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Core FFO/share", value: "$2.10" }, { label: "Stock, next day", value: "-1.2%" } ],
    href: "companies/dlr-q3-26.html"
  },

  {
    name: "Dollar General", ticker: "DG", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q2 FY2026", callDate: "Aug 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+5.2%" }, { label: "Stock, call day", value: "+2.5%" } ],
    href: "companies/dg-q2-fy26.html"
  },

  {
    name: "Dollar Tree", ticker: "DLTR", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 FY2026", callDate: "Nov 24, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6.9%" }, { label: "Stock, call day", value: "+11.2%" } ],
    href: "companies/dltr-q3-fy26.html"
  },

  {
    name: "Dominion Energy", ticker: "D", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.28" }, { label: "Stock, call day", value: "+2.3%" } ],
    href: "companies/d-q3-26.html"
  },

  {
    name: "Domino's Pizza", ticker: "DPZ", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 13, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+3.4%" }, { label: "Stock, call day", value: "-4.8%" } ],
    href: "companies/dpz-q3-26.html"
  },

  {
    name: "DoorDash", ticker: "DASH", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+34%" }, { label: "Stock, call day", value: "+5.6%" } ],
    href: "companies/dash-q3-26.html"
  },

  {
    name: "Dover Corporation", ticker: "DOV", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+8%" }, { label: "Stock, call day", value: "-2.2%" } ],
    href: "companies/dov-q3-26.html"
  },

  {
    name: "Dow Inc.", ticker: "DOW", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+13%" }, { label: "Stock, call day", value: "+4.7%" } ],
    href: "companies/dow-q3-26.html"
  },

  {
    name: "D. R. Horton", ticker: "DHI", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q4 FY2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-2%" }, { label: "Stock, call day", value: "+2.5%" } ],
    href: "companies/dhi-q4-fy26.html"
  },

  {
    name: "DTE Energy", ticker: "DTE", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$2.30" }, { label: "Stock, next day", value: "+0.2%" } ],
    href: "companies/dte-q3-26.html"
  },

  {
    name: "Duke Energy", ticker: "DUK", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.99" }, { label: "Stock, call day", value: "+0.4%" } ],
    href: "companies/duk-q3-26.html"
  },

  {
    name: "DuPont", ticker: "DD", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+4%" }, { label: "Stock, call day", value: "+8.6%" } ],
    href: "companies/dd-q3-26.html"
  },

  {
    name: "Eaton Corporation", ticker: "ETN", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+28%" }, { label: "Stock, call day", value: "+7.0%" } ],
    href: "companies/etn-q3-26.html"
  },

  {
    name: "eBay Inc.", ticker: "EBAY", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+11%" }, { label: "Stock, next day", value: "+2.7%" } ],
    href: "companies/ebay-q3-26.html"
  },

  {
    name: "Ecolab", ticker: "ECL", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+13%" }, { label: "Stock, call day", value: "+0.8%" } ],
    href: "companies/ecl-q3-26.html"
  },

  {
    name: "Edison International", ticker: "EIX", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "-15%" }, { label: "Stock, next day", value: "-1.0%" } ],
    href: "companies/eix-q3-26.html"
  },

  {
    name: "Edwards Lifesciences", ticker: "EW", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+11.2%" }, { label: "Stock, next day", value: "+1.5%" } ],
    href: "companies/ew-q3-26.html"
  },

  {
    name: "EMCOR Group", ticker: "EME", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+28.8%" }, { label: "Stock, call day", value: "+1.6%" } ],
    href: "companies/eme-q3-26.html"
  },

  {
    name: "Emerson Electric", ticker: "EMR", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 4, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+7%" }, { label: "Stock, call day", value: "+2.4%" } ],
    href: "companies/emr-q4-fy26.html"
  },

  {
    name: "Entergy", ticker: "ETR", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 2, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.98" }, { label: "Stock, call day", value: "-0.2%" } ],
    href: "companies/etr-q3-26.html"
  },

  {
    name: "EOG Resources", ticker: "EOG", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 6, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$4.87" }, { label: "Stock, call day", value: "+1.5%" } ],
    href: "companies/eog-q3-26.html"
  },

  {
    name: "Equifax", ticker: "EFX", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+10%" }, { label: "Stock, call day", value: "+11.3%" } ],
    href: "companies/efx-q3-26.html"
  },

  {
    name: "Essex Property Trust", ticker: "ESS", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Core FFO/share", value: "$4.00" }, { label: "Stock, call day", value: "-4.9%" } ],
    href: "companies/ess-q3-26.html"
  },

  {
    name: "Estée Lauder", ticker: "EL", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 2, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7%" }, { label: "Stock, call day", value: "-4.1%" } ],
    href: "companies/el-q1-fy27.html"
  },

  {
    name: "Everest Group", ticker: "EG", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$7.62" }, { label: "Stock, call day", value: "+3.5%" } ],
    href: "companies/eg-q3-26.html"
  },

  {
    name: "Evergy", ticker: "EVRG", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$2.58" }, { label: "Stock, call day", value: "+1.4%" } ],
    href: "companies/evrg-q3-26.html"
  },

  {
    name: "Eversource Energy", ticker: "ES", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Negative",
    stats: [ { label: "Adj. EPS", value: "$0.92" }, { label: "Stock, call day", value: "+2.1%" } ],
    href: "companies/es-q3-26.html"
  },

  {
    name: "Exelon", ticker: "EXC", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "operating EPS", value: "$0.87" }, { label: "Stock, call day", value: "+0.5%" } ],
    href: "companies/exc-q3-26.html"
  },

  {
    name: "Expand Energy", ticker: "EXE", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$1.46" }, { label: "Stock, call day", value: "-3.2%" } ],
    href: "companies/exe-q3-26.html"
  },

  {
    name: "Expedia Group", ticker: "EXPE", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, next day", value: "-13.7%" } ],
    href: "companies/expe-q3-26.html"
  },

  {
    name: "Extra Space Storage", ticker: "EXR", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Core FFO/share", value: "$2.17" }, { label: "Stock, call day", value: "+0.1%" } ],
    href: "companies/exr-q3-26.html"
  },

  {
    name: "F5, Inc.", ticker: "FFIV", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+13%" }, { label: "Stock, next day", value: "-20.4%" } ],
    href: "companies/ffiv-q4-fy26.html"
  },

  {
    name: "FactSet", ticker: "FDS", groups: ["sp500", "fig"], status: "live",
    quarter: "Q4 FY2026", callDate: "Sep 30, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6.3%" }, { label: "Stock, call day", value: "+3.8%" } ],
    href: "companies/fds-q4-fy26.html"
  },

  {
    name: "Fair Isaac", ticker: "FICO", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 4, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+27%" }, { label: "Stock, next day", value: "+0.9%" } ],
    href: "companies/fico-q4-fy26.html"
  },

  {
    name: "Fastenal", ticker: "FAST", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 14, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+15.5%" }, { label: "Stock, call day", value: "+1.1%" } ],
    href: "companies/fast-q3-26.html"
  },

  {
    name: "Federal Realty", ticker: "FRT", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+5.2%" }, { label: "Stock, call day", value: "-1.1%" } ],
    href: "companies/frt-q3-26.html"
  },

  {
    name: "Fidelity National Information Services", ticker: "FIS", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+3.7%" }, { label: "Stock, call day", value: "-23.7%" } ],
    href: "companies/fis-q3-26.html"
  },

  {
    name: "Ferguson Enterprises", ticker: "FERG", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 FY2026", callDate: "Nov 9, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+9.5%" }, { label: "Stock, call day", value: "+11.2%" } ],
    href: "companies/ferg-q3-fy26.html"
  },

  {
    name: "Fifth Third Bancorp", ticker: "FITB", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 19, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$1.13" }, { label: "Stock, call day", value: "+0.3%" } ],
    href: "companies/fitb-q3-26.html"
  },

  {
    name: "First Solar", ticker: "FSLR", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-23%" }, { label: "Stock, next day", value: "-1.4%" } ],
    href: "companies/fslr-q3-26.html"
  },

  {
    name: "FirstEnergy", ticker: "FE", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, call day", value: "+0.3%" } ],
    href: "companies/fe-q3-26.html"
  },

  {
    name: "Fiserv", ticker: "FISV", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-1%" }, { label: "Stock, call day", value: "+12.5%" } ],
    href: "companies/fisv-q3-26.html"
  },

  {
    name: "Fortinet", ticker: "FTNT", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+20%" }, { label: "Stock, next day", value: "-20.1%" } ],
    href: "companies/ftnt-q3-26.html"
  },

  {
    name: "Fortive", ticker: "FTV", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7.8%" }, { label: "Stock, call day", value: "+4.0%" } ],
    href: "companies/ftv-q3-26.html"
  },

  {
    name: "Fox Corporation (Class A)", ticker: "FOXA", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 2, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+22%" }, { label: "Stock, call day", value: "-0.8%" } ],
    href: "companies/foxa-q1-fy27.html"
  },

  {
    name: "Franklin Resources", ticker: "BEN", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 6, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7.5% (FY)" }, { label: "Stock, call day", value: "+4.7%" } ],
    href: "companies/ben-q4-fy26.html"
  },

  {
    name: "Freeport-McMoRan", ticker: "FCX", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+7%" }, { label: "Stock, call day", value: "+1.2%" } ],
    href: "companies/fcx-q3-26.html"
  },

  {
    name: "Garmin", ticker: "GRMN", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, call day", value: "-5.8%" } ],
    href: "companies/grmn-q3-26.html"
  },

  {
    name: "Gartner", ticker: "IT", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+2%" }, { label: "Stock, call day", value: "-13.2%" } ],
    href: "companies/it-q3-26.html"
  },

  {
    name: "GE HealthCare", ticker: "GEHC", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6.2% org." }, { label: "Stock, call day", value: "+6.6%" } ],
    href: "companies/gehc-q3-26.html"
  },

  {
    name: "GE Vernova", ticker: "GEV", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+18%" }, { label: "Stock, call day", value: "-1.9%" } ],
    href: "companies/gev-q3-26.html"
  },

  {
    name: "Gen Digital", ticker: "GEN", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q2 FY2027", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, next day", value: "+15.8%" } ],
    href: "companies/gen-q2-fy27.html"
  },

  {
    name: "Generac", ticker: "GNRC", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+16%" }, { label: "Stock, call day", value: "+3.9%" } ],
    href: "companies/gnrc-q3-26.html"
  },

  {
    name: "General Mills", ticker: "GIS", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q1 FY2027", callDate: "Sep 23, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-3%" }, { label: "Stock, call day", value: "+1.0%" } ],
    href: "companies/gis-q1-fy27.html"
  },

  {
    name: "Genuine Parts Company", ticker: "GPC", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+4.2%" }, { label: "Stock, call day", value: "-5.1%" } ],
    href: "companies/gpc-q3-26.html"
  },

  {
    name: "Gilead Sciences", ticker: "GILD", groups: ["sp500", "healthcare", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+13%" }, { label: "Stock, next day", value: "+3.1%" } ],
    href: "companies/gild-q3-26.html"
  },

  {
    name: "Global Payments", ticker: "GPN", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+4%" }, { label: "Stock, call day", value: "-1.2%" } ],
    href: "companies/gpn-q3-26.html"
  },

  {
    name: "Globe Life", ticker: "GL", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+7%" }, { label: "Stock, call day", value: "-0.7%" } ],
    href: "companies/gl-q3-26.html"
  },

  {
    name: "GoDaddy", ticker: "GDDY", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, next day", value: "+10.7%" } ],
    href: "companies/gddy-q3-26.html"
  },

  {
    name: "Halliburton", ticker: "HAL", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$0.60" }, { label: "Stock, call day", value: "+1.8%" } ],
    href: "companies/hal-q3-26.html"
  },

  {
    name: "The Hartford", ticker: "HIG", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Negative",
    stats: [ { label: "Adj. EPS", value: "$3.50" }, { label: "Stock, call day", value: "-1.8%" } ],
    href: "companies/hig-q3-26.html"
  },

  {
    name: "Hasbro", ticker: "HAS", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+15%" }, { label: "Stock, call day", value: "+11.2%" } ],
    href: "companies/has-q3-26.html"
  },

  {
    name: "Healthpeak Properties", ticker: "DOC", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Negative",
    stats: [ { label: "FFO as adjusted", value: "$0.44" }, { label: "Stock, call day", value: "+0.4%" } ],
    href: "companies/doc-q3-26.html"
  },

  {
    name: "Henry Schein", ticker: "HSIC", groups: ["sp500", "healthcare", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+4.0%" }, { label: "Stock, call day", value: "-4.8%" } ],
    href: "companies/hsic-q3-26.html"
  },

  {
    name: "The Hershey Company", ticker: "HSY", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+3%" }, { label: "Stock, call day", value: "-2.1%" } ],
    href: "companies/hsy-q3-26.html"
  },

  {
    name: "Hewlett Packard Enterprise", ticker: "HPE", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 23, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+50%" }, { label: "Stock, next day", value: "-16.3%" } ],
    href: "companies/hpe-q4-fy26.html"
  },

  {
    name: "Hilton", ticker: "HLT", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$2.45" }, { label: "Stock, call day", value: "-2.1%" } ],
    href: "companies/hlt-q3-26.html"
  },

  {
    name: "Honeywell Aerospace", ticker: "HONA", groups: ["sp500", "industrials", "aerospace"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+2.4% org." }, { label: "Stock, next day", value: "-9.6%" } ],
    href: "companies/hona-q3-26.html"
  },

  {
    name: "Honeywell Technologies", ticker: "HON", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+1% (+7% org.)" }, { label: "Stock, call day", value: "+1.7%" } ],
    href: "companies/hon-q3-26.html"
  },

  {
    name: "Host Hotels & Resorts", ticker: "HST", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Positive",
    stats: [ { label: "Adj. FFO/share", value: "$0.39" }, { label: "Stock, call day", value: "-5.7%" } ],
    href: "companies/hst-q3-26.html"
  },

  {
    name: "Howmet Aerospace", ticker: "HWM", groups: ["sp500", "industrials", "aerospace"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+29%" }, { label: "Stock, call day", value: "+5.5%" } ],
    href: "companies/hwm-q3-26.html"
  },

  {
    name: "Hubbell Incorporated", ticker: "HUBB", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+25%" }, { label: "Stock, call day", value: "-5.5%" } ],
    href: "companies/hubb-q3-26.html"
  },

  {
    name: "Huntington Bancshares", ticker: "HBAN", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Negative",
    stats: [ { label: "Adj. EPS", value: "$0.38" }, { label: "Stock, call day", value: "-0.4%" } ],
    href: "companies/hban-q3-26.html"
  },

  {
    name: "Huntington Ingalls Industries", ticker: "HII", groups: ["sp500", "industrials", "aerospace"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+10.8%" }, { label: "Stock, call day", value: "+13.2%" } ],
    href: "companies/hii-q3-26.html"
  },

  {
    name: "IDEX Corporation", ticker: "IEX", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+8%" }, { label: "Stock, call day", value: "+2.3%" } ],
    href: "companies/iex-q3-26.html"
  },

  {
    name: "Idexx Laboratories", ticker: "IDXX", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 2, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+10% org." }, { label: "Stock, call day", value: "+21.8%" } ],
    href: "companies/idxx-q3-26.html"
  },

  {
    name: "Illinois Tool Works", ticker: "ITW", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+4.4%" }, { label: "Stock, call day", value: "-0.1%" } ],
    href: "companies/itw-q3-26.html"
  },

  {
    name: "Illumina, Inc.", ticker: "ILMN", groups: ["sp500", "healthcare", "biopharma", "healthservices"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+4.7% org." }, { label: "Stock, next day", value: "-18.6%" } ],
    href: "companies/ilmn-q3-26.html"
  },

  {
    name: "Incyte", ticker: "INCY", groups: ["sp500", "healthcare", "biopharma"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+14%" }, { label: "Stock, call day", value: "-0.1%" } ],
    href: "companies/incy-q3-26.html"
  },

  {
    name: "Ingersoll Rand", ticker: "IR", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, call day", value: "+0.0%" } ],
    href: "companies/ir-q3-26.html"
  },

  {
    name: "Insulet Corporation", ticker: "PODD", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+19.2%" }, { label: "Stock, call day", value: "+6.6%" } ],
    href: "companies/podd-q3-26.html"
  },

  {
    name: "Interactive Brokers", ticker: "IBKR", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 15, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+16%" }, { label: "Stock, next day", value: "-3.9%" } ],
    href: "companies/ibkr-q3-26.html"
  },

  {
    name: "Intercontinental Exchange", ticker: "ICE", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+15%" }, { label: "Stock, call day", value: "+4.5%" } ],
    href: "companies/ice-q3-26.html"
  },

  {
    name: "International Flavors & Fragrances", ticker: "IFF", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 4, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+5% cn" }, { label: "Stock, call day", value: "-4.9%" } ],
    href: "companies/iff-q3-26.html"
  },

  {
    name: "International Paper", ticker: "IP", groups: ["sp500", "materials"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Adj. EPS", value: "$0.37" }, { label: "Stock, call day", value: "+3.3%" } ],
    href: "companies/ip-q3-26.html"
  },

  {
    name: "Intuit", ticker: "INTU", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 19, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+12%" }, { label: "Stock, next day", value: "-12.8%" } ],
    href: "companies/intu-q1-fy27.html"
  },

  {
    name: "Intuitive Surgical", ticker: "ISRG", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 20, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+22%" }, { label: "Stock, next day", value: "-2.3%" } ],
    href: "companies/isrg-q3-26.html"
  },

  {
    name: "Invesco", ticker: "IVZ", groups: ["sp500", "fig", "banks"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+16%" }, { label: "Stock, call day", value: "-0.4%" } ],
    href: "companies/ivz-q3-26.html"
  },

  {
    name: "Everpure", ticker: "P", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 FY2027", callDate: "Nov 18, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+51%" }, { label: "Stock, next day", value: "+4.7%" } ],
    href: "companies/p-q3-fy27.html"
  },

  {
    name: "Flex Ltd.", ticker: "FLEX", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q2 FY2027", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+25%" }, { label: "Stock, call day", value: "+11.6%" } ],
    href: "companies/flex-q2-fy27.html"
  },

  {
    name: "Alphabet Inc. (Class C)", ticker: "GOOG", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+25%" }, { label: "Stock, next day", value: "-12.3%" } ],
    href: "companies/goog-q3-26.html"
  },

  {
    name: "American Electric Power", ticker: "AEP", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 28, 2026", read: "Positive",
    stats: [ { label: "Adj. EPS", value: "$2.23" }, { label: "Stock, call day", value: "-1.6%" } ],
    href: "companies/aep-q3-26.html"
  },

  {
    name: "Cboe Global Markets", ticker: "CBOE", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 30, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+18%" }, { label: "Stock, call day", value: "+6.8%" } ],
    href: "companies/cboe-q3-26.html"
  },

  {
    name: "Hormel Foods", ticker: "HRL", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 FY2026", callDate: "Aug 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-2%" }, { label: "Stock, call day", value: "-10.2%" } ],
    href: "companies/hrl-q3-fy26.html"
  },

  {
    name: "Okta, Inc.", ticker: "OKTA", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q2 FY2027", callDate: "Aug 26, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+11%" }, { label: "Stock, next day", value: "+28.6%" } ],
    href: "companies/okta-q2-fy27.html"
  },

  {
    name: "Veeva Systems Inc.", ticker: "VEEV", groups: ["sp500", "healthcare"], status: "live",
    quarter: "Q2 FY2027", callDate: "Aug 26, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+18%" }, { label: "Stock, next day", value: "+15.2%" } ],
    href: "companies/veev-q2-fy27.html"
  },

  {
    name: "Ulta Beauty, Inc.", ticker: "ULTA", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q2 FY2026", callDate: "Aug 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+8.9%" }, { label: "Stock, next day", value: "-4.2%" } ],
    href: "companies/ulta-q2-fy26.html"
  },

  {
    name: "Nordson Corporation", ticker: "NDSN", groups: ["sp500", "industrials"], status: "live",
    quarter: "Q3 FY2026", callDate: "Aug 19, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+10%" }, { label: "Stock, next day", value: "+8.0%" } ],
    href: "companies/ndsn-q3-fy26.html"
  },

  {
    name: "The J.M. Smucker Company", ticker: "SJM", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q2 FY2027", callDate: "Nov 24, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-2%" }, { label: "Stock, call day", value: "-1.5%" } ],
    href: "companies/sjm-q2-fy27.html"
  },

  {
    name: "News Corporation (Class B)", ticker: "NWS", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+6%" }, { label: "Stock, next day", value: "-13.2%" } ],
    href: "companies/nws-q1-fy27.html"
  },

  {
    name: "Fox Corporation (Class B)", ticker: "FOX", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 2, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+22%" }, { label: "Stock, call day", value: "-0.4%" } ],
    href: "companies/fox-q1-fy27.html"
  },

  {
    name: "Vivmark Residential", ticker: "VMRK", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Core FFO", value: "$1.03" }, { label: "Stock, call day", value: "+2.4%" } ],
    href: "companies/vmrk-q3-26.html"
  },

  {
    name: "Vylor Inc.", ticker: "VYLR", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 11, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-1%" }, { label: "Stock, next day", value: "-0.1%" } ],
    href: "companies/vylr-q3-26.html"
  },

  {
    name: "Lumentum Holdings Inc.", ticker: "LITE", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q1 FY2027", callDate: "Nov 2, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+137%" }, { label: "Stock, next day", value: "-0.6%" } ],
    href: "companies/lite-q1-fy27.html"
  },

  {
    name: "Loews Corporation", ticker: "L", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 2, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "+2%" }, { label: "Stock, call day", value: "+0.0%" } ],
    href: "companies/l-q3-26.html"
  },

  {
    name: "EchoStar Corporation", ticker: "ECHO", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-69%" }, { label: "Stock, call day", value: "+3.8%" } ],
    href: "companies/echo-q3-26.html"
  },

  {
    name: "NVR, Inc.", ticker: "NVR", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 22, 2026", read: "Negative",
    stats: [ { label: "Revenue", value: "-8%" }, { label: "Stock, call day", value: "+3.6%" } ],
    href: "companies/nvr-q3-26.html"
  },

  {
    name: "PTC Inc.", ticker: "PTC", groups: ["sp500", "tmt"], status: "live",
    quarter: "Q4 FY2026", callDate: "Nov 4, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-25%" }, { label: "Stock, next day", value: "-0.3%" } ],
    href: "companies/ptc-q4-fy26.html"
  },

  {
    name: "The AES Corporation", ticker: "AES", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+15%" }, { label: "Stock, next day", value: "-0.1%" } ],
    href: "companies/aes-q3-26.html"
  },

  {
    name: "Berkshire Hathaway Inc. (Class B)", ticker: "BRK-B", groups: ["sp500", "fig"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 7, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+11%" }, { label: "Stock, next day", value: "+0.8%" } ],
    href: "companies/brk-b-q3-26.html"
  },

  {
    name: "Bio-Techne Corporation", ticker: "TECH", groups: ["sp500", "healthcare", "biopharma", "healthservices"], status: "live",
    quarter: "Q4 FY2026", callDate: "Aug 12, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+1%" }, { label: "Stock, call day", value: "+0.1%" } ],
    href: "companies/tech-q4-fy26.html"
  },

  {
    name: "Brown-Forman Corporation (Class B)", ticker: "BF-B", groups: ["sp500", "consumer"], status: "live",
    quarter: "Q1 FY2027", callDate: "Sep 2, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-1%" }, { label: "Stock, call day", value: "+3.9%" } ],
    href: "companies/bf-b-q1-fy27.html"
  },

  {
    name: "Camden Property Trust", ticker: "CPT", groups: ["sp500", "realestate"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 6, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-4%" }, { label: "Stock, call day", value: "-4.1%" } ],
    href: "companies/cpt-q3-26.html"
  },

  {
    name: "Consolidated Edison, Inc.", ticker: "ED", groups: ["sp500", "utilities"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 5, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+8%" }, { label: "Stock, next day", value: "-2.4%" } ],
    href: "companies/ed-q3-26.html"
  },

  {
    name: "EQT Corporation", ticker: "EQT", groups: ["sp500", "energy"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 27, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "-10%" }, { label: "Stock, next day", value: "-0.1%" } ],
    href: "companies/eqt-q3-26.html"
  },

  {
    name: "Erie Indemnity Company", ticker: "ERIE", groups: ["sp500", "fig", "insurance"], status: "live",
    quarter: "Q3 2026", callDate: "Oct 29, 2026", read: "Mixed",
    stats: [ { label: "Revenue", value: "+0%" }, { label: "Stock, next day", value: "+4.2%" } ],
    href: "companies/erie-q3-26.html"
  },

  {
    name: "Expeditors International of Washington, Inc.", ticker: "EXPD", groups: ["sp500", "industrials", "transport"], status: "live",
    quarter: "Q3 2026", callDate: "Nov 3, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+42%" }, { label: "Stock, next day", value: "-3.2%" } ],
    href: "companies/expd-q3-26.html"
  },

  {
    name: "FedEx Freight Holding Company, Inc.", ticker: "FDXF", groups: ["sp500", "industrials"], status: "live",
    quarter: "Transition period (Jun-Sep 2026)", callDate: "Oct 29, 2026", read: "Positive",
    stats: [ { label: "Revenue", value: "+9%" }, { label: "Stock, next day", value: "+14.9%" } ],
    href: "companies/fdxf-q1-fy27.html"
  },

  // Planned: add new companies above this line.
];
