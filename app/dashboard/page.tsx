"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";

type Profile = {
  name: string;
  email: string;
  photo: string | null;
  age: string;
  city: string;
  state: string;
  phone: string;
  joined: string;
  plan: string;
};

function AdPopup({ onClose, style }: { onClose: () => void; style: React.CSSProperties }) {
  const ads = [
    { title: "🏦 REVERSE MORTGAGE SPECIALISTS", body: "Turn grandma's house into CASH! She doesn't even need to know!", cta: "FREE QUOTE" },
    { title: "💊 MIRACLE SENIOR PILLS", body: "Doctors HATE this trick! Grandma adds 50 years with ONE pill. Seen on Facebook.", cta: "BUY 3 GET 1 FREE" },
    { title: "🎰 BINGO PLUS™ ONLINE", body: "Grandma wins REAL MONEY from home! First 100 cards free*. (*$49.99 fee)", cta: "PLAY NOW!!!" },
    { title: "⚰️ PRE-NEED FUNERAL PLANNING", body: "Be prepared! Lock in today's prices before grandma's inevitable passing.", cta: "FREE CONSULT" },
    { title: "📱 GRANNY PHONE PLAN", body: "Unlimited calls for only $299/month! 911 button included (batteries not included).", cta: "SIGN UP NOW" },
  ];
  const ad = ads[Math.floor(Math.random() * ads.length)];
  return (
    <div className="win-dialog pop-in" style={{ position: "fixed", zIndex: 9998, minWidth: 270, maxWidth: 330, ...style }}>
      <div className="win-titlebar">
        <span>💰 SPONSORED ADVERTISEMENT</span>
        <button className="win-close-btn" onClick={onClose}>✕</button>
      </div>
      <div style={{ padding: 12, fontSize: 12 }}>
        <div style={{ fontWeight: "bold", color: "#cc0000", marginBottom: 6, fontSize: 13 }}>{ad.title}</div>
        <p style={{ marginBottom: 10, lineHeight: 1.6 }}>{ad.body}</p>
        <button className="retro-btn retro-btn-orange" style={{ width: "100%", fontWeight: "bold" }} onClick={onClose}>{ad.cta}</button>
      </div>
    </div>
  );
}

function useVital(base: number, variance: number, interval: number, emergency: boolean, emergencyValue?: number) {
  const [val, setVal] = useState(base);
  useEffect(() => {
    const t = setInterval(() => {
      if (emergency && emergencyValue !== undefined) {
        setVal(emergencyValue + (Math.random() * variance - variance / 2));
      } else {
        setVal(base + (Math.random() * variance * 2 - variance));
      }
    }, interval);
    return () => clearInterval(t);
  }, [base, variance, interval, emergency, emergencyValue]);
  return Math.round(val * 10) / 10;
}

const AI_MESSAGES = [
  "Analyzing facial muscle tension...",
  "Scanning for signs of cardiac distress...",
  "Heart rate estimation: RUNNING",
  "Checking pupil dilation patterns...",
  "Monitoring chest movement frequency...",
  "Facial landmark detection: 68/68 points",
  "Cross-referencing with GrannyNet™ DB...",
  "Micro-expression analysis: CONFUSED",
  "Skin color deviation: nominal",
  "Eye blink rate: 14.7/min",
  "Shoulder tension: ELEVATED",
  "Head tilt: 23° detected",
  "Uploading frame to cloud (Belarus)...",
  "Running GrannyNet™ v4.2 neural model...",
  "Gait analysis: N/A (subject seated)",
  "Checking for signs of cookie consumption...",
];

const FAKE_DETECTIONS = [
  "PERSON DETECTED ✓",
  "AGE ESTIMATE: 67–82 years",
  "GENDER: Female",
  "EXPRESSION: Confused",
  "GLASSES: YES",
  "TEETH: FALSE (likely)",
  "EMOTIONAL STATE: Mildly terrified",
  "THREAT LEVEL: LOW",
  "COOKIE CONSUMPTION: ONGOING",
];

