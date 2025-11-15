export default function HowArgusWorks() {
  return (
    <section className="argus-works-sec">
      <div className="argus-works-wrapper">
        <h2 className="argus-title fade-in">How Argus Works</h2>

        <p className="argus-subtitle fade-in fade-delay-1">
          Argus is an Agentic AI-based framework that connects with available
          sources, MCP servers, cloud LLM models and performs its own reasoning
          for transaction and wallet analysis.
        </p>

        <h3 className="argus-overview-title fade-in fade-delay-2">
          Architecture Overview
        </h3>

        <div className="argus-video-container fade-in fade-delay-3">
          <video autoPlay muted loop playsInline className="argus-video">
            <source src="/video/video1.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
