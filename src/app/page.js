import Link from 'next/link';

export default function Home() {
  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '0 20px'
    }}>
      <div className="glass-panel" style={{ padding: '60px', maxWidth: '800px', width: '100%' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '24px', background: 'linear-gradient(to right, #fff, #aaa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Broadcast Yourself.
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
          A premium, personal video management platform. Upload, organize, and watch your favorite moments in a stunning glassmorphism interface.
        </p>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <Link href="/login" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
            Get Started
          </Link>
          <Link href="/dashboard" className="btn btn-ghost" style={{ padding: '16px 32px', fontSize: '1.1rem', border: '1px solid var(--glass-border)' }}>
            Go to Dashboard
          </Link>
        </div>
      </div>

      <div style={{ marginTop: '60px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px', width: '100%', maxWidth: '1000px' }}>
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '16px' }}>🚀</div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '8px' }}>Fast Uploads</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Instantly upload and manage your video library.</p>
        </div>
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '16px' }}>✨</div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '8px' }}>Premium Design</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Experience a beautiful, modern glassmorphism interface.</p>
        </div>
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '16px' }}>🔒</div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '8px' }}>Private & Secure</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Your videos are stored locally and secure.</p>
        </div>
      </div>
    </div>
  );
}
