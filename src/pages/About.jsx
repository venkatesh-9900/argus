export default function About() {
  return (
    <div>
      <style>{`
      body{background:#0b0c10;color:#d1d5db;font-family:Inter;margin:0;}
      .dev-header{position:fixed;top:0;width:100%;padding:18px 0;display:flex;justify-content:center;}
      .dev-logo{height:100px;margin-bottom:6px;}
      .page-content{text-align:center;padding-top:140px;}
      `}</style>

      <header className="dev-header">
        <div className="dev-header-center" onClick={() => (window.location.href = "/")}>
          <img src="/img/logo.png" className="dev-logo" />
        </div>
      </header>

      <div className="page-content">
        
        <p>This is your placeholder about page…</p>
      </div>
    </div>
  );
}
