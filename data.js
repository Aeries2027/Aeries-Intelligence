// Sample data only. Every name, score, and entry here is invented for the prototype.

const DIMENSIONS = [
  { key: "sentiment", name: "Customer sentiment", weight: 30 },
  { key: "relationship", name: "Relationship and engagement", weight: 20 },
  { key: "support", name: "Support experience", weight: 20 },
  { key: "satisfaction", name: "Customer satisfaction", weight: 20 },
  { key: "stability", name: "Account stability and risk", weight: 10 }
];

const CUSTOMERS = [
  { id: "northwind", name: "Northwind Health", owner: "J. Patel", strategic: true, score: 88, prev: 82, status: "healthy", confidence: "High" },
  { id: "summit", name: "Summit Logistics", owner: "M. Chen", strategic: true, score: 71, prev: 80, status: "attn", confidence: "High" },
  { id: "brightline", name: "Brightline Retail", owner: "A. Okafor", strategic: false, score: 52, prev: 66, status: "risk", confidence: "Medium" },
  { id: "harbor", name: "Harbor Financial", owner: "S. Ruiz", strategic: true, score: 83, prev: 83, status: "healthy", confidence: "High" },
  { id: "cedar", name: "Cedar Analytics", owner: "J. Patel", strategic: false, score: 64, prev: 61, status: "attn", confidence: "Low" }
];

const PROFILES = {
  summit: {
    name: "Summit Logistics",
    owner: "M. Chen",
    lastUpdated: "Dec 4, 2026",
    confidence: "High",
    sourceCount: 14,
    summary: [
      "Sentiment cooled after the August go-live. Two escalations on invoice accuracy remain open past 20 days.",
      "Expansion interest in the Denver warehouse was raised in November."
    ],
    recommended: "Executive sponsor check-in before the renewal review.",
    dimensions: [
      { key: "sentiment", score: 64, factors: [
        { text: "Negative: invoice accuracy frustration, raised in 3 of 4 recent customer statements.", sources: 4 },
        { text: "Positive: expansion interest in the Denver warehouse, Nov 5.", sources: 1 }
      ]},
      { key: "relationship", score: 82, factors: [
        { text: "Regular monthly check-ins with the operations lead.", sources: 3 }
      ]},
      { key: "support", score: 48, factors: [
        { text: "Two escalations open for more than 20 days.", sources: 3 },
        { text: "Ticket reopened twice in November. CSAT 3 of 5.", sources: 3 }
      ]},
      { key: "satisfaction", score: 70, factors: [
        { text: "Ticket CSAT used. NPS response is 14 months old.", sources: 2 }
      ]},
      { key: "stability", score: 55, factors: [
        { text: "Renewal review approaching. Executive sponsor not yet confirmed.", sources: 2 }
      ]}
    ],
    missingData: "NPS response for this account is 14 months old. Satisfaction score uses ticket CSAT only.",
    timeline: [
      { date: "Dec 2", source: "Teams meeting", by: "M. Chen", category: "Meeting", type: "Customer statement", sentiment: "Negative", text: "Ops lead asked whether the invoice issue will be fixed before the renewal review." },
      { date: "Nov 18", source: "Support ticket", by: "Freshdesk (sample)", category: "Support", type: "Internal observation", sentiment: "Mixed", text: "Ticket reopened for the second time. CSAT dropped to 3 of 5." },
      { date: "Nov 5", source: "Customer email", by: "Forwarded to intake", category: "Email", type: "Customer statement", sentiment: "Positive", text: "Asked about expanding the pilot to the Denver warehouse.", opportunity: true }
    ]
  }
};

const INTEGRATIONS = [
  { name: "Microsoft 365", status: "Connected", statusClass: "healthy", desc: "Outlook, Teams, calendars. 4 mailboxes approved.", feeds: "Sentiment, Engagement, Stability", sync: "Last sync 12 min ago", action: "Manage" },
  { name: "Salesforce", status: "Needs approval", statusClass: "attn", desc: "Accounts, contacts, opportunities, renewal dates.", feeds: "Stability and risk, Opportunities", sync: "Not yet connected", action: "Request access" },
  { name: "Freshdesk", status: "Needs approval", statusClass: "attn", desc: "Tickets, reopens, escalations, aging, CSAT.", feeds: "Support experience, Satisfaction", sync: "Not yet connected", action: "Request access" },
  { name: "NPS survey tool", status: "Not started", statusClass: "neutral", desc: "Scores, dates, and verbatim comments.", feeds: "Satisfaction", sync: "Vendor not yet confirmed", action: "Set up" }
];
