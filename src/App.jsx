import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';  // ← FIXED: Correct package

// COMPONENTS
import Login from './components/Login';
import Header from './components/Header';
import NotesList from './components/NotesList';
import NoteEditor from './components/NoteEditor';
import CalendarView from './components/CalendarView';
import StatsDashboard from './components/StatsDashboard';

function App() {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('notesync_user');
    const savedNotes = localStorage.getItem('notesync_notes');
    const savedEvents = localStorage.getItem('notesync_events');

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedNotes) setNotes(JSON.parse(savedNotes));
    if (savedEvents) setEvents(JSON.parse(savedEvents));
  }, []);

  useEffect(() => {
    if (notes.length > 0) localStorage.setItem('notesync_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    if (events.length > 0) localStorage.setItem('notesync_events', JSON.stringify(events));
  }, [events]);

  const login = (email) => {
    const newUser = { email, role: 'user' };
    setUser(newUser);
    localStorage.setItem('notesync_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('notesync_user');
  };

  if (!user) {
    return <Login onLogin={login} />;
  }

  return (
    <div className="container">
      <Header user={user} onLogout={logout} />
      <div className="flex" style={{ marginTop: '20px' }}>
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<NotesList notes={notes} setNotes={setNotes} />} />
            <Route path="/note/:id" element={<NoteEditor notes={notes} setNotes={setNotes} events={events} setEvents={setEvents} />} />
            <Route path="/calendar" element={<CalendarView events={events} setEvents={setEvents} notes={notes} />} />
            <Route path="/stats" element={<StatsDashboard notes={notes} events={events} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;