import { useState } from 'react';
import { Link } from 'react-router-dom';  // ← FIXED: Correct package
import { format } from 'date-fns';
import ReactMarkdown from 'react-markdown';

export default function NotesList({ notes, setNotes }) {
    const [search, setSearch] = useState('');

    const filtered = notes.filter(note => {
        const titleMatch = note.title?.toLowerCase().includes(search.toLowerCase());
        const contentMatch = note.content?.toLowerCase().includes(search.toLowerCase());
        const tagsMatch = (note.tags || []).some(tag =>
            tag?.toLowerCase().includes(search.toLowerCase())
        );
        return titleMatch || contentMatch || tagsMatch;
    });

    const deleteNote = (id) => {
        setNotes(notes.filter(n => n.id !== id));
    };

    return (
        <div>
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
                <input
                    type="text"
                    placeholder="Search notes, tags..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ width: '300px' }}
                />
                <Link to="/note/new">
                    <button>+ New Note</button>
                </Link>
            </div>

            {notes.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                    <h3>No notes yet</h3>
                    <p>Create your first note to get started!</p>
                    <Link to="/note/new">
                        <button style={{ marginTop: '10px' }}>+ Create First Note</button>
                    </Link>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                    {filtered.map(note => (
                        <div
                            key={note.id}
                            className="note-card"
                            style={{ borderLeft: `5px solid ${note.color || '#007bff'}` }}
                        >
                            <h3 style={{ marginBottom: '8px' }}>{note.title}</h3>
                            <div style={{ fontSize: '14px', color: '#555', height: '60px', overflow: 'hidden' }}>
                                <ReactMarkdown>{String(note.content || '').substring(0, 100) + '...'}</ReactMarkdown>
                            </div>
                            <div style={{ marginTop: '12px', fontSize: '12px', color: '#888' }}>
                                {(note.tags || []).map((tag, i) => (
                                    <span key={i} className="tag">{tag}</span>
                                ))}
                            </div>
                            <div style={{ marginTop: '8px', fontSize: '12px', color: '#aaa' }}>
                                {format(new Date(note.createdAt), 'MMM d, yyyy')}
                            </div>
                            <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                                <Link to={`/note/${note.id}`}>
                                    <button style={{ fontSize: '12px', padding: '4px 8px' }}>Edit</button>
                                </Link>
                                <button
                                    onClick={() => deleteNote(note.id)}
                                    style={{ fontSize: '12px', padding: '4px 8px', background: '#dc3545' }}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}