import Image from "next/image";

const cards = [
  {
    icon: "/ai.png",
    title: "AIが瞬時に間取り作成",
    text: <p>家族構成・ライフスタイル・予算の3項目入力するだけで、AIが最適な間取りプランを自動生成します。</p>,
  },
  {
    icon: "/compare.png",
    title: "複数社を一括比較",
    text: <p>提携している複数のハウスメーカーに<br/>同時に見積もり依頼。手間なく比較できます。</p>,
  },
  {
    icon: "/lock.png",
    title: "個人情報を守ります",
    text: <p>不必要な営業電話は一切ありません。情報は厳重に管理し、ご要望のない接触はしません。</p>,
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
            <div className="icon">
              <Image src={card.icon} alt={card.title} width={120} height={120} />
            </div>
            <h3>{card.title}</h3>
            {card.text}
          </div>
        ))}
      </div>
    </section>
  );
}
