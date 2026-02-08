"use client";

import Link from "next/link";
import { useRouter } from "next/navigation"; 
import { LogIn, Mail, Lock, ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const bgImage = "https://wallpapercave.com/wp/wp5609703.jpg";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="witcher-wrapper">
      {/* Background Layer */}
      <div className="bg-fixed" style={{ backgroundImage: `url(${bgImage})` }}></div>
      <div className="dark-overlay"></div>

      {/* Back Button */}
      <Link href="/" className="nav-back">
        <ArrowLeft size={18} /> BACK TO HOME
      </Link>

      {/* Main Container - This centers the card */}
      <main className="center-container">
        <div className="login-card-witcher">
          <div className="medallion">🐺</div>
          <h1 className="gold-title">IDENTIFY YOURSELF</h1>
          <p className="sub-text">ENTER THE GUILD TO TRACK YOUR BOUNTIES</p>

          <form className="auth-form" onSubmit={handleLogin}>
            <div className="input-box">
              <label><Mail size={14} /> REGISTERED EMAIL</label>
              <input type="email" placeholder="geralt@kaermorhen.com" required />
            </div>
            
            <div className="input-box">
              <label><Lock size={14} /> SECRET PHRASE</label>
              <input type="password" placeholder="••••••••" required />
            </div>

            <button type="submit" className="gold-btn">
              <LogIn size={20} /> ENTER THE VOID
            </button>
          </form>

          <p className="footer-link">
            New to the guild? <Link href="/signup" className="highlight">JOIN US</Link>
          </p>
        </div>
      </main>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&display=swap');

        .witcher-wrapper { 
          min-height: 100vh; 
          width: 100vw;
          position: relative; 
          overflow: hidden;
          background: #000;
        }

        /* Essential for Centering */
        .center-container {
          display: flex;
          align-items: center;    /* Vertical Center */
          justify-content: center; /* Horizontal Center */
          min-height: 90vh;
          width: 100%;
          position: relative;
          z-index: 10;
        }

        .bg-fixed { 
          position: absolute; 
          inset: 0; 
          background-size: cover; 
          background-position: center; 
          filter: brightness(1); 
          z-index: 0;
        }

        .dark-overlay { 
          position: absolute; 
          inset: 0; 
          background: radial-gradient(circle, transparent 20%, black 95%); 
          z-index: 1; 
        }

        .login-card-witcher { 
          background: rgba(15, 15, 15, 0.9); 
          border: 1px solid rgba(212, 175, 55, 0.4); 
          padding: 50px 40px; 
          width: 100%;
          max-width: 450px; 
          backdrop-filter: blur(15px); 
          text-align: center;
          box-shadow: 0 0 50px rgba(0,0,0,1);
          font-family: 'Cinzel', serif;
        }

        .medallion { font-size: 60px; margin-bottom: 20px; filter: drop-shadow(0 0 10px #d4af37); }
        .gold-title { color: #d4af37; letter-spacing: 5px; font-size: 1.8rem; margin: 0; }
        .sub-text { color: #888; font-size: 0.7rem; letter-spacing: 2px; margin: 15px 0 40px 0; }

        .auth-form { display: flex; flex-direction: column; gap: 25px; text-align: left; }
        .input-box { display: flex; flex-direction: column; gap: 8px; }
        .input-box label { color: #d4af37; font-size: 0.7rem; letter-spacing: 2px; display: flex; align-items: center; gap: 10px; }
        
        .input-box input { 
          background: rgba(0, 0, 0, 0.7); 
          border: 1px solid #444; 
          padding: 14px; 
          color: white; 
          outline: none;
          transition: 0.3s;
        }

        .input-box input:focus { border-color: #d4af37; }

        .gold-btn { 
          cursor: pointer; 
          padding: 16px; 
          background: #d4af37; 
          color: #000; 
          border: none; 
          font-weight: bold; 
          letter-spacing: 4px; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          gap: 12px;
          margin-top: 10px;
        }

        .nav-back { 
          position: absolute; 
          top: 40px; 
          left: 40px; 
          color: #d4af37; 
          text-decoration: none; 
          font-size: 0.8rem; 
          letter-spacing: 2px; 
          display: flex; 
          align-items: center; 
          gap: 10px; 
          z-index: 20;
        }

        .footer-link { margin-top: 30px; color: #555; font-size: 0.8rem; }
        .highlight { color: #d4af37; text-decoration: none; font-weight: bold; }
      `}</style>
    </div>
  );
}