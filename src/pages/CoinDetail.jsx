import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { formatPrice, formatMarketCap } from "../utils/formatter";

export default function CoinDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [coin, setCoin] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCoinDetail = async () => {
      try {
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false`
        );
        if (!response.ok) throw new Error("Failed to fetch coin details");
        const data = await response.json();
        setCoin(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching coin detail:", err);
        setError("Failed to load coin details");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCoinDetail();
  }, [id]);

  if (isLoading) {
    return (
      <div className="detail-loading">
        <div className="spinner" />
        <p>Loading details...</p>
      </div>
    );
  }

  if (error || !coin) {
    return (
      <div className="detail-error">
        <p>{error || "Coin not found"}</p>
        <button onClick={() => navigate("/")} className="back-btn">
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <button onClick={() => navigate("/")} className="back-btn">
        ← Back
      </button>

      <div className="detail-header">
        <img src={coin.image.large} alt={coin.name} />
        <div className="detail-info">
          <h1>{coin.name}</h1>
          <p className="symbol">{coin.symbol.toUpperCase()}</p>
          <p className="description">{coin.description?.en?.slice(0, 200)}...</p>
        </div>
      </div>

      <div className="detail-stats">
        <div className="stat-box">
          <h3>Current Price</h3>
          <p className="stat-value">
            {formatPrice(coin.market_data?.current_price?.usd || 0)}
          </p>
        </div>
        <div className="stat-box">
          <h3>Market Cap</h3>
          <p className="stat-value">
            {coin.market_data?.market_cap?.usd
              ? formatMarketCap(coin.market_data.market_cap.usd)
              : "N/A"}
          </p>
        </div>
        <div className="stat-box">
          <h3>24h Volume</h3>
          <p className="stat-value">
            {coin.market_data?.total_volume?.usd
              ? formatMarketCap(coin.market_data.total_volume.usd)
              : "N/A"}
          </p>
        </div>
        <div className="stat-box">
          <h3>24h Change</h3>
          <p
            className={`stat-value ${
              coin.market_data?.price_change_percentage_24h >= 0
                ? "positive"
                : "negative"
            }`}
          >
            {coin.market_data?.price_change_percentage_24h?.toFixed(2)}%
          </p>
        </div>
      </div>
    </div>
  );
}