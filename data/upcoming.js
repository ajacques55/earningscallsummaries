// Upcoming earnings calls for companies in the library.
// date: YYYY-MM-DD (report day). when: release timing. status: "Confirmed" when the company
// announced the date, "Expected" when it comes from a calendar estimate and could move.
// "reported": true marks a call that already happened but whose one-pager waits for the
// next session's stock reaction. Past dates hide themselves on the page.
window.UPCOMING_AS_OF = "Dec 8, 2026";
window.UPCOMING = [
  { date: "2026-12-08", ticker: "LULU", when: "After close; call 4:30 p.m. ET", status: "Confirmed", reported: true },
  { date: "2026-12-08", ticker: "SNPS", when: "After close; call 5:00 p.m. ET", status: "Confirmed", reported: true },
  { date: "2026-12-08", ticker: "CASY", when: "After close; call Dec 9, 8:30 a.m. ET", status: "Confirmed", reported: true },

  { date: "2026-12-09", ticker: "AVGO", when: "After close; call 5:00 p.m. ET", status: "Confirmed" },
  { date: "2026-12-09", ticker: "ADBE", when: "After close", status: "Expected" },
  { date: "2026-12-10", ticker: "CIEN", when: "Before open; call 8:30 a.m. ET", status: "Confirmed" },
  { date: "2026-12-10", ticker: "COST", when: "After close, 4:15 p.m. ET", status: "Expected" },
  { date: "2026-12-14", ticker: "ORCL", when: "After close", status: "Expected" },
  { date: "2026-12-15", ticker: "NDSN", when: "After close", status: "Expected" },
  { date: "2026-12-16", ticker: "FDX", when: "Time not announced", status: "Expected" },
  { date: "2026-12-16", ticker: "LEN", when: "After close", status: "Expected" },
  { date: "2026-12-16", ticker: "JBL", when: "Time not announced", status: "Expected" },
  { date: "2026-12-17", ticker: "MU", when: "After close", status: "Confirmed" },
  { date: "2026-12-17", ticker: "NKE", when: "After close; call 5:00 p.m. ET", status: "Confirmed" },
  { date: "2026-12-17", ticker: "GIS", when: "Before open; webcast 9:00 a.m. ET", status: "Confirmed" },
  { date: "2026-12-17", ticker: "ACN", when: "Time not announced", status: "Expected" },
  { date: "2026-12-17", ticker: "CTAS", when: "Time not announced", status: "Expected" },
  { date: "2026-12-17", ticker: "PAYX", when: "Time not announced", status: "Expected" },
  { date: "2026-12-17", ticker: "FDS", when: "Time not announced", status: "Expected" },
  { date: "2026-12-18", ticker: "DRI", when: "Before open; call 8:30 a.m. ET", status: "Confirmed" },
  { date: "2026-12-18", ticker: "CCL", when: "After close", status: "Expected" }
];
