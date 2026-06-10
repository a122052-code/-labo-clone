"use client";

import React, { useState } from "react";

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "なぜ無料で使えるのですか？",
    a: <>まどりLABOは提携するハウスメーカー・工務店からの紹介料によって運営されています。<br />そのため、ユーザーの皆様は完全無料でサービスをご利用いただけます。</>,
  },
  {
    q: "登録後に営業電話がかかってきませんか？",
    a: <>ご安心ください。まどりLABOからの営業電話は一切ありません。<br />ハウスメーカーからの連絡も、ユーザー様が許可した場合のみとなっています。</>
  },
  {
    q: "個人情報はどのように管理されますか？",
    a: <>入力いただいた個人情報は、SSL暗号化通信で保護されています。<br />プライバシーポリシーに従い厳重に管理し、第三者への無断提供は一切行いません。</>
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="faq">
      <h2>よくあるご質問</h2>
      <div className="faq-list">
        {faqs.map((item, i) => (
          <div className="faq-item" key={i}>
            <div className="faq-q" onClick={() => toggle(i)}>
              <div className="faq-q-badge">Q</div>
              <p>{item.q}</p>
              <span className="faq-toggle">{openIndex === i ? "▲" : "▼"}</span>
            </div>
            {openIndex === i && (
              <div className="faq-a">{item.a}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
