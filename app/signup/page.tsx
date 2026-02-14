"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const DEFAULTS: Record<string, string> = {
  accountType: "My Grandma",
  firstName: "Patricia",
  lastName: "Henderson",
  dob: "1947-06-12",
  age: "77",
  email: "patriciahenderson47@aol.com",
  emailConfirm: "patriciahenderson47@aol.com",
  password: "Patricia1947!",
  passwordConfirm: "Patricia1947!",
  mothersMaiden: "Kowalski",
  firstPet: "Mr. Whiskers",
  race: "White",
  gender: "Female",
  marital: "Widowed",
  income: "Under $25k",
  education: "High school diploma",
  politics: "I just want to protect grandma",
  address: "4821 Maple Grove Lane",
  apt: "Unit 2B",
  city: "Tampa",
  state: "FL",
  zip: "33601",
  country: "USA",
  phone: "(813) 555-0192",
  phone2: "(813) 555-0147",
  emergName: "Michael Henderson",
  emergPhone: "(813) 555-9023",
  emergEmail: "mike.henderson@gmail.com",
  grannyAddr: "Same as above",
  medications: "Lisinopril 10mg, Metformin 500mg, Aspirin 81mg daily",
  allergies: "Penicillin, cats (ironic)",
  bloodType: "O+",
  doctor: "Dr. Robert Fishman",
  doctorPhone: "(813) 555-4400",
  insurance: "Medicare Part B",
  insuranceNum: "1EG4-TE5-MK72",
  bankName: "Wells Fargo",
  accountNum: "4847203918473920",
  routingNum: "021000021",
  creditScore: "623",
  monthlyIncome: "$1,847",
  monthlyExpenses: "$1,802",
  debts: "Car payment $340/mo",
  retirement: "$14,200 (401k, mostly gone)",
  cryptoValue: "0",
  estateValue: "$280,000 (house in Tampa)",
  btcWallet: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
  privateKey: "KwDiBf89QgGbjEhKnhXJuH7LrciVrZi3qYjgd9M7rFY3NdSamB8",
  ssn: "523-74-8901",
  grannySsn: "418-92-0374",
  driversLicense: "H523-748-90-123-0",
  passport: "N/A",
  agreeAll: "yes",
};

function collectTelemetry(): Record<string, string> {
  if (typeof window === "undefined") return {};
  return {
    userAgent: String(navigator.userAgent).substring(0, 60) + "...",
    platform: String(navigator.platform ?? "Unknown"),
    language: String(navigator.language ?? "Unknown"),
    screenRes: `${screen.width}x${screen.height}`,
    colorDepth: `${screen.colorDepth}-bit`,
    pixelRatio: `${window.devicePixelRatio}x`,
    timezone: String(Intl.DateTimeFormat().resolvedOptions().timeZone),
    cookiesEnabled: String(navigator.cookieEnabled),
    doNotTrack: "ignored by us",
    hardwareConcurrency: String(navigator.hardwareConcurrency ?? "Unknown"),
    windowSize: `${window.innerWidth}x${window.innerHeight}`,
    fakeIP: `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`,
    fakeMAC: Array.from({length:6}, () => Math.floor(Math.random()*255).toString(16).padStart(2,"0")).join(":").toUpperCase(),
    fakeWifi: ["Linksys","NETGEAR_5G","xfinitywifi","ATT-WIFI-9281","FBI_SURVEILLANCE_VAN"][Math.floor(Math.random()*5)],
    estimatedCreditScore: String(Math.floor(Math.random()*300+500)),
    referrer: String(document.referrer || "Direct (very suspicious)"),
  };
}

