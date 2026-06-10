const partners = [
  "小嶋工務店", "秀光ビルド", "ジューテックホーム",
  "アイ工務店", "タマホーム", "ヤマト住建",
  "一条工務店", "住友林業", "積水ハウス",
];

export default function Partners() {
  return (
    <section className="partners">
      <h2>提携ハウスメーカー・工務店</h2>
      <div className="partner-logos">
        {partners.map((name) => (
          <div className="partner-logo" key={name}>{name}</div>
        ))}
      </div>
    </section>
  );
}
