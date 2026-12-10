 "use client";
import { useState } from "react";
export default function Login() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError("");
    const r = await fetch("/api/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password }) });
    if (r.ok) location.href = "/";
    else setError("密碼不正確，請確認後再試。");
  }
  return <main className="login"><form className="loginbox" onSubmit={submit}>
    <div className="eyebrow" style={{color:"#2e6b59"}}>PRIVATE ACCESS</div>
    <h1>企業專屬活動提案</h1>
    <p>此為測試網站，請輸入測試密碼以瀏覽活動介紹。</p>
    <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="請輸入測試密碼" autoComplete="current-password" required />
    <button style={{width:"100%"}}>進入網站</button>
    {error && <p className="error">{error}</p>}
  </form></main>;
}