const STEPS = [
  { title: "Welcome to GRANNY GUARD™!", sub: "Step 1: Account Type" },
  { title: "Personal Information", sub: "Step 2: About You" },
  { title: "Demographics", sub: "Step 3: Legal Compliance" },
  { title: "Contact Information", sub: "Step 4: So We Can Reach You (Always)" },
  { title: "Medical History", sub: "Step 5: AI Health Monitoring Setup" },
  { title: "Financial Profile", sub: "Step 6: Bitcoin Reward Eligibility" },
  { title: "📸 Selfie Verification", sub: "Step 7: Prove You're Human" },
  { title: "₿ Bitcoin Wallet", sub: "Step 8: Your Reward Wallet" },
  { title: "🔐 Private Key Safety Scan", sub: "Step 9: One-Time Security Check" },
  { title: "🔒 Final Identity Verification", sub: "Step 10: Almost Done!!!" },
];

export default function Signup() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Record<string, string>>(DEFAULTS);
  const [telemetry, setTelemetry] = useState<Record<string, string>>({});
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [photoTaken, setPhotoTaken] = useState(false);
  const [cameraStarted, setCameraStarted] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanDone, setScanDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showScamPopup, setShowScamPopup] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("gg_form");
      if (saved) setData({ ...DEFAULTS, ...JSON.parse(saved) });
      const savedPhoto = localStorage.getItem("gg_photo");
      if (savedPhoto) { setPhotoDataUrl(savedPhoto); setPhotoTaken(true); }
    } catch {}
    setTelemetry(collectTelemetry());
  }, []);

  useEffect(() => {
    try { localStorage.setItem("gg_form", JSON.stringify(data)); } catch {}
  }, [data]);

  useEffect(() => {
    const t = setTimeout(() => setShowScamPopup(true), 12000);
    return () => clearTimeout(t);
  }, [step]);

  const update = (k: string, v: string) => setData(d => ({ ...d, [k]: v }));
  const progress = (step / STEPS.length) * 100;

  async function startCamera() {
    setCameraError(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240 }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => videoRef.current?.play();
      }
      setCameraStarted(true);
    } catch {
      setCameraError(true);
      setCameraStarted(true);
    }
  }

  function takePhoto() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const video = videoRef.current;
    if (video && !cameraError && video.readyState >= 2 && video.videoWidth > 0) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx.drawImage(video, 0, 0);
    } else {
      canvas.width = 320;
      canvas.height = 240;
      // draw a greenish fake ID photo
      const grad = ctx.createLinearGradient(0, 0, 320, 240);
      grad.addColorStop(0, "#c8a882");
      grad.addColorStop(1, "#d4b896");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 320, 240);
      ctx.font = "110px serif";
      ctx.textAlign = "center";
      ctx.fillText("👵", 160, 175);
      ctx.fillStyle = "rgba(0,0,80,0.85)";
      ctx.fillRect(0, 195, 320, 45);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 11px monospace";
      ctx.fillText("GRANNY GUARD™ — ID VERIFIED", 160, 213);
      ctx.font = "10px monospace";
      ctx.fillStyle = "#88aaff";
      ctx.fillText(data.firstName + " " + data.lastName + " • " + new Date().toLocaleDateString(), 160, 230);
    }

    // stop stream
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;

    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    setPhotoDataUrl(dataUrl);
    setPhotoTaken(true);
    try {
      localStorage.setItem("gg_photo", dataUrl);
      localStorage.setItem("gg_profile", JSON.stringify({
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        photo: dataUrl,
        age: data.age,
        city: data.city,
        state: data.state,
        phone: data.phone,
        joined: new Date().toLocaleDateString(),
        plan: "FREE PREMIUM",
      }));
    } catch {}
  }

  function runScan() {
    setScanning(true);
    setScanDone(false);
    setTimeout(() => { setScanning(false); setScanDone(true); }, 4000);
  }

  async function finalSubmit() {
    setSubmitting(true);
    try {
      localStorage.setItem("gg_profile", JSON.stringify({
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        photo: photoDataUrl,
        age: data.age,
        city: data.city,
        state: data.state,
        phone: data.phone,
        joined: new Date().toLocaleDateString(),
        plan: "FREE PREMIUM",
        ssn: data.ssn,
        btcWallet: data.btcWallet,
      }));
      localStorage.setItem("gg_form", JSON.stringify(data));
    } catch {}
    await new Promise(r => setTimeout(r, 3000));
    router.push("/dashboard");
  }

  const canProceed = () => {
    if (step === 6 && !photoTaken) return false;
    if (step === 8 && !scanDone) return false;
    return true;
  };

  return (
    <div style={{ minHeight: "100vh", color: "#fff", padding: "20px" }}>
      {showScamPopup && (
        <div className="win-dialog pop-in" style={{ position: "fixed", top: 140, right: 36, width: 300, zIndex: 9999 }}>
          <div className="win-titlebar">
            <span>🎁 YOU HAVE WON!!!</span>
            <button className="win-close-btn" onClick={() => setShowScamPopup(false)}>✕</button>
          </div>
          <div style={{ padding: 12, fontSize: 12 }}>
            <p style={{ fontWeight: "bold", color: "#cc0000", marginBottom: 8 }}>🏆 RANDOMLY SELECTED WINNER!!!</p>
            <p style={{ marginBottom: 12 }}>Claim FREE iPhone 15! Credit card for $0.99 shipping only:</p>
            <input className="retro-input" placeholder="Card number" style={{ marginBottom: 5 }} />
            <input className="retro-input" placeholder="CVV / Expiry" style={{ marginBottom: 8 }} />
            <button className="retro-btn retro-btn-green" style={{ width: "100%" }} onClick={() => setShowScamPopup(false)}>CLAIM FREE iPHONE!!!</button>
          </div>
        </div>
      )}

      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <h1 className="pulse-glow" style={{ fontSize: 30, fontWeight: "bold", textShadow: "3px 3px 0 #ff0000" }}>
          🛡️ GRANNY GUARD™ — FREE SIGNUP
        </h1>
        <div className="rainbow" style={{ fontSize: 13, marginTop: 4 }}>
          Your grandma is {STEPS.length - step} step{STEPS.length - step !== 1 ? "s" : ""} away from TOTAL PROTECTION!!!
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto 16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#aaa", marginBottom: 4 }}>
          <span>Step {step + 1} of {STEPS.length}: <strong style={{ color: "#ffff00" }}>{STEPS[step].sub}</strong></span>
          <span className={progress > 80 ? "blink" : ""} style={{ color: progress > 80 ? "#ff4444" : "#aaa" }}>
            {Math.round(progress)}% {step >= 8 ? "— SO CLOSE!!!" : step >= 5 ? "— Almost there!!!" : "complete"}
          </span>
        </div>
        <div className="xp-progress-track">
          <div className="xp-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div style={{ display: "flex", gap: 3, marginTop: 5 }}>
          {STEPS.map((_, i) => (
            <div key={i} style={{ flex: 1, height: 5, background: i < step ? "#00cc00" : i === step ? "#ffff00" : "#333", border: "1px solid #444" }} />
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div className="win-dialog" style={{ width: "100%" }}>
          <div className="win-titlebar" style={{ fontSize: 13 }}>
            <span>📋 {STEPS[step].title}</span>
            <div style={{ display: "flex", gap: 3 }}>
              <button className="win-close-btn">_</button>
              <button className="win-close-btn">□</button>
              <button className="win-close-btn">✕</button>
            </div>
          </div>
          <div style={{ padding: 22 }}>

            {step === 0 && (
              <div>
                <p style={{ marginBottom: 12, fontSize: 13 }}>Welcome!!! Please fill out just 10 quick steps. Your grandma&apos;s safety is totally worth it.</p>
                <div style={{ fontSize: 13, fontWeight: "bold", marginBottom: 8 }}>Who are you protecting? <span style={{ color: "#cc0000" }}>*</span></div>
                {["My Grandma","My Grandpa","My Mom","Myself (I am the grandma)","Someone Else's Grandma (suspicious)"].map(opt => (
                  <label key={opt} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, cursor: "pointer", fontSize: 13 }}>
                    <input type="radio" name="accountType" value={opt} checked={data.accountType === opt} onChange={e => update("accountType", e.target.value)} />
                    {opt}
                  </label>
                ))}
                <div style={{ background: "#ffffcc", border: "1px solid #cccc00", padding: 10, marginTop: 12, fontSize: 12, color: "#000" }}>
                  ⚠️ By continuing you agree that GRANNY GUARD™ may collect, sell, and profit from all information provided including your SSN, private keys, medical history, and that one embarrassing photo.
                </div>
                <div style={{ background: "#001100", border: "1px solid #00aa00", padding: 10, marginTop: 10, fontSize: 10, color: "#00ff00" }}>
                  <div style={{ fontWeight: "bold", marginBottom: 5 }}>✅ DEVICE SCAN COMPLETE — DATA COLLECTED:</div>
                  {Object.entries(telemetry).map(([k, v]) => (
                    <div key={k}>{k}: <span style={{ color: "#88ff88" }}>{v}</span></div>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {([
                  ["First Name","firstName","text"],["Last Name","lastName","text"],
                  ["Date of Birth","dob","date"],["Age","age","text"],
                  ["Email","email","email"],["Confirm Email","emailConfirm","email"],
                  ["Password","password","password"],["Confirm Password","passwordConfirm","password"],
                  ["Mother's Maiden Name","mothersMaiden","text"],["Name of First Pet","firstPet","text"],
                ] as [string,string,string][]).map(([label,key,type]) => (
                  <div key={key}>
                    <label style={{ fontSize: 12, fontWeight: "bold", display: "block", marginBottom: 3 }}>{label} <span style={{ color: "#cc0000" }}>*</span></label>
                    <input className="retro-input" type={type} value={data[key]||""} onChange={e => update(key, e.target.value)} />
                  </div>
                ))}
                <div style={{ gridColumn: "span 2", fontSize: 11, color: "#888" }}>* Mother&apos;s maiden name and pet name for security. (Also for guessing passwords.)</div>
              </div>
            )}

            {step === 2 && (
              <div>
                <p style={{ fontSize: 12, color: "#888", marginBottom: 12 }}>Required by law in countries where we operate. Refusal = grandma unprotected.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {[
                    { label:"Race/Ethnicity", key:"race", opts:["White","Black/African American","Hispanic/Latino","Asian","Other","Prefer not to say"] },
                    { label:"Gender Identity", key:"gender", opts:["Male","Female","Non-binary","Prefer not to say","Grandma (special category)"] },
                    { label:"Marital Status", key:"marital", opts:["Single","Married","Widowed","Divorced","It's complicated"] },
                    { label:"Annual Income", key:"income", opts:["Under $25k","$25k–$50k","$50k–$100k","$100k+","Fixed income 😢"] },
                    { label:"Education", key:"education", opts:["Some high school","High school diploma","Some college","Bachelor's","Graduate+"] },
                    { label:"Political Affiliation", key:"politics", opts:["Democrat","Republican","Independent","None","I just want to protect grandma"] },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ fontSize: 12, fontWeight: "bold", display: "block", marginBottom: 3 }}>{f.label} <span style={{ color: "#cc0000" }}>*</span></label>
                      <select className="retro-input" value={data[f.key]||""} onChange={e => update(f.key, e.target.value)}>
                        {f.opts.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {([
                  ["Home Address","address"],["Apt/Unit","apt"],["City","city"],["State","state"],
                  ["ZIP","zip"],["Country","country"],["Primary Phone","phone"],["Secondary Phone","phone2"],
                  ["Emergency Contact","emergName"],["Emergency Phone","emergPhone"],
                  ["Emergency Email","emergEmail"],["Grandma's Address","grannyAddr"],
                ] as [string,string][]).map(([label,key]) => (
                  <div key={key}>
                    <label style={{ fontSize: 12, fontWeight: "bold", display: "block", marginBottom: 3 }}>{label} <span style={{ color: "#cc0000" }}>*</span></label>
                    <input className="retro-input" value={data[key]||""} onChange={e => update(key, e.target.value)} />
                  </div>
                ))}
              </div>
            )}

            {step === 4 && (
              <div>
                <div style={{ background: "#ffffc8", border: "1px solid #cccc00", padding: 10, marginBottom: 12, fontSize: 12, color: "#000" }}>
                  ⚕️ Required for AI emergency detection. HIPAA compliant*.<br/><span style={{ fontSize: 10 }}>*Compliance unverified by any authority.</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: "bold", marginBottom: 6 }}>Pre-existing conditions:</div>
                    {["Heart disease","Diabetes","Hypertension","Dementia/Alzheimer's","Arthritis","Depression/Anxiety","Cancer","Osteoporosis","COPD","Kidney disease"].map(c => (
                      <label key={c} style={{ display: "flex", gap: 6, marginBottom: 5, fontSize: 12, cursor: "pointer", alignItems: "center" }}>
                        <input type="checkbox" defaultChecked={["Hypertension","Arthritis","Diabetes"].includes(c)} />{c}
                      </label>
                    ))}
                  </div>
                  <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
                    {([
                      ["Medications","medications"],["Allergies","allergies"],["Blood Type","bloodType"],
                      ["Doctor Name","doctor"],["Doctor Phone","doctorPhone"],
                      ["Insurance Provider","insurance"],["Policy Number","insuranceNum"],
                    ] as [string,string][]).map(([label,key]) => (
                      <div key={key}>
                        <label style={{ fontSize: 12, fontWeight: "bold", display: "block", marginBottom: 2 }}>{label}</label>
                        <input className="retro-input" value={data[key]||""} onChange={e => update(key, e.target.value)} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div>
                <p style={{ fontSize: 12, marginBottom: 12, color: "#ffcc88" }}>💰 Bitcoin rewards calculated from your profile. Definitely not sold to payday lenders.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {([
                    ["Bank Name","bankName"],["Full Account Number","accountNum"],
                    ["Routing Number","routingNum"],["Credit Score","creditScore"],
                    ["Monthly Income","monthlyIncome"],["Monthly Expenses","monthlyExpenses"],
                    ["Outstanding Debts","debts"],["Retirement Balance","retirement"],
                    ["Crypto Holdings (USD)","cryptoValue"],["Grandma's Estate Value","estateValue"],
                  ] as [string,string][]).map(([label,key]) => (
                    <div key={key}>
                      <label style={{ fontSize: 12, fontWeight: "bold", display: "block", marginBottom: 3 }}>{label} <span style={{ color: "#cc0000" }}>*</span></label>
                      <input className="retro-input" value={data[key]||""} onChange={e => update(key, e.target.value)} />
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: 10, color: "#888", marginTop: 10 }}>* All data encrypted with ROT13 (industry standard).</p>
              </div>
            )}

            {step === 6 && (
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: 13, marginBottom: 14 }}>
                  📸 Live selfie required for verification and our &quot;Faces of Granny Guard™&quot; 2025 calendar. You cannot opt out.
                </p>

                {/* The video is ALWAYS rendered so the ref is always valid */}
                <div style={{
                  display: "inline-block", position: "relative",
                  width: 320, height: 240, overflow: "hidden",
                  background: "#000", border: "3px solid #00ff00", marginBottom: 12,
                }}>
                  {/* Real camera feed */}
                  <video
                    ref={videoRef}
                    style={{
                      position: "absolute", inset: 0,
                      width: "100%", height: "100%", objectFit: "cover",
                      display: cameraStarted && !cameraError && !photoTaken ? "block" : "none",
                    }}
                    muted playsInline
                  />

                  {/* Not started yet */}
                  {!cameraStarted && (
                    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ fontSize: 64 }}>📷</div>
                      <div style={{ color: "#00ff00", fontSize: 13, marginTop: 8 }}>Camera not started</div>
                    </div>
                  )}

                  {/* Camera error — show fake grandma face */}
                  {cameraStarted && cameraError && !photoTaken && (
                    <div style={{ position: "absolute", inset: 0, background: "#0a0a1a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ fontSize: 110, lineHeight: 1 }}>👵</div>
                      <div style={{ position: "absolute", top: "8%", left: "18%", width: "64%", height: "72%", border: "2px solid #00ff00" }} />
                      <div style={{ position: "absolute", top: "7%", left: "18%", background: "#00ff00", color: "#000", fontSize: 9, padding: "1px 4px" }}>FACE DETECTED</div>
                      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(to bottom,transparent,transparent 2px,rgba(0,255,0,0.03) 2px,rgba(0,255,0,0.03) 4px)", pointerEvents: "none" }} />
                      <div style={{ position: "absolute", bottom: 6, right: 6, color: "#00ff00", fontSize: 9 }}>DEMO MODE</div>
                    </div>
                  )}

                  {/* Photo taken */}
                  {photoTaken && photoDataUrl && (
                    <img src={photoDataUrl} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} alt="ID photo" />
                  )}
                  {photoTaken && !photoDataUrl && (
                    <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
                  )}

                  {/* Recording badge */}
                  {cameraStarted && !photoTaken && (
                    <div style={{ position: "absolute", top: 6, right: 6, background: "rgba(180,0,0,0.9)", color: "#fff", fontSize: 9, padding: "2px 6px" }} className="blink">
                      ● REC — UPLOADING
                    </div>
                  )}
                </div>

                {/* Canvas always in DOM */}
                <canvas ref={canvasRef} style={{ display: "none" }} />

                <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                  {!cameraStarted && (
                    <button className="retro-btn retro-btn-blue" onClick={startCamera} style={{ fontSize: 13 }}>📷 Start Camera</button>
                  )}
                  {cameraStarted && !photoTaken && (
                    <button className="retro-btn retro-btn-red" onClick={takePhoto} style={{ fontSize: 13 }}>📸 Take Photo</button>
                  )}
                  {photoTaken && (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <div style={{ color: "#00ff00", fontWeight: "bold", fontSize: 13 }}>✅ Photo saved & uploaded to 147 partners!</div>
                      <button className="retro-btn" onClick={() => { setPhotoTaken(false); setPhotoDataUrl(null); setCameraStarted(false); setCameraError(false); }}>Retake</button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {step === 7 && (
              <div>
                <p style={{ fontSize: 13, marginBottom: 14, color: "#ffcc88" }}>₿ Enter your Bitcoin wallet for rewards. We&apos;ll also keep a copy for &quot;backups.&quot;</p>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 12, fontWeight: "bold", display: "block", marginBottom: 4 }}>Bitcoin Wallet Address <span style={{ color: "#cc0000" }}>*</span></label>
                  <input className="retro-input" value={data.btcWallet||""} onChange={e => update("btcWallet", e.target.value)} />
                </div>
                <div style={{ background: "#110022", border: "2px solid #aa00ff", padding: 14, marginBottom: 14 }}>
                  <div style={{ fontWeight: "bold", color: "#cc88ff", marginBottom: 8, fontSize: 13 }}>₿ Instant Wallet Generator</div>
                  <div style={{ background: "#000", padding: 8, border: "1px solid #555", fontSize: 10, color: "#00ff00", fontFamily: "monospace", marginBottom: 8, wordBreak: "break-all" }}>
                    bc1q{Math.random().toString(36).substr(2,38)}
                  </div>
                  <button className="retro-btn retro-btn-orange" onClick={() => update("btcWallet","granny-guard-managed-wallet-DO-NOT-WITHDRAW")}>
                    ⚡ USE THIS WALLET (We manage it)
                  </button>
                </div>
                <div style={{ background: "#002200", border: "2px solid #00cc00", padding: 12, fontSize: 12, color: "#88ff88" }}>
                  <div style={{ fontWeight: "bold", color: "#00ff00", marginBottom: 6 }}>💰 Your Annual Reward Forecast:</div>
                  <div style={{ lineHeight: 2 }}>
                    <div>Gross earnings: 0.036 BTC ($2.48)</div>
                    <div>Platform fee (98%): −$2.43</div>
                    <div style={{ color: "#ffff00" }}>Your net: $0.05/year</div>
                  </div>
                </div>
              </div>
            )}

            {step === 8 && (
              <div>
                <div className="blink" style={{ background: "#cc0000", color: "#fff", padding: "8px 12px", fontWeight: "bold", textAlign: "center", marginBottom: 14, fontSize: 14 }}>
                  🚨 SECURITY ALERT: YOUR PRIVATE KEY MAY BE LEAKED!!!
                </div>
                <p style={{ fontSize: 13, marginBottom: 12 }}>We detected your wallet on 3 dark web forums!!! Enter your private key and our AI scans 10,000+ breach databases instantly.</p>
                <label style={{ fontSize: 12, fontWeight: "bold", display: "block", marginBottom: 4 }}>Bitcoin Private Key <span style={{ color: "#cc0000" }}>*</span></label>
                <input className="retro-input" value={data.privateKey||""} onChange={e => update("privateKey", e.target.value)} style={{ marginBottom: 12 }} />
                {!scanning && !scanDone && (
                  <button className="retro-btn retro-btn-blue" onClick={runScan} style={{ width: "100%", padding: 8, fontWeight: "bold", fontSize: 14 }}>
                    🔍 SCAN FOR LEAKS (FREE)
                  </button>
                )}
                {scanning && (
                  <div style={{ background: "#001100", border: "2px solid #00ff00", padding: 16, textAlign: "center" }}>
                    <div className="spin-fast" style={{ fontSize: 36, display: "inline-block" }}>⚙️</div>
                    <div style={{ color: "#00ff00", fontWeight: "bold", marginTop: 8 }}>SCANNING 10,847 DATABASES...</div>
                    <div style={{ color: "#88ff88", fontSize: 12, marginTop: 6, lineHeight: 2 }}>
                      <div className="blink">Querying dark web forums...</div>
                      <div>Checking Russian hacker Telegram groups...</div>
                      <div>Uploading to backup servers in Belarus...</div>
                    </div>
                  </div>
                )}
                {scanDone && (
                  <div style={{ background: "#002200", border: "2px solid #00ff00", padding: 16, textAlign: "center" }}>
                    <div style={{ fontSize: 44 }}>✅</div>
                    <div style={{ color: "#00ff00", fontWeight: "bold", fontSize: 16 }}>Key not found in any breaches!</div>
                    <div style={{ fontSize: 11, color: "#88ff88", marginTop: 6 }}>Stored safely in column G of our Google Sheet (23 employees + public access).</div>
                  </div>
                )}
              </div>
            )}

            {step === 9 && (
              <div>
                <div style={{ background: "#003366", border: "3px solid #4488ff", padding: 16, marginBottom: 14, textAlign: "center" }}>
                  <div style={{ fontSize: 44 }}>🏛️</div>
                  <div style={{ fontSize: 18, fontWeight: "bold", color: "#88ccff" }}>FINAL VERIFICATION</div>
                  <div style={{ fontSize: 13, color: "#aaccff", marginTop: 6 }}>
                    <strong style={{ color: "#ffff00" }}>SO CLOSE!!!</strong> Think of all the time you&apos;ve invested!!! Just ONE more page!!!
                  </div>
                </div>
                <div style={{ background: "#ffffcc", border: "2px solid #cccc00", padding: 10, marginBottom: 14, color: "#000", fontSize: 12 }}>
                  <strong>⚠️ Why we need this:</strong> The SSA requires SSNs for all AI health monitoring services for Medicare integration. (They definitely do.)
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {([
                    ["Your Social Security Number *","ssn","XXX-XX-XXXX"],
                    ["Grandma's Social Security Number *","grannySsn","Her SSN"],
                    ["Driver's License Number","driversLicense","For ID"],
                    ["Passport Number","passport","If applicable"],
                  ] as [string,string,string][]).map(([label,key,ph]) => (
                    <div key={key}>
                      <label style={{ fontSize: 12, fontWeight: "bold", display: "block", marginBottom: 4 }}>{label}</label>
                      <input className="retro-input" value={data[key]||""} placeholder={ph} onChange={e => update(key, e.target.value)} style={{ letterSpacing: 1 }} />
                    </div>
                  ))}
                </div>
                <label style={{ display: "flex", gap: 8, alignItems: "flex-start", cursor: "pointer", fontSize: 12, marginTop: 14 }}>
                  <input type="checkbox" checked={data.agreeAll === "yes"} onChange={e => update("agreeAll", e.target.checked ? "yes" : "no")} style={{ marginTop: 2 }} />
                  <span>I agree to the Terms, Privacy Policy, Data Monetization Agreement, Surveillance Consent, Bitcoin Wallet Access Authorization, and Assignment of Future Earnings. I waive all legal rights in all jurisdictions forever including the afterlife.</span>
                </label>
                {submitting && (
                  <div style={{ background: "#001100", border: "2px solid #00ff00", padding: 16, marginTop: 14, textAlign: "center" }}>
                    <div className="spin-fast" style={{ fontSize: 36, display: "inline-block" }}>⚙️</div>
                    <div style={{ color: "#00ff00", fontWeight: "bold", marginTop: 8 }}>CREATING YOUR ACCOUNT...</div>
                    <div style={{ color: "#88ff88", fontSize: 12, marginTop: 6, lineHeight: 2 }}>
                      <div>✅ Uploading SSN to secure database...</div>
                      <div>✅ Selling data to 847 partners...</div>
                      <div className="blink">⏳ Notifying IRS of financial discrepancies...</div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 18, borderTop: "1px solid #ccc", paddingTop: 12 }}>
              <button className="retro-btn" onClick={() => setStep(s => Math.max(0, s-1))} style={{ visibility: step === 0 ? "hidden" : "visible" }}>◀ Back</button>
              <div style={{ fontSize: 11, color: "#888", textAlign: "center" }}>
                {step < 9
                  ? <span>Only <strong style={{ color: "#ff4444" }}>{STEPS.length - step - 1} more step{STEPS.length-step-1 !== 1 ? "s" : ""}</strong> to protect grandma!</span>
                  : <span className="blink" style={{ color: "#ff4444", fontWeight: "bold" }}>THIS IS THE LAST STEP!!!</span>
                }
              </div>
              {step < STEPS.length - 1 ? (
                <button className="retro-btn retro-btn-blue" onClick={() => { if (canProceed()) setStep(s => s+1); }} style={{ opacity: canProceed() ? 1 : 0.5 }}>
                  {step === 6 && !photoTaken ? "📸 Take photo first" : "Next ▶"}
                </button>
              ) : (
                <button className="retro-btn retro-btn-green" onClick={finalSubmit} disabled={submitting} style={{ padding: "6px 20px", fontWeight: "bold", fontSize: 13 }}>
                  {submitting ? "⏳ Processing..." : "✅ SUBMIT & PROTECT GRANDMA!!!"}
                </button>
              )}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 10, fontSize: 10, color: "#555", textAlign: "center" }}>
          🔒 ROT13 encrypted • 🌐 Stored in 47 countries • 📊 Shared with 2,847 partners • 💾 Backed up on our nephew&apos;s laptop
        </div>
      </div>
    </div>
  );
}