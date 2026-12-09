import { useState } from 'react';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { Brand } from './Sidebar';

export function AuthCard({
  mode,
  setMode,
  email,
  setEmail,
  password,
  setPassword,
  familyName,
  setFamilyName,
  memberName,
  setMemberName,
  error,
  notice,
  onSubmit,
}: {
  mode: 'signin' | 'signup';
  setMode: (m: 'signin' | 'signup') => void;
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  familyName: string;
  setFamilyName: (v: string) => void;
  memberName: string;
  setMemberName: (v: string) => void;
  error: string;
  notice: string;
  onSubmit: () => void;
}) {
  const [showPw, setShowPw] = useState(false);

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <Brand />
        <div className="auth-heading">
          <h1>{mode === 'signin' ? 'Welcome back' : 'Create your family account'}</h1>
          <p>One shared space for your household finances.</p>
        </div>
        {mode === 'signup' && (
          <>
            <label>Your name</label>
            <input
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              placeholder="Your name"
            />
            <label>Family name</label>
            <input
              value={familyName}
              onChange={(e) => setFamilyName(e.target.value)}
              placeholder="Our Family"
            />
          </>
        )}
        <label>Email address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        <label>Password</label>
        <div className="password-wrap">
          <input
            type={showPw ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
            onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
          />
          <button
            type="button"
            className="pw-toggle"
            onClick={() => setShowPw(!showPw)}
            aria-label={showPw ? 'Hide password' : 'Show password'}
          >
            {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
        {error && <div className="alert">{error}</div>}
        {notice && <div className="success">{notice}</div>}
        <button className="primary full" onClick={onSubmit}>
          {mode === 'signin' ? 'Sign in' : 'Create account'}
        </button>
        <p className="switch-auth">
          {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}>
            {mode === 'signin' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
        <div className="secure-note">
          <ShieldCheck size={16} /> Your financial data is private to your family.
        </div>
      </div>
    </div>
  );
}
