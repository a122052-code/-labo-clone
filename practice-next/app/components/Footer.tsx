export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#" className="logo">まどり<span>LABO</span></a>
            <p>
              〒100-0001 東京都千代田区〇〇1-2-3<br />
              Tel: 03-0000-0000<br />
              Email: info@madori-labo.com
            </p>
          </div>
          <div className="footer-links">
            <h4>サービス</h4>
            <ul>
              <li><a href="#">間取りを作成する</a></li>
              <li><a href="#">サービス紹介</a></li>
              <li><a href="#">掲載希望の方</a></li>
              <li><a href="#">AI導入に関心のある方</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>サポート</h4>
            <ul>
              <li><a href="#">よくあるご質問</a></li>
              <li><a href="#">コラム</a></li>
              <li><a href="#">プライバシーポリシー</a></li>
              <li><a href="#">利用規約</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 まどりLABO All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">プライバシーポリシー</a>
            <a href="#">利用規約</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
