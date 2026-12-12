/** NERPA lives at /nerpa/ as its own app, so these are plain links (full page load). */
export function NerpaFeature() {
  return (
    <section className="nerpa-feature" id="nerpa">
      <div className="container nerpa-feature-inner">
        <div>
          <p className="section-label">Invented by UNERA</p>
          <h2>NERPA: National Economic Reform Programme of Afghanistan</h2>
          <p>
            NERPA was invented by UNERA. It sets out an economic transformation programme for Afghanistan across
            strategic sectors, all 34 provinces, minerals and long-term investment.
          </p>
          <a href="/nerpa/" className="btn btn-primary">Explore NERPA →</a>
        </div>
        <ul>
          <li><a href="/nerpa/vision">National vision <span>→</span></a></li>
          <li><a href="/nerpa/provinces">34 provinces <span>→</span></a></li>
          <li><a href="/nerpa/minerals-portal">Minerals portal <span>→</span></a></li>
          <li><a href="/nerpa/nerpa-capital">Nerpa Capital <span>→</span></a></li>
        </ul>
      </div>
    </section>
  );
}
