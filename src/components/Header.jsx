import { Link } from 'react-router-dom';  // ← FIXED: Correct package

export default function Header({ user, onLogout }) {
    return (
        <header style={{
            background: 'white',
            padding: '16px 20px',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <h2 style={{ color: '#007bff' }}>NoteSync</h2>
                <nav>
                    <Link to="/" style={{ marginRight: '16px', textDecoration: 'none', color: '#333' }}>Notes</Link>
                    <Link to="/calendar" style={{ marginRight: '16px', textDecoration: 'none', color: '#333' }}>Calendar</Link>
                    <Link to="/stats" style={{ textDecoration: 'none', color: '#333' }}>Stats</Link>
                </nav>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '14px', color: '#666' }}>{user.email}</span>
                <button onClick={onLogout} style={{ fontSize: '14px', padding: '6px 12px' }}>Logout</button>
            </div>
        </header>
    );
}