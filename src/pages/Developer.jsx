import { useEffect } from "react";
import "./Developer.css";
import Layout from "../components/Layout";

export default function Developer() {
  useEffect(() => {
    const faders = document.querySelectorAll(".fade");

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.2 }
    );

    faders.forEach((el) => obs.observe(el));

    return () => {
      faders.forEach((el) => obs.unobserve(el));
    };
  }, []);

  return (
    <Layout>
      <div className="page-container">
        {/* ===================== HEADER ===================== */}
        <section className="section fade">
          <h1>API Documentation</h1>
          <p>
            Build powerful applications with the Argus API. Monitor blockchain
            transactions, screen wallets, and analyze on-chain data.
          </p>
        </section>

        {/* ===================== GETTING STARTED ===================== */}
        <section className="section fade">
          <h2>Getting Started</h2>

          <div className="card">
            <h3>Authentication</h3>
            <p>
              All API requests require authentication using an API key. Include
              your API key in the request header.
            </p>

            <div className="code-block">
              {`curl -H "Authorization: Bearer YOUR_API_KEY" \\
https://api.argus.ai/v1/analyze`}
            </div>
          </div>
        </section>

        {/* ===================== ENDPOINTS ===================== */}
        <section className="section fade">
          <h2>Endpoints</h2>

          {/* ANALYZE TRANSACTION */}
          <div className="card">
            <span className="method POST">POST</span>{" "}
            <code>/v1/transactions/analyze</code>
            <p>Analyze a blockchain transaction for risk and patterns</p>

            <h3>Request Body</h3>
            <div className="code-block">
              {`{
  "transaction_hash": "0x7f3d2a8b9c4e1f6d...",
  "network": "ethereum"
}`}
            </div>

            <h3>Response</h3>
            <div className="code-block">
              {`{
  "value": "2.5 ETH",
  "from": "0x74d4...89ef",
  "to": "0x9f3a...12bc",
  "risk_score": "Low",
  "status": "confirmed"
}`}
            </div>
          </div>

          {/* WALLET SCREENING */}
          <div className="card">
            <span className="method POST">POST</span>{" "}
            <code>/v1/wallets/screen</code>
            <p>Screen a wallet address for risk assessment</p>

            <h3>Request Body</h3>
            <div className="code-block">
              {`{
  "wallet_address": "0x9f3a2b8c4d1e57a...",
  "network": "ethereum"
}`}
            </div>

            <h3>Response</h3>
            <div className="code-block">
              {`{
  "balance": "45.3 ETH",
  "transaction_count": 847,
  "risk_assessment": "medium",
  "alerts": ["flagged_contracts"]
}`}
            </div>
          </div>

          {/* GET NETWORKS */}
          <div className="card">
            <span className="method GET">GET</span>{" "}
            <code>/v1/networks</code>
            <p>Get list of supported blockchain networks</p>

            <div className="code-block">
              {`{
  "networks": [
    "ethereum",
    "solana",
    "polygon"
  ]
}`}
            </div>
          </div>
        </section>

        {/* ===================== RATE LIMITS ===================== */}
        <section className="section fade">
          <h2>Rate Limits</h2>

          <div className="rate-row">
            <div className="rate-card">
              <h3>Free Tier</h3>
              <div className="rate-number">1,000</div>
              requests/month
            </div>

            <div className="rate-card">
              <h3>Pro Tier</h3>
              <div className="rate-number">100,000</div>
              requests/month
            </div>

            <div className="rate-card">
              <h3>Enterprise</h3>
              <div className="rate-number">Unlimited</div>
              custom rate limits
            </div>
          </div>
        </section>

        {/* ===================== SDKs ===================== */}
        <section className="section fade">
          <h2>SDKs & Libraries</h2>

          <div className="sdk-row">
            <div className="sdk-card">
              <h3>Python SDK</h3>
              <p>Official Python library for Argus API</p>
              <div className="code-block">pip install argus-sdk</div>
            </div>

            <div className="sdk-card">
              <h3>JavaScript SDK</h3>
              <p>Official Node.js library for Argus API</p>
              <div className="code-block">npm install @argus/sdk</div>
            </div>
          </div>
        </section>

        {/* ===================== SUPPORT ===================== */}
        <section className="section fade">
          <h2>Support</h2>

          <div className="support-card">
            <h3>Need Help?</h3>
            <p>
              Join our developer community, read the full documentation, or
              contact our support team.
            </p>

            <div className="support-links">
              <a href="#">Community Forum</a> •{" "}
              <a href="#">Full Documentation</a> • <a href="#">Support</a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
