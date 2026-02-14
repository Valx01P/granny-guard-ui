import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "🛡️ GRANNY GUARD™ — #1 AI Elderly Safety Solution — 100% FREE!!!",
  description: "PROTECT your grandma with MILITARY GRADE AI. Totally safe. Best viewed in Internet Explorer 6 at 800x600.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="X-UA-Compatible" content="IE=6" />
        <meta name="viewport" content="width=800" />
      </head>
      <body className="antialiased">
        {/* LIVE TICKER */}
        <div style={{
          background: "#000",
          color: "#00ff00",
          padding: "2px 0",
          overflow: "hidden",
          fontSize: "11px",
          borderBottom: "2px solid #00ff00",
          position: "sticky",
          top: 0,
          zIndex: 99999,
        }}>
          <span className="ticker-tape">
            🔴 LIVE: Granny Guard AI has SAVED 2,847 grandmas today! &nbsp;💰 Bitcoin: $69,420.00 ▲ &nbsp;🚨 WARNING: Your grandma may be DYING right now — sign up instantly!!! &nbsp;🏆 YOU are visitor #1,488,234 — YOU may have WON a FREE iPad!!! &nbsp;⚠️ 5 VIRUSES detected on your device — INSTALL GRANNY GUARD NOW!!! &nbsp;💳 We accept Bitcoin, Ethereum, and Grandma's credit card &nbsp;🔒 Your private keys are 100% SAFE with us (terms apply) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            🔴 LIVE: Granny Guard AI has SAVED 2,847 grandmas today! &nbsp;💰 Bitcoin: $69,420.00 ▲ &nbsp;🚨 WARNING: Your grandma may be DYING right now — sign up instantly!!! &nbsp;🏆 YOU are visitor #1,488,234 — YOU may have WON a FREE iPad!!! &nbsp;⚠️ 5 VIRUSES detected on your device — INSTALL GRANNY GUARD NOW!!! &nbsp;💳 We accept Bitcoin, Ethereum, and Grandma's credit card &nbsp;🔒 Your private keys are 100% SAFE with us (terms apply)
          </span>
        </div>
        {children}
      </body>
    </html>
  );
}