export default function ServicesSection() {
  return (
    <section className="services-section fade-group" id="services">
      <div className="services-header fade-in">
        <h2>Our Services</h2>
        <p>
          Enterprise-grade blockchain intelligence and compliance solutions powered
          by AI agents and MCP servers.
        </p>
      </div>

      <div className="services-cards">
        {/* CARD 1 */}
        <div className="service-card card-1 fade-in">
          <div className="card-tag popular">Popular</div>
          <div className="card-icon">
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>

          <h3>Analyze Blockchain Transaction</h3>

          <p className="card-description">
            Deep forensic analysis of blockchain transactions with risk scoring and
            pattern detection.
          </p>

          <div className="card-features">
            <h4>Key Features</h4>
            <ul>
              <li>Real-time transaction monitoring</li>
              <li>Multi-chain support (Ethereum, Solana, Polygon)</li>
              <li>Gas fee analysis and optimization</li>
              <li>Smart contract interaction detection</li>
              <li>Historical transaction patterns</li>
              <li>Risk score calculation</li>
            </ul>
          </div>

          <button className="learn-btn">Learn More</button>
        </div>

        {/* CARD 2 */}
        <div className="service-card card-2 fade-in fade-delay-1">
          <div className="card-tag essential">Essential</div>
          <div className="card-icon">
            <i className="fa-solid fa-shield-halved"></i>
          </div>

          <h3>Screen a Wallet</h3>

          <p className="card-description">
            Comprehensive wallet screening with behavioral analysis and risk
            assessment.
          </p>

          <div className="card-features">
            <h4>Key Features</h4>
            <ul>
              <li>Balance and asset holdings overview</li>
              <li>Transaction history analysis</li>
              <li>Known entity identification</li>
              <li>DeFi protocol interactions</li>
              <li>Suspicious activity detection</li>
              <li>Counterparty risk assessment</li>
            </ul>
          </div>

          <button className="learn-btn">Learn More</button>
        </div>

        {/* CARD 3 */}
        <div className="service-card card-3 fade-in fade-delay-2">
          <div className="card-tag compliance">Compliance</div>
          <div className="card-icon">
            <i className="fa-solid fa-triangle-exclamation"></i>
          </div>

          <h3>OFAC Sanctions Screening</h3>

          <p className="card-description">
            Check addresses against the Office of Foreign Assets Control (OFAC)
            sanctioned entities list.
          </p>

          <div className="card-features">
            <h4>Key Features</h4>
            <ul>
              <li>Real-time OFAC list updates</li>
              <li>Comprehensive sanctions database</li>
              <li>Indirect exposure detection</li>
              <li>Compliance reporting</li>
              <li>Automated alert system</li>
              <li>Audit trail generation</li>
            </ul>
          </div>

          <button className="learn-btn">Learn More</button>
        </div>
      </div>

      {/* Custom Solution box */}
      <div className="custom-box fade-in fade-delay-3">
        <h3>Need a Custom Solution?</h3>
        <p>
          Our team can build tailored blockchain intelligence solutions for your specific
          compliance and security needs.
        </p>

        <div className="custom-actions">
          <button className="contact-btn">Contact Sales</button>
          <button className="demo-btn">Schedule Demo</button>
        </div>
      </div>
    </section>
  );
}
