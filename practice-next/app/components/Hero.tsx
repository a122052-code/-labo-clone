import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-badge">AI間取り作成サービス</div>
      <h1>
        <em>AI間取り作成＆ハウスメーカー見積依頼</em>
      </h1>
      <p>
        3分でAIがあなたの理想の間取りを作成。<br />
        複数のハウスメーカーに一括見積もり依頼ができます。
      </p>
      <Link href="/madori" className="hero-btn">間取りAI作成＆費用を確認する →</Link>
      <p className="hero-sub">完全無料・営業電話なし・個人情報は保護されます</p>
    </section>
  );
}
