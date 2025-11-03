import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';

const colors = ['#007bff', '#28a745', '#ffc107', 'rgba(220, 53, 69, 1)', '#6f42c1'];

export default function NoteEditor({ notes, setNotes, events, setEvents }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const isNew = id === 'new';
    const note = isNew ? null : notes.find(n => n.id === id);

    const [title, setTitle] = useState(note?.title || '');
    const [content, setContent] = useState(note?.content || '');
    const [tags, setTags] = useState((note?.tags || []).join(', ') || '');
    const [color, setColor] = useState(note?.color || colors[0]);
    const [linkedEvent, setLinkedEvent] = useState(note?.eventId || '');

    const saveNote = useCallback((silent = false) => {
        const newNote = {
            id: isNew ? Date.now().toString() : id,
            title: title || 'Untitled',
            content: content || '',
            tags: tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [],
            color,
            eventId: linkedEvent || null,
            createdAt: note?.createdAt || new Date().toISOString()
        };

        if (isNew) {
            setNotes([...notes, newNote]);
        } else {
            setNotes(notes.map(n => n.id === id ? newNote : n));
        }

        if (!silent) navigate('/');
    }, [isNew, id, title, content, tags, color, linkedEvent, note?.createdAt, setNotes, notes, navigate]);

    useEffect(() => {
        const autosave = setTimeout(() => {
            if (title || content) saveNote(true);
        }, 1000);
        return () => clearTimeout(autosave);
    }, [title, content, tags, color, saveNote]);

    const linkToNewEvent = () => {
        const eventTitle = prompt('Event Title:');
        if (eventTitle) {
            const newEvent = {
                id: Date.now().toString(),
                title: eventTitle,
                start: new Date(),
                end: new Date(),
                noteId: isNew ? null : id
            };
            setEvents([...events, newEvent]);
            setLinkedEvent(newEvent.id);
        }
    };

    return (
        <div className="flex" style={{ gap: '20px' }}>
            <div style={{ flex: 1 }}>
                <input
                    type="text"
                    placeholder="Note Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{ fontSize: '24px', fontWeight: 'bold', width: '100%' }}
                />
                <textarea
                    placeholder="Start writing... (Markdown supported)"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    style={{ width: '100%', height: '400px', marginTop: '16px', fontFamily: 'monospace' }}
                />
                <div style={{ marginTop: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <input
                        placeholder="Tags (comma separated)"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        style={{ flex: 1 }}
                    />
                    <div style={{ display: 'flex', gap: '6px' }}>
                        {colors.map(c => (
                            <div
                                key={c}
                                onClick={() => setColor(c)}
                                style={{
                                    width: '24px',
                                    height: '24px',
                                    background: c,
                                    borderRadius: '50%',
                                    cursor: 'pointer',
                                    border: color === c ? '3px solid #333' : '3px solid transparent'
                                }}
                            />
                        ))}
                    </div>
                </div>
                <div style={{ marginTop: '16px' }}>
                    <button onClick={() => saveNote()}>Save & Back</button>
                    <button onClick={linkToNewEvent} style={{ marginLeft: '8px' }}>
                        Link to New Event
                    </button>
                </div>
            </div>

            <div style={{ flex: 1, background: '#f8f9fa', padding: '20px', borderRadius: '12px' }}>
                <h3>Preview</h3>
                <div style={{ marginTop: '16px', lineHeight: '1.6' }}>
                    <ReactMarkdown>{content || '*Nothing to preview*'}</ReactMarkdown>
                </div>
            </div>
        </div>
    );
}