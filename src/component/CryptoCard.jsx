import { Link } from "react-router-dom";
import { formatPrice, formatMarketCap } from "../utils/formatter";

export default function CryptoCard({ crypto }) {
  return (
    <Link to={`/coin/${crypto.id}`} className="crypto-card-link">
      <div className="crypto-card">
        <div className="crypto-header">
          <div className="crypto-info">
            <img src={crypto.image} alt={crypto.name} loading="lazy" />
            <div className="info-text">
              <h3>{crypto.name}</h3>
              <p className="symbol">{crypto.symbol.toUpperCase()}</p>
            </div>
            <span className="rank">#{crypto.market_cap_rank || "N/A"}</span>
          </div>
        </div>

        <div className="crypto-price">
          <p className="price">{formatPrice(crypto.current_price)}</p>
          <p
            className={`change ${
              crypto.price_change_percentage_24h >= 0 ? "positive" : "negative"
            }`}
          >
            {crypto.price_change_percentage_24h >= 0 ? "▲" : "▼"}{" "}
            {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}%
          </p>
        </div>

        <div className="crypto-stats">
          <div className="stat">
            <span className="stat-label">Market Cap</span>
            <span className="stat-value">
              {crypto.market_cap ? formatMarketCap(crypto.market_cap) : "N/A"}
            </span>
          </div>
          <div className="stat">
            <span className="stat-label">24h Volume</span>
            <span className="stat-value">
              {crypto.total_volume ? formatMarketCap(crypto.total_volume) : "N/A"}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}