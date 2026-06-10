export default function Header() {
  return (
    <header>
      <div className="header-inner">
        <a href="#" className="logo">まどり<span>LABO</span></a>
        <nav>
          <a href="#">間取りを作成する</a>
          <a href="#">サービス紹介</a>
          <a href="#">よくあるご質問</a>
          <a href="#">コラム</a>
          <a href="#" className="nav-cta">無料で間取りを作る</a>
        </nav>
        <div className="social-icons">
          <a href="#" title="Instagram">IG</a>
          <a href="#" title="X(Twitter)">X</a>
        </div>
      </div>
    </header>
  );
}
