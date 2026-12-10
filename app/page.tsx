import { redirect } from "next/navigation";
import { hasAccess } from "@/lib/auth";
export const dynamic = "force-dynamic";
export default async function Home() {
  if (!(await hasAccess())) redirect("/login");
  return <main>
    <header className="hero"><div className="wrap">
      <div className="eyebrow">PRIVATE CORPORATE EXPERIENCE</div>
      <h1>讓團隊一起動起來，<br/>讓合作自然發生。</h1>
      <p>為企業量身規劃的匹克球 Team Building 體驗。無論是否有運動經驗，都能輕鬆加入，在遊戲與合作中建立團隊默契。</p>
      <a className="btn" href="#contact">洽詢企業活動</a>
    </div></header>
    <div className="wrap stats">
      <div className="stat"><strong>4 面</strong><span>室內球場</span></div>
      <div className="stat"><strong>16–24 人</strong><span>建議活動人數</span></div>
      <div className="stat"><strong>2–3 小時</strong><span>活動時長</span></div>
      <div className="stat"><strong>新手友善</strong><span>可安排教學人員</span></div>
    </div>
    <section><div className="wrap">
      <div className="kicker">WHY PICKLEBALL</div><h2 className="heading">讓每個人都能參與的團隊活動</h2>
      <p className="intro">匹克球結合簡單易學的規則與高度互動性，適合不同運動程度的同事。透過教學、分組輪替與趣味挑戰，讓團隊在輕鬆的氣氛中交流合作。</p>
      <div className="split" style={{marginTop:28}}>
        <div className="panel"><h3>活動特色</h3><ul><li>初學者也能參與，降低活動門檻</li><li>四面球場可同步分組，提升參與度</li><li>可依部門人數與活動目的調整流程</li><li>適合 Team Building、員工福利及部門聚會</li></ul></div>
        <div className="panel"><h3>場地與人數</h3><ul><li>四面室內匹克球場</li><li>建議每場 16–24 人</li><li>可安排教學人員協助帶領</li><li>可洽詢平日白天企業專屬時段</li></ul></div>
      </div>
    </div></section>
    <section style={{background:"#f8faf8"}}><div className="wrap">
      <div className="kicker">EVENT PACKAGES</div><h2 className="heading">企業活動方案</h2><p className="intro">依照團隊活動時間與互動需求，選擇適合的體驗方式。</p>
      <div className="grid" style={{marginTop:26}}>
        <article className="card"><h3>匹克球初體驗</h3><div className="duration">Experience · 2 小時</div><div className="price">NT$10,800</div><div className="duration">每場 16–24 人</div><p>基礎規則與技巧教學、分組練習、趣味對打。適合第一次接觸匹克球的團隊。</p></article>
        <article className="card"><h3>團隊挑戰賽</h3><div className="duration">Team Challenge · 2.5 小時</div><div className="price">NT$14,800</div><div className="duration">每場 16–24 人</div><p>暖身教學、分組競賽、積分挑戰與簡單頒獎，增加團隊互動與合作。</p></article>
        <article className="card"><h3>企業私人包場</h3><div className="duration">Private Event · 3 小時</div><div className="price">NT$18,800</div><div className="duration">每場 16–24 人</div><p>企業專屬時段，結合教學、團隊活動及自由交流，可依需求調整流程。</p></article>
      </div>
    </div></section>
    <section><div className="wrap">
      <div className="kicker">OPTIONAL ADD-ONS</div><h2 className="heading">活動加購服務</h2><p className="intro">可依企業活動目的自由搭配，打造更完整的專屬體驗。</p>
      <div className="addons" style={{marginTop:24}}>
        <div className="addon"><h3>茶點／飲品</h3><p>活動休息時段補給，依人數與品項另行報價。</p></div>
        <div className="addon"><h3>活動攝影</h3><p>記錄團隊活動、互動花絮與團體合照，依拍攝需求報價。</p></div>
        <div className="addon"><h3>客製化獎品</h3><p>競賽獎項、紀念小物或企業專屬禮品，依內容報價。</p></div>
        <div className="addon"><h3>延長活動時間</h3><p>NT$3,200／小時起，另計所需人力。</p></div>
      </div>
    </div></section>
    <section style={{background:"#f8faf8"}}><div className="wrap">
      <div className="kicker">SAMPLE RUN OF SHOW</div><h2 className="heading">2 小時活動流程範例</h2>
      <div className="split"><div className="panel"><ol><li>報到暖身｜10 分鐘</li><li>匹克球入門教學｜20 分鐘</li><li>基本技巧練習｜25 分鐘</li><li>分組輪替對打｜40 分鐘</li><li>趣味挑戰賽｜20 分鐘</li><li>合照與結尾｜5 分鐘</li></ol></div>
      <div className="panel"><h3>依需求客製</h3><p>可依團隊人數、活動目標與預算調整教學及競賽安排。24 人活動建議配置主教練及助教／活動協助人員。</p></div></div>
    </div></section>
    <section className="contact" id="contact"><div className="wrap">
      <div className="kicker" style={{color:"#d7b979"}}>LET'S PLAN TOGETHER</div><h2 className="heading">規劃一場專屬企業的匹克球活動</h2>
      <p>歡迎洽詢平日白天企業專屬時段、客製活動內容及團體報價。<br/>請提供預計日期、人數與活動需求，以便安排適合的方案。</p>
      <p><strong>企業合作洽詢</strong><br/>聯絡人：請填入聯絡人姓名<br/>電話／LINE：請填入聯絡方式<br/>Email：請填入聯絡信箱</p>
    </div></section>
    <footer><div className="wrap">本頁為企業邀請瀏覽之活動介紹。方案價格為建議報價，實際內容與可預約時段以雙方確認為準。加購服務另行報價。</div></footer>
  </main>;
}
