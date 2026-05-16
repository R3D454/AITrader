export interface IndicatorData {
  symbol: string;
  indicators: {
    sma: number;
    ema: number;
    rsi: number;
    macd: number;
  };
}

export interface AlpacaAccount {
  cash: number;
  buying_power: number;
  portfolio_value: number;
}

export interface MostActiveStock {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  volume: number;
}
