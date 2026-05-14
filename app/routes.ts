import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/landing.tsx"),
  route("api/alpaca/account", "routes/api/alpaca/account.ts"),
  route("api/alpaca/quote/:ticker", "routes/api/alpaca/quote.ts"),
  route("api/alpaca/orders", "routes/api/alpaca/orders.ts"),
  route("api/alpaca/positions", "routes/api/alpaca/positions.ts"),
  route("api/test-alpaca", "routes/api/test-alpaca.ts"),
  route("api/indicators", "routes/api/indicators.ts"),
  route("api/analyze", "routes/api/analyze.ts"),
  route("api/stocks", "routes/api/stocks/index.ts"),
  route("stocks", "routes/stocks.tsx"),
  route("analyze", "routes/analyze.tsx"),
  route("analyze/:ticker", "routes/analyze.ticker.tsx"),
] satisfies RouteConfig;