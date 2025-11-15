import Layout from "../components/Layout";
import "./Developer.css"; // Re-using styles for content

export default function Support() {
  return (
    <Layout>
      <div className="page-container">
        <section className="section">
          <h1>Support</h1>
          <div className="card">
            <h2>Contact Us</h2>
            <p>
              If you need help or have a question, please reach out to our team.
            </p>
            <p>
              You can email us at{" "}
              <a href="mailto:support@argus.ai">support@argus.ai</a>.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
