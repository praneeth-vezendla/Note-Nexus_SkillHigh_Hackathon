import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { format } from 'date-fns';

export default function CalendarView({ events, notes }) {
    const [date, setDate] = useState(new Date());
    const dayEvents = events.filter(e =>
        format(new Date(e.start), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    );

    return (
        <div className="flex" style={{ gap: '30px' }}>
            <div>
                <Calendar onChange={setDate} value={date} />
            </div>
            <div style={{ flex: 1 }}>
                <h3>Events on {format(date, 'MMMM d, yyyy')}</h3>
                {dayEvents.length === 0 ? (
                    <p>No events scheduled.</p>
                ) : (
                    <div>
                        {dayEvents.map(event => {
                            const linkedNote = notes.find(n => n.id === event.noteId);
                            return (
                                <div key={event.id} className="note-card" style={{ marginBottom: '12px' }}>
                                    <h4>{event.title}</h4>
                                    {linkedNote && (
                                        <p style={{ fontSize: '14px', color: '#007bff' }}>
                                            Linked Note: {linkedNote.title}
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}