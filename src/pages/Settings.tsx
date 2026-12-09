import { useState } from 'react';
import { Check, Copy, Link2, LogOut, ShieldCheck, Users, Wallet } from 'lucide-react';
import type { FamilyData } from '../hooks/useFamilyData';
import { Panel } from '../components/ui';

type Family = {
  family_id: string;
  family_name: string;
  invite_code: string;
  role: string;
};

export function SettingsPage({
  data,
  email,
  onSignOut,
  family,
  families = [],
  onSwitchFamily,
}: {
  data: FamilyData;
  email?: string;
  onSignOut: () => void;
  family?: Family;
  families?: Family[];
  onSwitchFamily?: (id: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  const inviteLink = family
    ? `${window.location.origin}${window.location.pathname}?join=${family.invite_code}`
    : '';

  const copyInvite = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
    } catch {
      window.prompt('Copy this invite link:', inviteLink);
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Panel title="Family settings" subtitle="Manage your shared household workspace.">
      {family && (
        <div className="setting-row">
          <div className="setting-icon">
            <Link2 />
          </div>
          <div>
            <b>{family.family_name}</b>
            <p>
              {family.role === 'owner' ? 'You own this family' : 'Shared family'} · Invite
              code <b className="invite-code">{family.invite_code}</b>
            </p>
          </div>
          <button className="secondary" onClick={copyInvite}>
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? 'Copied' : 'Invite link'}
          </button>
        </div>
      )}
      {families.length > 1 && (
        <div className="setting-row">
          <div className="setting-icon">
            <Users />
          </div>
          <div>
            <b>Your families</b>
            <p>Switch which shared workspace you're viewing.</p>
          </div>
          <select
            className="family-select"
            value={family?.family_id || ''}
            onChange={(e) => onSwitchFamily?.(e.target.value)}
          >
            {families.map((f) => (
              <option key={f.family_id} value={f.family_id}>
                {f.family_name}
                {f.role === 'owner' ? ' (owner)' : ''}
              </option>
            ))}
          </select>
        </div>
      )}
      <div className="setting-row">
        <div className="setting-icon">
          <Users />
        </div>
        <div>
          <b>Family members</b>
          <p>Share the invite link — anyone who opens it joins this family and sees the same data.</p>
        </div>
      </div>
      <div className="setting-row">
        <div className="setting-icon">
          <Wallet />
        </div>
        <div>
          <b>Currency</b>
          <p>Sri Lankan Rupee (LKR)</p>
        </div>
        <span className="tag">LKR</span>
      </div>
      <div className="setting-row">
        <div className="setting-icon">
          <ShieldCheck />
        </div>
        <div>
          <b>Privacy and security</b>
          <p>Family records are protected by database access policies.</p>
        </div>
      </div>
      {!data.demo && (
        <div className="setting-row">
          <div className="setting-icon">
            <LogOut />
          </div>
          <div>
            <b>Signed in as</b>
            <p>{email}</p>
          </div>
          <button className="secondary danger-text" onClick={onSignOut}>
            Sign out
          </button>
        </div>
      )}
      {data.demo && (
        <p className="muted pad">
          You're viewing demo data. Connect Supabase (see SETUP.md) to save real
          family finances.
        </p>
      )}
    </Panel>
  );
}
