import { BookOpenCheck, LayoutDashboard, Users, LogOut, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
export default function Sidebar({ open, onClose }) {
  const { user, users, setUserId } = useApp();
  return <><div className={`sidebar-overlay ${open ? 'show' : ''}`} onClick={onClose}/><aside className={`sidebar ${open ? 'open' : ''}`}>
    <div className="brand"><div className="brand-mark"><BookOpenCheck size={21}/></div><span>join<span className="brand-accent">eazy</span></span><button className="mobile-close" onClick={onClose}><X size={19}/></button></div>
    <div className="workspace-label">WORKSPACE</div><div className="nav-item active"><LayoutDashboard size={18}/><span>Overview</span></div><div className="nav-item"><BookOpenCheck size={18}/><span>{user.role === 'admin' ? 'Assignments' : 'My assignments'}</span><span className="nav-count">{user.role === 'admin' ? '04' : '03'}</span></div>{user.role === 'admin' && <div className="nav-item"><Users size={18}/><span>Students</span></div>}
    <div className="sidebar-bottom"><div className="workspace-label">DEMO ACCOUNT</div><label className="switch-label" htmlFor="role-select">Switch user</label><select id="role-select" className="user-switch" value={user.id} onChange={e => {setUserId(e.target.value); onClose?.();}}>{users.map(u => <option key={u.id} value={u.id}>{u.name} · {u.role}</option>)}</select><div className="profile"><div className="avatar">{user.initials}</div><div className="profile-info"><strong>{user.name}</strong><span>{user.role === 'admin' ? 'Administrator' : 'Student'}</span></div><LogOut size={17} className="muted-icon"/></div></div>
  </aside></>;
}