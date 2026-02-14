"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

function WinPopup({ title, children, onClose, style }: {
  title: string; children: React.ReactNode; onClose: () => void; style?: React.CSSProperties;
}) {
  return (
    <div className="win-dialog pop-in" style={{ position: "fixed", minWidth: 300, maxWidth: 380, zIndex: 9999, ...style }}>
      <div className="win-titlebar">
        <span>⚠️ {title}</span>
        <button className="win-close-btn" onClick={onClose}>✕</button>
      </div>
      <div style={{ padding: "14px 14px 10px" }}>
        {children}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 12 }}>
          <button className="retro-btn" style={{ minWidth: 72 }} onClick={onClose}>OK</button>
          <button className="retro-btn" style={{ minWidth: 72 }} onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

function ContactBubble() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  return (
    <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 8000 }}>
      {open && (
        <div className="win-dialog slide-right" style={{ position: "absolute", bottom: 72, right: 0, width: 290 }}>
          <div className="win-titlebar">
            <span>💼 ADVERTISE WITH US!!!</span>
            <button className="win-close-btn" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div style={{ padding: 12, fontSize: 12 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: 12 }}>
                <div style={{ fontSize: 36 }}>✅</div>
                <div style={{ fontWeight: "bold", color: "#006600", marginTop: 6 }}>Message received!!!</div>
                <div style={{ fontSize: 11, marginTop: 4, color: "#666" }}>We&apos;ll reply within 5–7 business decades.</div>
                <button className="retro-btn retro-btn-blue" style={{ marginTop: 10, width: "100%" }} onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <>
                <p style={{ fontWeight: "bold", color: "#cc0000", marginBottom: 8 }}>💰 REACH 50 MILLION GRANDMAS!!!</p>
                <p style={{ marginBottom: 8, fontSize: 11 }}>Advertise on GRANNY GUARD™ and reach our premium elderly demographic. <strong>Bitcoin only.</strong></p>
                <input className="retro-input" placeholder="Your name" style={{ marginBottom: 5 }} />
                <input className="retro-input" placeholder="Email address" style={{ marginBottom: 5 }} />
                <input className="retro-input" placeholder="₿ Bitcoin wallet (required)" style={{ marginBottom: 5 }} />
                <textarea className="retro-input" placeholder="What to advertise?" rows={3} style={{ marginBottom: 6 }} />
                <p style={{ fontSize: 10, color: "#888", marginBottom: 8 }}>Min. spend: 0.5 BTC/day. No refunds. Ever.</p>
                <button className="retro-btn retro-btn-blue" style={{ width: "100%", padding: 6 }} onClick={() => setSent(true)}>
                  📧 SEND (NO SPAM PROMISE)
                </button>
              </>
            )}
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="float" style={{
        background: "linear-gradient(135deg, #ff6600, #ffcc00)",
        border: "3px solid #ff0000", borderRadius: "50%",
        width: 66, height: 66, fontSize: 30, cursor: "pointer",
        boxShadow: "0 4px 20px rgba(255,100,0,0.8)",
      }}>💼</button>
    </div>
  );
}

