"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

const STORAGE_KEY = "madori-form";

const defaultForm = {
  buildingType: "",
  roomType: "",
  prefecture: "",
  adults: "2",
  children: "0",
  budget: "3000",
  kodawari: [] as string[],
};

const defaultErrors = {
  buildingType: "",
  roomType: "",
  prefecture: "",
};

const ROOM_OPTIONS = ["1LDK", "2LDK", "3LDK", "4LDK", "5LDK以上"];
const PREF_OPTIONS = [
  "北海道", "青森", "岩手", "宮城", "秋田", "山形", "福島",
  "茨城", "栃木", "群馬", "埼玉", "千葉", "東京", "神奈川",
  "新潟", "富山", "石川", "福井", "山梨", "長野", "岐阜",
  "静岡", "愛知", "三重", "滋賀", "京都", "大阪", "兵庫",
  "奈良", "和歌山", "鳥取", "島根", "岡山", "広島", "山口",
  "徳島", "香川", "愛媛", "高知", "福岡", "佐賀", "長崎",
  "熊本", "大分", "宮崎", "鹿児島", "沖縄",
];
const KODAWARI = ["吹き抜け", "ウォークインクローゼット", "書斎", "広いLDK", "和室", "パントリー", "土間収納", "ビルトインガレージ"];

function MadoriForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const step = parseInt(searchParams.get("step") || "1");

  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState(defaultErrors);

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      try { setForm(JSON.parse(saved)); } catch {}
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  }, [form]);

  // stepが変わったらエラーをリセット
  useEffect(() => {
    setErrors(defaultErrors);
  }, [step]);

  const set = (key: string, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    // 入力したらそのフィールドのエラーを消す
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const toggleKodawari = (item: string) => {
    setForm((f) => ({
      ...f,
      kodawari: f.kodawari.includes(item)
        ? f.kodawari.filter((k) => k !== item)
        : [...f.kodawari, item],
    }));
  };

  const goTo = (n: number) => router.push(`/madori?step=${n}`);

  // STEP1のバリデーション
  const handleNext1 = () => {
    const newErrors = {
      buildingType: form.buildingType ? "" : "建物の種類を選択してください",
      roomType: form.roomType ? "" : "希望の間取りを選択してください",
      prefecture: form.prefecture ? "" : "都道府県を選択してください",
    };
    setErrors(newErrors);

    const hasError = Object.values(newErrors).some((e) => e !== "");
    if (!hasError) goTo(2);
  };

  return (
    <>
      <header className="madori-header">
        <div className="header-inner">
          <Link href="/" className="logo">まどり<span>LABO</span></Link>
          <p className="madori-header-step">STEP {step} / 3</p>
        </div>
      </header>

      <main className="madori-main">
        <div className="madori-card">

          {step === 1 && (
            <>
              <h1 className="madori-title">希望の間取りを教えてください</h1>
              <p className="madori-subtitle">AIが最適なプランを提案します</p>

              <div className="madori-field">
                <label className="madori-label">建物の種類 <span className="madori-required">必須</span></label>
                <div className="madori-btn-group">
                  {["一戸建て", "マンション・アパート"].map((v) => (
                    <button
                      key={v}
                      className={`madori-choice${form.buildingType === v ? " active" : ""}`}
                      onClick={() => set("buildingType", v)}
                    >{v}</button>
                  ))}
                </div>
                {errors.buildingType && <p className="madori-error">{errors.buildingType}</p>}
              </div>

              <div className="madori-field">
                <label className="madori-label">希望の間取り <span className="madori-required">必須</span></label>
                <div className="madori-btn-group">
                  {ROOM_OPTIONS.map((v) => (
                    <button
                      key={v}
                      className={`madori-choice${form.roomType === v ? " active" : ""}`}
                      onClick={() => set("roomType", v)}
                    >{v}</button>
                  ))}
                </div>
                {errors.roomType && <p className="madori-error">{errors.roomType}</p>}
              </div>

              <div className="madori-field">
                <label className="madori-label">建築予定地の都道府県 <span className="madori-required">必須</span></label>
                <select
                  className={`madori-select${errors.prefecture ? " error" : ""}`}
                  value={form.prefecture}
                  onChange={(e) => set("prefecture", e.target.value)}
                >
                  <option value="">選択してください</option>
                  {PREF_OPTIONS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
                {errors.prefecture && <p className="madori-error">{errors.prefecture}</p>}
              </div>

              <button className="madori-next" onClick={handleNext1}>
                次へ →
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="madori-title">家族構成と予算を教えてください</h1>
              <p className="madori-subtitle">より正確な費用シミュレーションのために</p>

              <div className="madori-field">
                <label className="madori-label">大人の人数</label>
                <div className="madori-btn-group">
                  {["1", "2", "3", "4以上"].map((v) => (
                    <button
                      key={v}
                      className={`madori-choice${form.adults === v ? " active" : ""}`}
                      onClick={() => set("adults", v)}
                    >{v}人</button>
                  ))}
                </div>
              </div>

              <div className="madori-field">
                <label className="madori-label">子どもの人数</label>
                <div className="madori-btn-group">
                  {["0", "1", "2", "3以上"].map((v) => (
                    <button
                      key={v}
                      className={`madori-choice${form.children === v ? " active" : ""}`}
                      onClick={() => set("children", v)}
                    >{v === "0" ? "なし" : `${v}人`}</button>
                  ))}
                </div>
              </div>

              <div className="madori-field">
                <label className="madori-label">
                  総予算：<strong>{parseInt(form.budget).toLocaleString()}万円</strong>
                </label>
                <input
                  type="range"
                  min="1000"
                  max="10000"
                  step="100"
                  value={form.budget}
                  onChange={(e) => set("budget", e.target.value)}
                  className="madori-range"
                />
                <div className="madori-range-labels">
                  <span>1,000万円</span>
                  <span>1億円</span>
                </div>
              </div>

              <div className="madori-field">
                <label className="madori-label">こだわり条件（複数選択可）</label>
                <div className="madori-tag-group">
                  {KODAWARI.map((v) => (
                    <button
                      key={v}
                      className={`madori-tag${form.kodawari.includes(v) ? " active" : ""}`}
                      onClick={() => toggleKodawari(v)}
                    >{v}</button>
                  ))}
                </div>
              </div>

              <div className="madori-nav">
                <button className="madori-back" onClick={() => router.back()}>← 戻る</button>
                <button className="madori-next" onClick={() => goTo(3)}>
                  AIで生成する →
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <div className="madori-result">
              <div className="madori-result-icon">✓</div>
              <h1 className="madori-title">AIが間取りを生成しました！</h1>
              <p className="madori-subtitle">あなたの条件に合ったプランをご提案します</p>

              <div className="madori-summary">
                <div className="madori-summary-row">
                  <span>建物の種類</span><strong>{form.buildingType}</strong>
                </div>
                <div className="madori-summary-row">
                  <span>希望間取り</span><strong>{form.roomType}</strong>
                </div>
                <div className="madori-summary-row">
                  <span>建築予定地</span><strong>{form.prefecture}</strong>
                </div>
                <div className="madori-summary-row">
                  <span>家族構成</span>
                  <strong>大人{form.adults}人・子ども{form.children === "0" ? "なし" : `${form.children}人`}</strong>
                </div>
                <div className="madori-summary-row">
                  <span>総予算</span><strong>{parseInt(form.budget).toLocaleString()}万円</strong>
                </div>
                {form.kodawari.length > 0 && (
                  <div className="madori-summary-row">
                    <span>こだわり</span><strong>{form.kodawari.join("・")}</strong>
                  </div>
                )}
              </div>

              <div className="madori-cost-box">
                <p className="madori-cost-label">概算建築費用</p>
                <p className="madori-cost-value">
                  {Math.round(parseInt(form.budget) * 0.75).toLocaleString()}万円
                  〜
                  {parseInt(form.budget).toLocaleString()}万円
                </p>
                <p className="madori-cost-note">※条件・地域・仕様により変動します</p>
              </div>

              <button className="madori-next" style={{ width: "100%", marginTop: "8px" }}>
                ハウスメーカーに一括見積もりを依頼する →
              </button>
              <Link href="/" className="madori-restart">← トップページに戻る</Link>
            </div>
          )}

        </div>
      </main>
    </>
  );
}

export default function MadoriPage() {
  return (
    <Suspense>
      <MadoriForm />
    </Suspense>
  );
}
