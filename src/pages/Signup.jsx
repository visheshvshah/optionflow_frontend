import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signup as signupApi } from '../api/client';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('ERR: PASSWORDS_MISMATCH');
      return;
    }
    try {
      await signupApi(email, password);
      navigate('/login', { state: { message: 'ACCOUNT_CREATED. AWAITING_LOGIN.' } });
    } catch (err) {
      setError(err.response?.data?.detail || 'ERR: SIGNUP_FAILED');
    }
  };

  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '60px 20px' }}>
      <div className="card panel-accent" style={{ width: 'min(500px, 100%)', padding: 36, borderTopColor: 'var(--green)' }}>
        <h1 className="section-title" style={{ marginTop: 0, fontSize: '1.5rem', borderBottom: 'none', color: 'var(--green)' }}>&gt; SYS.AUTH_REGISTER <span className="cursor-blink"></span></h1>
        {error && <div className="text-red" style={{ marginBottom: 18 }}>[!] {error}</div>}
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 20 }}>
          <label>
            <span style={{ display: 'block', marginBottom: 8, color: 'var(--cyan)', textTransform: 'uppercase' }}>NEW_USR_EMAIL</span>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="USER@DOMAIN.COM" required style={{ width: '100%' }} />
          </label>
          <label>
            <span style={{ display: 'block', marginBottom: 8, color: 'var(--cyan)', textTransform: 'uppercase' }}>NEW_USR_PASSWORD</span>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="********" required style={{ width: '100%' }} />
          </label>
          <label>
            <span style={{ display: 'block', marginBottom: 8, color: 'var(--cyan)', textTransform: 'uppercase' }}>CONFIRM_PASSWORD</span>
            <input value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} type="password" placeholder="********" required style={{ width: '100%' }} />
          </label>
          <button className="button" type="submit" style={{ marginTop: 10, background: 'var(--green)', borderColor: 'var(--green)', color: '#000' }}>[ EXECUTE: REGISTER ]</button>
        </form>
        <p style={{ marginTop: 24, color: 'var(--muted)', textAlign: 'center' }}>
          EXISTING_USER? <Link to="/login" style={{ color: 'var(--blue)', textDecoration: 'underline' }}>INIT_LOGIN</Link>
        </p>
      </div>
    </main>
  );
};

export default Signup;