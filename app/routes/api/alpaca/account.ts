import type { AlpacaAccount } from "../../../types";

// Mock Alpaca account data – replace with actual API call
async function fetchAlpacaAccount(): Promise<AlpacaAccount> {
  return {
    cash: 12345.67,
    buying_power: 8000.0,
    portfolio_value: 25000.0,
  };
}

export async function loader() {
  try {
    const account = await fetchAlpacaAccount();
    return Response.json(account);
  } catch {
    return Response.json(
      { error: "Failed to fetch account info" },
      { status: 500 }
    );
  }
}