export default function Home() {
  const [visitCount] = useState(() => 1337000 + Math.floor(Math.random() * 9999));
  const [returningUser, setReturningUser] = useState<{ name: string; photo: string | null } | null>(null);
  const [popups, setPopups] = useState([
    { id: 1, show: false, title: "CONGRATULATIONS!!!",
      body: "You are the 1,000,000th visitor!!! You WIN a FREE iPad Pro and $500 Amazon gift card!!!",
      style: { top: 110, left: 60 } },
    { id: 2, show: false, title: "⚠️ VIRUS DETECTED",
      body: "3 DANGEROUS VIRUSES found on your computer!!! Your grandma's Medicare info is at RISK. Install GRANNY GUARD™ NOW!!!",
      style: { top: 200, right: 60 } },
    { id: 3, show: false, title: "🎁 YOU WERE SELECTED",
      body: "SPECIALLY SELECTED for FREE PREMIUM plan!!!\n\n(Credit card required for age verification only. $99.99/month charged immediately.)",
      style: { top: 360, left: "28%" } },
    { id: 4, show: false, title: "🔒 SECURITY ALERT",
      body: "Hackers are targeting grandmas in your area RIGHT NOW!!! Your grandmother has 4:59 minutes before her Facebook password is compromised!!!",
      style: { bottom: 120, left: 80 } },
  ]);

  useEffect(() => {
    // Check for returning user
    try {
      const p = localStorage.getItem("gg_profile");
      if (p) {
        const profile = JSON.parse(p);
        setReturningUser({ name: profile.name, photo: profile.photo || null });
      }
    } catch {}

    // Stagger popups
    [600, 1500, 2800, 4200].forEach((delay, i) => {
      setTimeout(() => setPopups(prev => prev.map(x => x.id === i + 1 ? { ...x, show: true } : x)), delay);
    });
  }, []);

  const closePopup = (id: number) => setPopups(p => p.map(x => x.id === id ? { ...x, show: false } : x));

  return (
    <div style={{ color: "#fff", minHeight: "100vh" }}>
      {popups.map(p => p.show && (
        <WinPopup key={p.id} title={p.title} onClose={() => closePopup(p.id)} style={p.style as React.CSSProperties}>
          <p style={{ fontSize: 12, lineHeight: 1.7, whiteSpace: "pre-line" }}>{p.body}</p>
        </WinPopup>
      ))}

      <ContactBubble />

      <div className="construction" style={{ height: 18 }} />

      {/* HEADER */}
      <header style={{
        background: "linear-gradient(180deg, #000066, #0000cc 40%, #8800cc)",
        border: "4px solid #ffff00", borderLeft: "none", borderRight: "none",
        padding: "14px 20px", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        {["7%","17%","29%","51%","67%","79%","91%"].map((l, i) => (
          <span key={i} className="blink" style={{ position: "absolute", top: `${8+(i*17)%70}%`, left: l, fontSize: 14, animationDelay: `${i*0.15}s` }}>⭐</span>
        ))}
        <h1 className="pulse-glow" style={{ fontSize: 50, fontWeight: "bold", letterSpacing: 3, margin: 0, textShadow: "4px 4px 0 #ff0000, -2px -2px 0 #8800ff" }}>
          🛡️ GRANNY GUARD™ 🛡️
        </h1>
        <div className="rainbow" style={{ fontSize: 20, fontWeight: "bold", marginTop: 4 }}>
          #1 AI-Powered Grandma Protection System on the ENTIRE INTERNET!!!
        </div>
        <div className="blink" style={{ color: "#ffff00", fontSize: 12, marginTop: 4 }}>
          ★ AS SEEN ON TV ★ ENDORSED BY DOCTORS* ★ 100% FREE ★ DEFINITELY NOT A SCAM ★
        </div>
        <div style={{ background: "#000", border: "2px solid #ff0000", marginTop: 10, padding: "3px 0", overflow: "hidden" }}>
          <span className="marquee" style={{ color: "#00ff00", fontSize: 12 }}>
            🚨 URGENT: 1,247 grandmas UNPROTECTED in your zip code!!! &nbsp;|&nbsp; 💀 Don&apos;t let YOUR grandma be next!!! &nbsp;|&nbsp; ✅ Sign up FREE in 60 seconds!!! &nbsp;|&nbsp; 🔐 Military-grade 256-bit encryption* &nbsp;|&nbsp; ₿ Bitcoin accepted — NO questions asked &nbsp;|&nbsp; 🏥 AI CALLS 911 automatically if grandma has heart attack!!!
          </span>
        </div>
      </header>

      <div style={{ background: "#ffffcc", color: "#000", fontSize: 12, padding: "3px 12px", display: "flex", justifyContent: "space-between" }}>
        <span>🖥️ Best viewed in <strong>Internet Explorer 6.0</strong> at <strong>800×600</strong></span>
        <span>👁️ Visitors: <strong>{visitCount.toLocaleString()}</strong> &nbsp;|&nbsp; <span style={{ color: "#cc0000" }} className="blink">🔴 LIVE SUPPORT ONLINE</span></span>
      </div>

      <main style={{ padding: "16px 20px", maxWidth: 1100, margin: "0 auto" }}>

        {/* RETURNING USER BANNER */}
        {returningUser && (
          <div className="pop-in" style={{ background: "linear-gradient(135deg, #002200, #004400)", border: "3px solid #00ff00", padding: 16, marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {returningUser.photo ? (
                <img src={returningUser.photo} style={{ width: 52, height: 52, objectFit: "cover", border: "3px solid #00ff00" }} alt="Profile" />
              ) : (
                <div style={{ width: 52, height: 52, background: "#003300", border: "3px solid #00ff00", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30 }}>👵</div>
              )}
              <div>
                <div style={{ fontSize: 16, fontWeight: "bold", color: "#ffff00" }}>Welcome back, {returningUser.name.split(" ")[0]}!!!</div>
                <div style={{ fontSize: 12, color: "#88ff88" }}>Your grandma is still waiting to be protected. Pick up where you left off!</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <Link href="/dashboard">
                <button className="retro-btn retro-btn-green" style={{ padding: "8px 20px", fontWeight: "bold" }}>
                  🛡️ Go to Dashboard
                </button>
              </Link>
              <button className="retro-btn" style={{ fontSize: 11 }} onClick={() => {
                try { localStorage.clear(); } catch {}
                setReturningUser(null);
              }}>
                Sign Out
              </button>
            </div>
          </div>
        )}

        {/* HERO GRID */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div style={{ background: "linear-gradient(135deg, #000055, #220055)", border: "4px solid #ffff00", padding: 20, position: "relative" }}>
            <div className="rainbow-bg blink" style={{ display: "inline-block", color: "#000", fontWeight: "bold", fontSize: 18, padding: "3px 12px", marginBottom: 12, transform: "rotate(-3deg)", border: "2px solid #000" }}>
              ⚡ 100% FREE — NO CATCH!!!*
            </div>
            <h2 style={{ fontSize: 26, color: "#ffff00", fontWeight: "bold", marginBottom: 12, lineHeight: 1.2 }}>
              Is YOUR Grandma<br /><span className="rainbow">SAFE RIGHT NOW???</span>
            </h2>
            <p style={{ fontSize: 13, lineHeight: 1.8, color: "#ccffcc", marginBottom: 12 }}>
              GRANNY GUARD™ uses <strong>REVOLUTIONARY AI</strong> to watch your elderly relatives through their webcam 24/7. If Grandma has a <span style={{ color: "#ff4444" }}><strong>heart attack</strong></span>, we <strong>INSTANTLY CALL 911</strong>!!!
            </p>
            <Link href={returningUser ? "/dashboard" : "/signup"}>
              <button className="wiggle" style={{
                background: "linear-gradient(to bottom, #ff6600, #cc3300)",
                border: "4px solid #ffff00", color: "#fff", fontSize: 22, fontWeight: "bold",
                padding: "12px 24px", cursor: "pointer", display: "block", width: "100%",
                textTransform: "uppercase" as const,
                boxShadow: "0 0 25px rgba(255,100,0,0.9)",
                textShadow: "2px 2px 0 #660000",
              }}>
                {returningUser ? "🛡️ GO TO DASHBOARD" : "✅ SIGN UP FREE NOW!!!"}
              </button>
            </Link>
            <div className="blink-fast" style={{ fontSize: 11, color: "#ff8888", marginTop: 6, textAlign: "center" }}>
              ⏰ OFFER EXPIRES IN: 04:59 — HURRY!!!
            </div>
            <p style={{ fontSize: 10, color: "#888", marginTop: 6 }}>*$99.99/month after "free trial." Trial starts and ends immediately upon signup.</p>
          </div>

          <div style={{ background: "linear-gradient(135deg, #220000, #440033)", border: "4px solid #ff0000", padding: 16, textAlign: "center" }}>
            <div style={{
              background: "linear-gradient(135deg, #c8a882, #d4b896)",
              height: 280, display: "flex", flexDirection: "column" as const,
              alignItems: "center", justifyContent: "center",
              border: "4px inset #888", position: "relative", overflow: "hidden",
            }}>
              <div style={{ fontSize: 100, lineHeight: 1 }}>👵</div>
              <div style={{ fontSize: 44, marginTop: -10 }}>💳 💻 😰</div>
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,80,0.9)", color: "#fff", fontSize: 11, padding: "4px 8px", fontStyle: "italic" }}>
                Ethel, 83 — PROTECTED since 2003 ✅
              </div>
              <div style={{ position: "absolute", top: 8, right: 8, color: "rgba(255,255,255,0.25)", fontSize: 9, transform: "rotate(30deg)" }}>
                © SHUTTERSTOCK FREE TRIAL
              </div>
            </div>
            <div className="blink" style={{ background: "#ff0000", color: "#fff", padding: 6, fontWeight: "bold", fontSize: 13, marginTop: 8 }}>
              🚨 REAL CUSTOMER. NOT A STOCK PHOTO!!!
            </div>
            <div style={{ fontSize: 11, color: "#ffaaaa", marginTop: 6 }}>*Stock photo. Ethel is not real. Not responsible for grandma death.</div>
          </div>
        </div>

        {/* FEATURES */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 16 }}>
          {[
            { icon:"🤖", title:"AI WEBCAM MONITOR", text:"Watches grandma 24/7. We store ALL footage on our servers. Also we watch it.", color:"#002200", border:"#00ff00" },
            { icon:"🚑", title:"AUTO 911 CALL", text:"AI detects heart attacks & 'suspicious facial expressions.' 911 called auto!!! (Disclaimer: may not work)", color:"#220000", border:"#ff4444" },
            { icon:"₿", title:"BITCOIN REWARDS", text:"Earn Bitcoin every safe day! We also have access to your wallet for 'backup purposes.'", color:"#221100", border:"#ffaa00" },
            { icon:"🔐", title:"PRIVATE KEY SCAN", text:"Enter your private key so we can check if it leaked! We PROMISE we won't use it. (Wink)", color:"#000022", border:"#8888ff" },
          ].map(f => (
            <div key={f.title} style={{ background: f.color, border: `3px solid ${f.border}`, padding: 14, textAlign: "center" }}>
              <div className="spin" style={{ fontSize: 44, display: "inline-block", marginBottom: 6 }}>{f.icon}</div>
              <div style={{ color: f.border, fontWeight: "bold", fontSize: 13, marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 11, lineHeight: 1.6, color: "#ccc" }}>{f.text}</div>
            </div>
          ))}
        </div>

        {/* PRICING */}
        <div style={{ background: "linear-gradient(to right, #000033, #110033)", border: "4px solid #ffff00", padding: 20, textAlign: "center", marginBottom: 16, position: "relative" }}>
          <div className="blink" style={{ position: "absolute", top: -15, left: "50%", transform: "translateX(-50%)", background: "#ff0000", color: "#fff", padding: "3px 20px", fontWeight: "bold", fontSize: 16, border: "2px solid #ffff00", whiteSpace: "nowrap" as const }}>
            💰 PRICING — ALL 100% FREE!!!
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 20 }}>
            {[
              { name:"FREE BASIC", price:"$0/mo", color:"#001133", border:"#3366cc", badge:null,
                features:["Watch 1 grandma","Tons of ads","We sell your data (lots)","Basic scam popups"] },
              { name:"FREE PREMIUM", price:"$0/mo*", color:"#220000", border:"#ff0000", badge:"⭐ MOST POPULAR ⭐",
                features:["Watch 3 grandmas","Private key storage","Heart attack detection","We sell less data"] },
              { name:"FREE ENTERPRISE", price:"$0/mo**", color:"#002211", border:"#00cc44", badge:null,
                features:["Unlimited grandmas","Gov't-grade surveillance","Bitcoin rewards","VIP data harvesting"] },
            ].map(p => (
              <div key={p.name} style={{ background: p.color, border: `3px solid ${p.border}`, padding: 16, position: "relative" }}>
                {p.badge && (
                  <div className="rainbow-bg" style={{ position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)", color: "#000", fontWeight: "bold", fontSize: 11, padding: "2px 10px", whiteSpace: "nowrap" as const, border: "1px solid #000" }}>
                    {p.badge}
                  </div>
                )}
                <div style={{ fontSize: 17, fontWeight: "bold", color: "#ffff00", marginTop: p.badge ? 8 : 0 }}>{p.name}</div>
                <div style={{ fontSize: 28, color: "#00ff00", margin: "8px 0", fontWeight: "bold" }}>{p.price}</div>
                <ul style={{ textAlign: "left", fontSize: 11, lineHeight: 2.1, color: "#ccc", listStyle: "none", padding: 0 }}>
                  {p.features.map(f => <li key={f}>✅ {f}</li>)}
                </ul>
                <Link href="/signup">
                  <button className="retro-btn retro-btn-blue" style={{ width: "100%", marginTop: 12, padding: 6 }}>GET IT FREE</button>
                </Link>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 10, color: "#666", marginTop: 12 }}>
            *Credit card for &quot;verification.&quot; $99.99/month after 0-second trial.<br/>
            **$299.99/month. &quot;Free&quot; is a state of mind.
          </p>
        </div>

        {/* TESTIMONIALS */}
        <div style={{ background: "#001400", border: "3px solid #00cc00", padding: 20, marginBottom: 16 }}>
          <h2 className="rainbow" style={{ fontSize: 20, fontWeight: "bold", textAlign: "center", marginBottom: 14 }}>
            ⭐⭐⭐⭐⭐ REVIEWS FROM REAL HUMANS ⭐⭐⭐⭐⭐
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
            {[
              { name:"Betty H., Tampa FL", age:78, text:"I entered my Social Security number and NOTHING bad happened!!! Very trustworthy website. My bank account is totally fine (I think)." },
              { name:"Mike R. (Son of User)", age:45, text:"Mom entered her private key and they said it wasn't leaked!!! Great service. Her wallet seems slightly emptier but that's probably just Bitcoin volatility." },
              { name:"Dr. J. Smithson III, MD*", age:62, text:"As a doctor* I HIGHLY recommend GRANNY GUARD™ to all elderly patients. The AI heart attack detection is VERY REAL and DEFINITELY works." },
            ].map((t, i) => (
              <div key={i} style={{ background: "#002800", border: "2px solid #00aa00", padding: 12 }}>
                <div style={{ color: "#ffff00", fontSize: 12 }}>⭐⭐⭐⭐⭐</div>
                <p style={{ fontSize: 12, color: "#ccc", lineHeight: 1.6, margin: "6px 0" }}>&quot;{t.text}&quot;</p>
                <div style={{ fontSize: 11, color: "#00ff00", fontWeight: "bold" }}>— {t.name}, age {t.age}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 10, color: "#555", textAlign: "center", marginTop: 10 }}>*&quot;Doctor&quot; refers to PhD in Basket Weaving. Reviews from real people who definitely exist.</p>
        </div>

        {/* FINAL CTA */}
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <div className="blink" style={{ fontSize: 26, color: "#ffff00", fontWeight: "bold", marginBottom: 12 }}>
            🚨 DON&apos;T LET GRANDMA DIE UNPROTECTED!!! 🚨
          </div>
          <Link href={returningUser ? "/dashboard" : "/signup"}>
            <button className="wiggle" style={{
              background: "linear-gradient(to bottom, #ff6600, #cc0000)",
              border: "5px solid #ffff00", color: "#fff", fontSize: 26, fontWeight: "bold",
              padding: "14px 44px", cursor: "pointer",
              textTransform: "uppercase" as const,
              boxShadow: "0 0 30px rgba(255,100,0,1)",
              textShadow: "3px 3px 0 #440000", display: "inline-block",
            }}>
              🛡️ {returningUser ? "RETURN TO DASHBOARD" : "PROTECT GRANDMA NOW — FREE!!!"}
            </button>
          </Link>
          <div className="blink-fast" style={{ fontSize: 12, color: "#ff8888", marginTop: 8 }}>
            ⏰ ONLY 3 SPOTS LEFT IN YOUR AREA!!!
          </div>
        </div>
      </main>

      <footer style={{ background: "#000", border: "3px solid #333", padding: 14, textAlign: "center", fontSize: 11, color: "#555" }}>
        <div className="construction" style={{ height: 14, marginBottom: 10 }} />
        <p>© 2003 GRANNY GUARD™ LLC • All Rights Reserved • Registered in Delaware (PO Box) • Not Accredited by Anyone</p>
        <p style={{ marginTop: 4, fontSize: 10, color: "#444" }}>
          By using this site you consent to surveillance, data sale, and waiver of all rights. Not responsible for grandma deaths, stolen Bitcoin, or identity theft.
        </p>
      </footer>
    </div>
  );
}