const cards = [
  {
    icon: "🤖",
    title: "AIが瞬時に間取り作成",
    text: "家族構成・ライフスタイル・予算を入力するだけで、AIが最適な間取りプランを自動生成します。",
  },
  {
    icon: "📊",
    title: "複数社を一括比較",
    text: "提携している複数のハウスメーカーに同時に見積もり依頼。手間なく比較できます。",
  },
  {
    icon: "🔒",
    title: "個人情報を守ります",
    text: "不必要な営業電話は一切ありません。情報は厳重に管理し、ご要望のない接触はしません。",
  },
];

export default function Value() {
  return (
    <section className="value">
      <div className="value-label">選ばれる理由</div>
      <h2>3分でAIがハウスメーカーを比較</h2>
      <p>
        面倒な手続きなし。AIが希望条件をもとに最適な間取りを作成し、<br />
        複数のハウスメーカーに自動で見積もり依頼します。
      </p>
      <div className="value-cards">
        {cards.map((card) => (
          <div className="value-card" key={card.title}>
            <div className="icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
