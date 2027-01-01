export const acquisition = {
  slug: "app-user-acquisition-nigeria",
  name: "App user acquisition",
  title: "App user acquisition in Nigeria",
  description:
    "Plan an app install campaign with Berth in Lagos. See Bybit and Binance results, calculate a target cost per install and measure signups and first orders.",
  artwork: "bybit",
  intro:
    "Berth plans and runs app install campaigns from Lagos. For Bybit, we recorded 12,500 installs in Nigeria in 32 days. For your app, we start by choosing the action that makes a download valuable.",
  goal: "Grow an app",
  cta: "Plan an app campaign",
  evidence: "Fintech app campaigns",
  cases: ["bybit", "binance"],
  caption:
    "Both campaigns measured installs. To compare the cost of acquiring a paying customer, you would also need spend and first transactions from the same group of users.",
  questions: [
    [
      "How much does an app install campaign cost?",
      "Start with the amount you can spend on media and the installs you need. Divide one by the other to set a target cost per install (CPI). For a full project budget, allow for creative production, campaign management and measurement. Share your market, operating systems and timeline so we can price the work.",
    ],
    [
      "Can we measure signups after the install?",
      "Yes. Choose the first useful action in the app, then follow a test user from the ad through installation and signup. For a retail app, we’d check the first paid order against the order system. For a fintech app, we’d separate registration from the first completed transaction.",
    ],
    [
      "Which campaign should get more of the budget?",
      "Compare groups of users over the same time after install. Divide each campaign’s spend by the number who completed the chosen action. A campaign with higher install costs can still bring in paying customers at a lower cost.",
    ],
    [
      "What if the app is still in development?",
      "Start with the store listing, signup flow and a way to record successful actions. If a test signup fails or appears twice in reporting, fix that before paying for traffic.",
    ],
  ],
} as const;

export const media = {
  slug: "media-buying-nigeria",
  name: "Media buying",
  title: "Media buying in Nigeria",
  description:
    "Plan paid media with Berth in Lagos. Compare Nigerian campaigns measured in clicks and calls, see a programmatic app campaign and brief the team.",
  artwork: "honey",
  intro:
    "Berth plans and buys media from Lagos. We build the ads, choose placements and track what people do next. For Honey & Banana Connect, that meant 3,000 phone calls across Nigeria in 28 days.",
  goal: "Run a campaign",
  cta: "Plan a media campaign",
  evidence: "Campaigns in Nigeria",
  cases: ["honey-and-banana", "salonpas"],
  caption:
    "The two teams needed different outcomes. Honey & Banana Connect needed people to call. Salonpas wanted people to click through to learn more. Neither figure tells you how many people bought a product.",
  questions: [
    [
      "When should I use programmatic advertising?",
      "Programmatic buying uses software to buy advertising space across sites and apps. It helps when you want to compare placements against one measurable action. Before buying, agree where ads may appear, which placements to exclude and how to check the resulting traffic.",
    ],
    [
      "How do you plan a media budget?",
      "Tell us where customers can buy, how much you can spend and what a customer is worth. We agree on a test budget and a cost per result before choosing a mix of channels. Ask for media spend, production and management costs as separate lines when comparing proposals.",
    ],
    [
      "How do we know whether ads led to sales?",
      "For an online shop, follow a test purchase through checkout. Compare unique paid orders with the store’s records and remove cancellations and refunds before using the result to adjust spend. For a call campaign, ask the team answering the phone to separate enquiries from completed sales.",
    ],
    [
      "What should a campaign report show?",
      "Start with spend, the action agreed in the brief and cost per result for each placement. Include the dates and how long after a click or view a sale can be attributed to an ad. Flag any gaps between platform totals and the records your team uses to run the business.",
    ],
  ],
} as const;

export const services = [acquisition, media];
export type Service = (typeof services)[number];
export const servicePath = (service: Service) => "/services/" + service.slug;
