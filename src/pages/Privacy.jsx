import Layout from "../components/Layout";
import "./Developer.css"; // Re-using styles for content

export default function Privacy() {
  return (
    <Layout>
      <div className="page-container">
        <section className="section">
          <h1>Privacy Policy</h1>
          <div className="card">
            <p>
              This is your placeholder privacy policy. Add your data handling
              and user privacy information here.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
