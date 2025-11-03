export default function StatsDashboard({ notes, events }) {
    const totalNotes = notes.length;
    const totalEvents = events.length;
    const tags = notes.flatMap(n => n.tags || []);
    const uniqueTags = [...new Set(tags)];
    const avgNotesPerDay = totalNotes > 0 ? (totalNotes / 30).toFixed(1) : 0;

    return (
        <div>
            <h2>📊 NoteSync Statistics</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
                <div className="note-card">
                    <h3>Total Notes</h3>
                    <h1 style={{ color: '#007bff' }}>{totalNotes}</h1>
                </div>
                <div className="note-card">
                    <h3>Total Events</h3>
                    <h1 style={{ color: '#28a745' }}>{totalEvents}</h1>
                </div>
                <div className="note-card">
                    <h3>Unique Tags</h3>
                    <h1 style={{ color: '#ffc107' }}>{uniqueTags.length}</h1>
                </div>
                <div className="note-card">
                    <h3>Avg Notes/Day</h3>
                    <h1 style={{ color: '#6f42c1' }}>{avgNotesPerDay}</h1>
                </div>
            </div>
        </div>
    );
}