export default function Dashboard() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [emergency, setEmergency] = useState(false);
  const [calling911, setCalling911] = useState(false);
  const [callConnected, setCallConnected] = useState(false);
  const [callSeconds, setCallSeconds] = useState(0);
  const [aiLog, setAiLog] = useState<string[]>([]);
  const [detections, setDetections] = useState<string[]>([]);
  const [adPopups, setAdPopups] = useState<{ id: number; style: React.CSSProperties }[]>([]);
  const [adCounter, setAdCounter] = useState(0);
  const [heartAttackProgress, setHeartAttackProgress] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);

  // Load profile from localStorage
  useEffect(() => {
    try {
      const p = localStorage.getItem("gg_profile");
      if (p) setProfile(JSON.parse(p));
    } catch {}
  }, []);

  const heartRate = useVital(72, 8, 1100, emergency, 160);
  const oxygenLevel = useVital(97, 1.5, 2000, emergency, 78);
  const bloodPressureSys = useVital(128, 12, 1700, emergency, 195);
  const bloodPressureDia = useVital(82, 8, 1700, emergency, 130);
  const temperature = useVital(98.4, 0.6, 3000, emergency, 104.1);
  const stressLevel = useVital(42, 18, 1400, emergency, 97);

  // ── Camera start ──
  async function startCamera() {
    setCameraLoading(true);
    setCameraError(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play();
          setCameraOn(true);
          setCameraLoading(false);
        };
      }
    } catch {
      setCameraError(true);
      setCameraOn(true);
      setCameraLoading(false);
    }
  }

  // AI log
  useEffect(() => {
    if (!cameraOn) return;
    const t = setInterval(() => {
      setAiLog(prev => [...prev.slice(-9), `[${new Date().toLocaleTimeString()}] ${AI_MESSAGES[Math.floor(Math.random() * AI_MESSAGES.length)]}`]);
    }, 900);
    return () => clearInterval(t);
  }, [cameraOn]);

  // Detections
  useEffect(() => {
    if (!cameraOn) return;
    const t = setInterval(() => {
      setDetections(FAKE_DETECTIONS.slice(0, 3 + Math.floor(Math.random() * 5)));
    }, 2200);
    return () => clearInterval(t);
  }, [cameraOn]);

  // Ad spawner
  useEffect(() => {
    const t = setInterval(() => {
      const positions: React.CSSProperties[] = [
        { top: 90, left: 16 }, { top: 90, right: 16 },
        { top: "35%", left: 16 }, { top: "35%", right: 16 },
        { bottom: 110, left: 16 }, { bottom: 110, right: 16 },
      ];
      setAdPopups(prev => {
        if (prev.length >= 3) return prev;
        return [...prev, { id: Date.now(), style: positions[Math.floor(Math.random() * positions.length)] }];
      });
      setAdCounter(c => c + 1);
    }, 7000);
    return () => clearInterval(t);
  }, []);

  // Heart attack trigger
  const triggerHeartAttack = useCallback(() => {
    if (emergency || showWarning) return;
    setShowWarning(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 1.8;
      setHeartAttackProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setEmergency(true);
        setShowWarning(false);
        setHeartAttackProgress(100);
        setTimeout(() => {
          setCalling911(true);
          let connected = false;
          const callInterval = setInterval(() => {
            setCallSeconds(s => {
              const newS = s + 1;
              if (newS >= 4 && !connected) { setCallConnected(true); connected = true; }
              return newS;
            });
          }, 1000);
          return () => clearInterval(callInterval);
        }, 600);
      }
    }, 80);
  }, [emergency, showWarning]);

  function resetEmergency() {
    setEmergency(false);
    setCalling911(false);
    setCallConnected(false);
    setCallSeconds(0);
    setHeartAttackProgress(0);
    setShowWarning(false);
  }

  return (
    <div style={{ minHeight: "100vh", color: "#fff", position: "relative" }}>
      {adPopups.map(a => (
        <AdPopup key={a.id} style={a.style} onClose={() => setAdPopups(p => p.filter(x => x.id !== a.id))} />
      ))}

      {/* ── EMERGENCY OVERLAY ── */}
      {emergency && (
        <div className="emergency" style={{ position: "fixed", inset: 0, zIndex: 99999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "35%", background: "linear-gradient(to bottom, rgba(255,0,0,1), transparent)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "35%", background: "linear-gradient(to top, rgba(255,0,0,1), transparent)", pointerEvents: "none" }} />

          <div className="siren-light" style={{
            width: 130, height: 130, borderRadius: "50%",
            background: "radial-gradient(circle, #ff6600, #cc0000)",
            border: "6px solid #ff8800",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 56, marginBottom: 20,
          }}>🚨</div>

          <div className="shake pulse-glow" style={{ fontSize: 44, fontWeight: "bold", textAlign: "center", color: "#fff", textShadow: "4px 4px 0 #990000", marginBottom: 10 }}>
            HEART ATTACK DETECTED!!!
          </div>
          <div style={{ fontSize: 20, color: "#ffff00", marginBottom: 20, textAlign: "center" }}>
            GRANNY GUARD™ AI has detected a cardiac emergency!!!
          </div>

          {calling911 && (
            <div className="win-dialog emergency-border" style={{ width: 380, border: "4px solid #ff0000" }}>
              <div className="win-titlebar" style={{ background: "linear-gradient(to right, #880000, #cc0000)" }}>
                <span>📱 Emergency Call — 911</span>
                <span style={{ fontSize: 10 }}>{callSeconds}s</span>
              </div>
              <div style={{ padding: 18, textAlign: "center" }}>
                <div className="phone-ring" style={{ fontSize: 60, display: "inline-block", marginBottom: 8 }}>📞</div>
                <div style={{ fontSize: 20, fontWeight: "bold", color: "#cc0000", marginBottom: 8 }}>
                  {callConnected ? "✅ CONNECTED TO 911" : "CALLING 911..."}
                </div>
                {!callConnected && (
                  <div className="blink" style={{ fontSize: 14, color: "#ff8800" }}>🔔 Ringing...</div>
                )}
                {callConnected && (
                  <div style={{ textAlign: "left" }}>
                    <div style={{ background: "#001100", border: "1px solid #00ff00", padding: 12, fontSize: 12, color: "#88ff88", marginBottom: 10 }}>
                      <div className="blink" style={{ color: "#00ff00", marginBottom: 4 }}>▶ 911 DISPATCHER:</div>
                      <div>{"911, what's your emergency?"}</div>
                      <div style={{ marginTop: 8, color: "#aaffaa" }}>
                        GRANNY GUARD™ AI: &quot;Hello, this is an automated call. Our AI system has detected cardiac distress in {profile?.name || "your subscriber"} at {profile?.city || "[ADDRESS]"}, {profile?.state || "FL"}. Please send emergency services immediately.&quot;
                      </div>
                    </div>
                    <div style={{ fontSize: 11, color: "#ffcc88", marginBottom: 8 }}>
                      📍 GPS: {(Math.random()*10+25).toFixed(4)}°N, {(Math.random()*10+80).toFixed(4)}°W<br/>
                      <span style={{ fontSize: 10, color: "#888" }}>(Accuracy: ±47km — using IP geolocation)</span>
                    </div>
                    <div style={{ fontSize: 10, color: "#888" }}>
                      * This call is recorded for quality assurance, AI training, and resale to marketing companies.
                    </div>
                  </div>
                )}
                <div style={{ marginTop: 14, display: "flex", gap: 10, justifyContent: "center" }}>
                  <button className="retro-btn retro-btn-red" onClick={resetEmergency}>🔴 End Call</button>
                  <button className="retro-btn" onClick={resetEmergency}>😌 False Alarm</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Heart attack warning progress popup */}
      {showWarning && (
        <div className="win-dialog pop-in emergency-border" style={{ position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 9997, width: 360, border: "4px solid #ff0000" }}>
          <div className="win-titlebar" style={{ background: "linear-gradient(to right, #880000, #ff0000)" }}>
            <span>⚠️ GRANNY GUARD™ — CRITICAL ALERT</span>
          </div>
          <div style={{ padding: 16, textAlign: "center" }}>
            <div className="blink-fast" style={{ fontSize: 40 }}>💔</div>
            <div style={{ fontWeight: "bold", color: "#cc0000", fontSize: 16, margin: "8px 0" }}>CARDIAC EVENT DETECTED!!!</div>
            <div style={{ fontSize: 13, marginBottom: 12 }}>Our AI has detected anomalous cardiac patterns. Initiating emergency protocol...</div>
            <div style={{ marginBottom: 6, fontSize: 12 }}>Detection confidence: <strong style={{ color: "#ff4444" }}>{Math.round(heartAttackProgress)}%</strong></div>
            <div className="xp-progress-track">
              <div className="xp-progress-fill" style={{ width: `${heartAttackProgress}%`, background: "linear-gradient(to bottom, #ff6644, #cc0000)" }} />
            </div>
            <div style={{ fontSize: 11, color: "#888", marginTop: 8 }}>
              Emergency services in: {Math.max(0, Math.ceil((100 - heartAttackProgress) / 22))}s
            </div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header style={{ background: "linear-gradient(to right, #000066, #110055)", borderBottom: "3px solid #ffff00", padding: "8px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 18, fontWeight: "bold" }}>🛡️ GRANNY GUARD™ <span style={{ fontSize: 11, color: "#aaaaff" }}>Dashboard v2.0.1 (BETA)</span></div>
        <div style={{ display: "flex", gap: 14, alignItems: "center", fontSize: 12 }}>
          <div className="blink" style={{ color: "#00ff00" }}>🟢 AI ACTIVE</div>
          {profile && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {profile.photo ? (
                <img src={profile.photo} style={{ width: 32, height: 32, borderRadius: "50%", objectFit: "cover", border: "2px solid #ffff00" }} alt="Profile" />
              ) : (
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#330055", border: "2px solid #ffff00", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>👵</div>
              )}
              <span style={{ color: "#ffff00" }}>Welcome, {profile.name.split(" ")[0]}!!!</span>
            </div>
          )}
          <Link href="/"><button className="retro-btn" style={{ fontSize: 11 }}>🏠 Home</button></Link>
          <button className="retro-btn" style={{ fontSize: 11 }} onClick={() => { try { localStorage.removeItem("gg_profile"); } catch {} window.location.href = "/signup"; }}>Sign Out</button>
        </div>
      </header>

      {/* Marquee */}
      <div style={{ background: "#000", borderBottom: "2px solid #ff0000", padding: "2px 0", overflow: "hidden" }}>
        <span className="marquee-fast" style={{ color: "#ff4444", fontSize: 11, fontWeight: "bold" }}>
          🚨 AI MONITORING ACTIVE — Recording 24/7 — Uploading to our servers continuously — Your webcam feed is being watched by our team — Have a wonderful day!!!
        </span>
      </div>

      <main style={{ padding: "14px 18px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14 }}>

          {/* LEFT */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

            {/* Profile card (shown if logged in) */}
            {profile && (
              <div style={{ background: "linear-gradient(135deg, #110033, #000066)", border: "3px solid #ffff00", padding: 14, display: "flex", gap: 16, alignItems: "center" }}>
                <div style={{ flexShrink: 0 }}>
                  {profile.photo ? (
                    <img src={profile.photo} style={{ width: 80, height: 80, objectFit: "cover", border: "3px solid #ffff00" }} alt="Profile" />
                  ) : (
                    <div style={{ width: 80, height: 80, background: "#220044", border: "3px solid #ffff00", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44 }}>👵</div>
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 18, fontWeight: "bold", color: "#ffff00" }}>{profile.name}</div>
                  <div style={{ fontSize: 12, color: "#aaaaff", marginTop: 2 }}>{profile.email}</div>
                  <div style={{ display: "flex", gap: 12, marginTop: 6, fontSize: 11, color: "#88aaff" }}>
                    <span>📍 {profile.city}, {profile.state}</span>
                    <span>📞 {profile.phone}</span>
                    <span>📅 Member since {profile.joined}</span>
                  </div>
                  <div style={{ marginTop: 6, display: "flex", gap: 6 }}>
                    <span style={{ background: "#003300", border: "1px solid #00ff00", color: "#00ff00", fontSize: 10, padding: "2px 8px" }}>✅ VERIFIED</span>
                    <span className="rainbow-bg" style={{ color: "#000", fontSize: 10, padding: "2px 8px", fontWeight: "bold" }}>★ {profile.plan}</span>
                    <span style={{ background: "#330000", border: "1px solid #ff4444", color: "#ff8888", fontSize: 10, padding: "2px 8px" }}>🔒 SSN STORED</span>
                  </div>
                </div>
              </div>
            )}

            {/* Camera */}
            <div style={{ background: "#000", border: `3px solid ${emergency ? "#ff0000" : "#00ff00"}`, position: "relative" }} className={emergency ? "emergency-border" : ""}>
              <div style={{ background: "rgba(0,0,0,0.9)", padding: "4px 8px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #003300", fontSize: 11 }}>
                <span style={{ color: "#00ff00", fontWeight: "bold" }}>🎥 GRANNY CAM™ — LIVE FEED</span>
                <div style={{ display: "flex", gap: 12, fontSize: 10 }}>
                  {cameraOn && <span className="blink" style={{ color: "#ff4444" }}>● REC</span>}
                  <span style={{ color: "#88ff88" }}>UPLOADING ▲</span>
                  <span style={{ color: "#aaaaff" }}>1920×1080 H.264</span>
                </div>
              </div>

              {/* ── VIDEO ALWAYS IN DOM (fixes the ref issue) ── */}
              <div style={{ position: "relative", minHeight: 360 }}>
                <video
                  ref={videoRef}
                  style={{
                    width: "100%", height: 360,
                    objectFit: "cover", display: "block",
                    visibility: cameraOn && !cameraError && !cameraLoading ? "visible" : "hidden",
                    position: cameraOn && !cameraError && !cameraLoading ? "relative" : "absolute",
                  }}
                  muted playsInline
                />

                {/* Offline state */}
                {!cameraOn && !cameraLoading && (
                  <div style={{ position: "absolute", inset: 0, height: 360, background: "#0a0a14", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
                    <div style={{ fontSize: 80 }}>👵</div>
                    <div style={{ fontSize: 16, color: "#00ff00" }}>Camera Offline</div>
                    <button className="retro-btn retro-btn-green" onClick={startCamera} style={{ fontSize: 14, padding: "8px 24px" }}>
                      📷 Start Monitoring Grandma
                    </button>
                  </div>
                )}

                {/* Loading */}
                {cameraLoading && (
                  <div style={{ position: "absolute", inset: 0, height: 360, background: "#000", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
                    <div className="spin" style={{ fontSize: 48 }}>⚙️</div>
                    <div style={{ color: "#00ff00", fontSize: 14 }}>Initializing GrannyNet™ AI...</div>
                  </div>
                )}

                {/* Camera error — fake grandma feed */}
                {cameraOn && cameraError && (
                  <div style={{ position: "absolute", inset: 0, height: 360, background: "#080818", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ fontSize: 180, lineHeight: 1, filter: "brightness(0.9)" }}>👵</div>
                    {/* AI detection box */}
                    <div style={{ position: "absolute", top: "8%", left: "25%", width: "50%", height: "75%", border: "2px solid #00ff00", borderRadius: 3 }}>
                      <div style={{ position: "absolute", top: -18, left: 0, background: "#00ff00", color: "#000", fontSize: 9, padding: "2px 6px", fontWeight: "bold" }}>SUBJECT DETECTED — GRANNYNNET™ v4.2</div>
                      {/* Corner decorations */}
                      {[{top:"-1px",left:"-1px"},{top:"-1px",right:"-1px"},{bottom:"-1px",left:"-1px"},{bottom:"-1px",right:"-1px"}].map((pos,i) => (
                        <div key={i} style={{
                          position:"absolute", width:12, height:12, ...pos,
                          borderTop: i < 2 ? "3px solid #00ff00":"none",
                          borderBottom: i>=2 ? "3px solid #00ff00":"none",
                          borderLeft: i%2===0 ? "3px solid #00ff00":"none",
                          borderRight: i%2===1 ? "3px solid #00ff00":"none",
                        }} />
                      ))}
                    </div>
                    {/* Scanlines */}
                    <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(to bottom,transparent,transparent 2px,rgba(0,255,0,0.02) 2px,rgba(0,255,0,0.02) 4px)", pointerEvents: "none" }} />
                    {/* Timestamp */}
                    <div style={{ position: "absolute", bottom: 8, left: 10, color: "#00ff00", fontSize: 10 }}>{new Date().toLocaleString()} • CAM-01 • DEMO MODE</div>
                    <div className="blink" style={{ position: "absolute", top: 8, right: 10, background: "rgba(180,0,0,0.9)", color: "#fff", fontSize: 9, padding: "2px 6px" }}>● REC — UPLOADING</div>
                  </div>
                )}

                {/* Real camera AI overlay */}
                {cameraOn && !cameraError && !cameraLoading && (
                  <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                    <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(to bottom,transparent,transparent 2px,rgba(0,255,0,0.015) 2px,rgba(0,255,0,0.015) 4px)" }} />
                    <div style={{ position: "absolute", top: "15%", left: "30%", width: "40%", height: "55%", border: "2px solid #00ff00" }}>
                      <div style={{ position: "absolute", top: -17, left: 0, background: "#00ff00", color: "#000", fontSize: 9, padding: "1px 5px", fontWeight: "bold" }}>FACE DETECTED</div>
                    </div>
                    <div style={{ position: "absolute", bottom: 8, left: 10, color: "#00ff00", fontSize: 10 }}>{new Date().toLocaleString()} • CAM-01</div>
                    <div className="blink" style={{ position: "absolute", top: 8, right: 10, background: "rgba(180,0,0,0.9)", color: "#fff", fontSize: 9, padding: "2px 6px" }}>● REC — UPLOADING</div>
                  </div>
                )}
              </div>

              {/* Detections */}
              {cameraOn && detections.length > 0 && (
                <div style={{ padding: "5px 10px", display: "flex", flexWrap: "wrap", gap: 4, background: "rgba(0,0,0,0.9)", borderTop: "1px solid #003300" }}>
                  {detections.map((d, i) => (
                    <span key={i} style={{ background: "#002200", border: "1px solid #00aa00", color: "#00ff00", fontSize: 9, padding: "2px 6px" }}>{d}</span>
                  ))}
                </div>
              )}
            </div>

            {/* AI Log */}
            {cameraOn && (
              <div style={{ background: "#001100", border: "2px solid #00aa00", padding: 10 }}>
                <div style={{ color: "#00ff00", fontWeight: "bold", fontSize: 11, marginBottom: 5 }}>🤖 GRANNYNNET™ AI — Real-time Analysis Log</div>
                <div style={{ fontSize: 10, color: "#88ff88", lineHeight: 1.9, maxHeight: 130, overflowY: "auto" }}>
                  {aiLog.map((l, i) => <div key={i}>{l}</div>)}
                  {aiLog.length === 0 && <div className="blink">Initializing GrannyNet™ v4.2...</div>}
                </div>
              </div>
            )}

            {/* Demo trigger */}
            {cameraOn && !emergency && !showWarning && (
              <div style={{ background: "#1a0000", border: "2px solid #ff4444", padding: 12, textAlign: "center" }}>
                <div style={{ fontSize: 12, color: "#ffaaaa", marginBottom: 8 }}>
                  🎭 <strong>DEMO MODE</strong> — Click to simulate cardiac event detection
                </div>
                <button className="retro-btn retro-btn-red wiggle" style={{ fontSize: 14, padding: "8px 28px", fontWeight: "bold" }} onClick={triggerHeartAttack}>
                  💔 SIMULATE HEART ATTACK DETECTION
                </button>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

            {/* Vitals */}
            <div style={{ background: "#000d1a", border: `3px solid ${emergency ? "#ff0000" : "#0088ff"}` , padding: 14 }} className={emergency ? "emergency-border" : ""}>
              <div style={{ color: "#88aaff", fontWeight: "bold", fontSize: 12, marginBottom: 10, borderBottom: "1px solid #003366", paddingBottom: 5 }}>
                💓 VITAL SIGNS MONITOR {emergency && <span className="blink" style={{ color: "#ff4444" }}>— CRITICAL!!!</span>}
              </div>
              {[
                { label:"Heart Rate", val:`${heartRate} BPM`, bad: heartRate > 100 || heartRate < 50, icon:"❤️" },
                { label:"Blood Oxygen", val:`${oxygenLevel}%`, bad: oxygenLevel < 94, icon:"🫁" },
                { label:"Blood Pressure", val:`${bloodPressureSys}/${bloodPressureDia}`, bad: bloodPressureSys > 150, icon:"🩸" },
                { label:"Temperature", val:`${temperature}°F`, bad: temperature > 100, icon:"🌡️" },
                { label:"Stress Level", val:`${stressLevel}%`, bad: stressLevel > 70, icon:"😰" },
              ].map(v => (
                <div key={v.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: "1px solid #001133", fontSize: 12 }}>
                  <span style={{ color: "#aaaaff" }}>{v.icon} {v.label}</span>
                  <span style={{ color: v.bad ? "#ff4444" : "#00ff00", fontWeight: "bold" }} className={v.bad ? "blink" : ""}>
                    {v.val} {v.bad ? "⚠️" : ""}
                  </span>
                </div>
              ))}
              <div style={{ fontSize: 9, color: "#444", marginTop: 8, textAlign: "center" }}>* Estimated by facial AI. Accuracy: ±40%. Do not use for medical decisions.</div>
            </div>

            {/* Stats */}
            <div style={{ background: "#0a0a00", border: "2px solid #aaaa00", padding: 12 }}>
              <div style={{ color: "#ffff88", fontWeight: "bold", fontSize: 12, marginBottom: 8 }}>📊 YOUR ACCOUNT STATS</div>
              {[
                ["Days Monitored", `${Math.floor(Math.random()*365+1)}`],
                ["False Alarms Triggered", "847"],
                ["Actual Emergencies Prevented", "0"],
                ["Your Data Sold (records)", "2,847"],
                ["Bitcoin Earned (total)", "$0.003"],
                ["Our Ad Revenue from You", "$847.22"],
              ].map(([label, val]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: 11, padding: "4px 0", borderBottom: "1px solid #333" }}>
                  <span style={{ color: "#aaa" }}>{label}</span>
                  <span style={{ color: "#ffff00", fontWeight: "bold" }}>{val}</span>
                </div>
              ))}
            </div>

            {/* Data collection */}
            <div style={{ background: "#002200", border: "2px solid #005500", padding: 10, fontSize: 10, color: "#88aa88" }}>
              <div style={{ fontWeight: "bold", color: "#00ff00", marginBottom: 4, fontSize: 11 }}>🔒 CURRENTLY COLLECTING</div>
              <div style={{ lineHeight: 1.8 }}>
                ✅ Video feed (24/7 cloud upload)<br/>
                ✅ Audio (we lied, we collect this)<br/>
                ✅ Keyboard & mouse activity<br/>
                ✅ Browser history<br/>
                ✅ Location (precise GPS)<br/>
                ✅ Contact list<br/>
                ✅ Stored passwords<br/>
                ✅ Credit card autofill<br/>
                <span style={{ color: "#ffaa00" }}>+ 47 more data types</span>
              </div>
            </div>

            {/* Ad counter */}
            <div style={{ background: "#110011", border: "2px solid #aa00aa", padding: 10, textAlign: "center" }}>
              <div style={{ color: "#ff88ff", fontWeight: "bold", fontSize: 11 }}>💰 ADS SERVED THIS SESSION</div>
              <div className="rainbow" style={{ fontSize: 34, fontWeight: "bold", margin: "4px 0" }}>{adCounter}</div>
              <div style={{ fontSize: 10, color: "#888" }}>Revenue (ours): ${(adCounter * 0.003).toFixed(4)}</div>
            </div>

            {/* Emergency control */}
            <div style={{ background: "#110000", border: "2px solid #cc0000", padding: 12, textAlign: "center" }}>
              <div style={{ color: "#ff8888", fontWeight: "bold", fontSize: 12, marginBottom: 8 }}>🚨 EMERGENCY CONTROLS</div>
              {!cameraOn ? (
                <button className="retro-btn retro-btn-green" style={{ width: "100%", marginBottom: 8, padding: 6 }} onClick={startCamera}>
                  📷 Start Monitoring
                </button>
              ) : (
                <div className="blink" style={{ color: "#00ff00", fontSize: 11, marginBottom: 8, fontWeight: "bold" }}>● MONITORING ACTIVE</div>
              )}
              <button
                className="retro-btn retro-btn-red wiggle"
                style={{ width: "100%", fontWeight: "bold" }}
                onClick={triggerHeartAttack}
                disabled={!cameraOn || emergency || showWarning}
              >
                💔 TEST 911 CALL
              </button>
              <div style={{ fontSize: 10, color: "#888", marginTop: 6 }}>For demo. Don&apos;t actually call 911.</div>
            </div>
          </div>
        </div>
      </main>

      <footer style={{ background: "#000", borderTop: "2px solid #222", padding: "8px 20px", textAlign: "center", fontSize: 10, color: "#444", marginTop: 16 }}>
        🛡️ GRANNY GUARD™ v2.0.1 BETA • Not responsible for grandma deaths • All vitals are fake • 911 calls simulated • Your data is very real
      </footer>
    </div>
  );
}