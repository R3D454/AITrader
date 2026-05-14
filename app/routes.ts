import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/landing.tsx"),
  route("api/alpaca/account", "routes/api/alpaca/account.ts"),
  route("stocks", "routes/stocks.tsx"),
  route("analyze", "routes/analyze.tsx"),
] satisfies RouteConfig;