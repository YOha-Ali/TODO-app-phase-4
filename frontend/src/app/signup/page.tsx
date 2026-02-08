"use client";

import Link from "next/link";
import { useRouter } from "next/navigation"; 
import { UserPlus, Mail, Lock, User, ArrowLeft } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const bgImage = "https://wallpapercave.com/wp/wp5609703.jpg";

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic: Redirect to dashboard after "registration"
    router.push("/dashboard");
  };

  return (
    <div className="witcher-wrapper">
      {/* Background with Dark Overlay */}
      <div className="bg-fixed" style={{ backgroundImage: `url(${bgImage})` }}></div>
      <div className="dark-overlay"></div>

      {/* Back Button */}
      <Link href="/" className="nav-back">
        <ArrowLeft size={18} /> BACK TO HOME
      </Link>

      {/* Centered Registration Card */}
      <main className="center-container">
        <div className="signup-card-witcher">
          <div className="medallion">🐺</div>
          <h1 className="gold-title">JOIN THE GUILD</h1>
          <p className="sub-text">CREATE YOUR ALIAS FOR THE BOUNTY BOARD</p>

          <form className="auth-form" onSubmit={handleRegister}>
            <div className="input-box">
              <label><User size={14} /> FULL NAME</label>
              <input type="text" placeholder="Geralt of Rivia" required />
            </div>

            <div className="input-box">
              <label><Mail size={14} /> EMAIL ADDRESS</label>
              <input type="email" placeholder="geralt@kaermorhen.com" required />
            </div>
            
            <div className="input-box">
              <label><Lock size={14} /> CHOOSE SECRET PHRASE</label>
              <input type="password" placeholder="••••••••" required />
            </div>

            <button type="submit" className="gold-btn">
              <UserPlus size={20} /> BECOME A WITCHER
            </button>
          </form>

          <p className="footer-link">
            Already a member? <Link href="/login" className="highlight">SIGN IN</Link>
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

        .center-container {
          display: flex;
          align-items: center;
          justify-content: center;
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
          background: radial-gradient(circle, transparent 10%, black 90%); 
          z-index: 1; 
        }

        .signup-card-witcher { 
          background: rgba(10, 10, 10, 0.9); 
          border: 1px solid rgba(212, 175, 55, 0.4); 
          padding: 40px; 
          width: 80%;
          max-width: 440px; 
          backdrop-filter: blur(20px); 
          text-align: center;
          box-shadow: 0 0 60px rgba(0,0,0,1);
          font-family: 'Cinzel', serif;
        }

        .medallion { font-size: 50px; margin-bottom: 15px; filter: drop-shadow(0 0 10px #d4af37); }
        .gold-title { color: #d4af37; letter-spacing: 5px; font-size: 1.8rem; margin: 0; }
        .sub-text { color: #888; font-size: 0.65rem; letter-spacing: 2px; margin: 10px 0 30px 0; text-transform: uppercase; }

        .auth-form { display: flex; flex-direction: column; gap: 20px; text-align: left; }
        .input-box { display: flex; flex-direction: column; gap: 6px; }
        .input-box label { color: #d4af37; font-size: 0.7rem; letter-spacing: 2px; display: flex; align-items: center; gap: 10px; opacity: 0.8; }
        
        .input-box input { 
          background: rgba(0, 0, 0, 0.8); 
          border: 1px solid #333; 
          padding: 12px; 
          color: white; 
          outline: none;
          transition: 0.3s;
          font-family: sans-serif;
        }

        .input-box input:focus { border-color: #d4af37; background: rgba(212, 175, 55, 0.05); }

        .gold-btn { 
          cursor: pointer; 
          padding: 15px; 
          background: #d4af37; 
          color: #000; 
          border: none; 
          font-weight: bold; 
          letter-spacing: 3px; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          gap: 12px;
          margin-top: 15px;
          transition: 0.4s;
        }

        .gold-btn:hover { background: #fff; transform: scale(1.02); }

        .nav-back { 
          position: absolute; 
          top: 30px; 
          left: 40px; 
          color: #d4af37; 
          text-decoration: none; 
          font-size: 0.7rem; 
          letter-spacing: 2px; 
          display: flex; 
          align-items: center; 
          gap: 8px; 
          z-index: 20;
          opacity: 0.7;
        }
        .nav-back:hover { opacity: 1; }

        .footer-link { margin-top: 25px; color: #555; font-size: 0.75rem; }
        .highlight { color: #d4af37; text-decoration: none; font-weight: bold; margin-left: 5px; }
      `}</style>
    </div>
  );
}