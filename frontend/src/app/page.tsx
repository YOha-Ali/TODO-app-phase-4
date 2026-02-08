import Link from 'next/link';

export default function LandingPage() {
  // Direct online image link for Witcher Theme
  const bgImage = "https://www.hdwallpapers.in/download/geralt_of_rivia_henry_cavill_4k_hd_the_witcher-HD.jpg";

  return (
    <div style={{
      backgroundColor: '#0a0a0a',
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Cinzel', serif" // Medieval style font
    }}>
      
      {/* BACKGROUND IMAGE LAYER */}
      <div style={{ 
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(1) contrast(1.2)'
      }}></div>

      {/* OVERLAY FOR DEPTH */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        background: 'radial-gradient(circle, transparent 20%, black 95%)'
      }}></div>

      {/* CONTENT BOX - Properly Centered */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        padding: '20px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        
        {/* Wolf Medallion Icon */}
        <div style={{ 
          fontSize: '80px', 
          marginBottom: '10px', 
          filter: 'drop-shadow(0 0 15px rgba(212, 175, 55, 0.6))' 
        }}>🐺</div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
          fontWeight: 'bold',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: '#d4af37',
          margin: '0 0 10px 0',
          textShadow: '4px 4px 8px rgba(0,0,0,0.9)'
        }}>
          Witcher Todo
        </h1>
        
        <p style={{
          fontSize: '1.3rem',
          fontWeight: 'bold',
          color: '#dfee0cff',
          letterSpacing: '0.2em',
          marginBottom: '60px',
          maxWidth: '80%'
        }}>
          "Track your bounties, slay your tasks."
        </p>

        {/* BUTTONS STACK */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '25px',
          width: '100%',
          alignItems: 'center'
        }}>
          
          <Link href="/login" style={{
            width: '280px',
            padding: '18px',
            border: '1px solid #d4af37',
            backgroundColor: 'rgba(20, 20, 20, 0.8)',
            color: '#d4af37',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '14px',
            textTransform: 'uppercase',
            letterSpacing: '5px',
            boxShadow: '0 10px 20px rgba(0,0,0,0.5)'
          }}>
            Login
          </Link>

          <Link href="/signup" style={{
            width: '280px',
            padding: '18px',
            border: '1px solid #7f1d1d',
            backgroundColor: 'rgba(45, 0, 0, 0.4)',
            color: '#fecaca',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '14px',
            textTransform: 'uppercase',
            letterSpacing: '5px',
            boxShadow: '0 10px 20px rgba(0,0,0,0.5)'
          }}>
            Register
          </Link>

        </div>

        {/* SYSTEM FOOTER */}
        <div style={{ marginTop: '100px', opacity: 0.4 }}>
          <p style={{ fontSize: '9px', letterSpacing: '8px', textTransform: 'uppercase' }}>
            Kaer Morhen Task Management
          </p>
        </div>

      </div>
    </div>
  );
}