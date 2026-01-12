import { useEffect, useState } from "react";
import { fetchCoinData } from "../api/coinGecko";
import CryptoCard from "../component/CryptoCard";

export default function Home() {
  const [cryptoList, setCryptoList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCryptoData = async () => {
      try {
        const data = await fetchCoinData();
        setCryptoList(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching crypto:", err);
        setError("Failed to load cryptocurrency data. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCryptoData();
  }, []);

  return (
    <div className="app">
      {isLoading ? (
        <div className="loading">
          <div className="spinner" />
          <p>Loading crypto data...</p>
        </div>
      ) : error ? (
        <div className="error-container">
          <p className="error-message">{error}</p>
        </div>
      ) : (
        <div className="crypto-container">
          {cryptoList.length === 0 ? (
            <p className="no-data">No cryptocurrency data available</p>
          ) : (
            cryptoList.map((crypto) => (
              <CryptoCard crypto={crypto} key={crypto.id} />
            ))
          )}
        </div>
      )}
    </div>
  );
}