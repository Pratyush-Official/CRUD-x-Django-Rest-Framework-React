import React from 'react';

const PRIORITY = {
  low:    { bg: 'var(--green-bg)',  text: 'var(--green-text)',  dot: 'var(--green)'  },
  medium: { bg: 'var(--yellow-bg)', text: 'var(--yellow-text)', dot: 'var(--yellow)' },
  high:   { bg: 'var(--red-bg)',    text: 'var(--red-text)',    dot: 'var(--red)'    },
};

const STATUS = {
  todo:        { bg: '#f0eeea', text: '#555',        label: 'To Do'       },
  in_progress: { bg: 'var(--accent-bg)', text: 'var(--accent-text)', label: 'In Progress' },
  done:        { bg: 'var(--green-bg)',  text: 'var(--green-text)',  label: 'Done'        },
};

export default function TaskCard({ task, onEdit, onDelete }) {
  const isOverdue = task.due_date && task.status !== 'done' && new Date(task.due_date) < new Date();
  const p = PRIORITY[task.priority] || PRIORITY.medium;
  const s = STATUS[task.status] || STATUS.todo;
  const isDone = task.status === 'done';

  return (
    <div style={styles.card} onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--shadow)'} onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--shadow-sm)'}>
      <div style={styles.cardTop}>
        <div style={styles.badges}>
          <span style={{ ...styles.badge, background: p.bg, color: p.text }}>
            <span style={{ ...styles.dot, background: p.dot }} />
            {task.priority}
          </span>
          <span style={{ ...styles.badge, background: s.bg, color: s.text }}>
            {s.label}
          </span>
        </div>
        <div style={styles.actions}>
          <button style={styles.iconBtn} onClick={() => onEdit(task)} title="Edit">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button style={{ ...styles.iconBtn, ...styles.iconBtnDanger }} onClick={() => onDelete(task.id)} title="Delete">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
          </button>
        </div>
      </div>

      <h3 style={{ ...styles.title, opacity: isDone ? 0.45 : 1, textDecoration: isDone ? 'line-through' : 'none' }}>
        {task.title}
      </h3>

      {task.description && (
        <p style={styles.desc}>{task.description}</p>
      )}

      {(task.due_date || task.created_at) && (
        <div style={styles.footer}>
          {task.due_date && (
            <span style={{ ...styles.meta, color: isOverdue ? 'var(--red)' : 'var(--text-dim)' }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight:4,verticalAlign:'middle'}}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              {isOverdue ? 'Overdue · ' : ''}{new Date(task.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          )}
          <span style={styles.meta}>
            {new Date(task.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: 'var(--surface)',
    border: '0.5px solid var(--border-strong)',
    borderRadius: 'var(--radius)',
    padding: '18px 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    boxShadow: 'var(--shadow-sm)',
    transition: 'box-shadow 0.2s ease, transform 0.15s ease',
    animation: 'scaleIn 0.2s ease',
  },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  badges: { display: 'flex', gap: 6, flexWrap: 'wrap' },
  badge: {
    display: 'inline-flex', alignItems: 'center', gap: 5,
    fontSize: 11, fontWeight: 600, letterSpacing: '0.03em',
    padding: '3px 9px', borderRadius: 'var(--radius-pill)',
  },
  dot: { width: 6, height: 6, borderRadius: '50%', flexShrink: 0 },
  actions: { display: 'flex', gap: 2, marginLeft: 8, flexShrink: 0 },
  iconBtn: {
    background: 'transparent', border: 'none',
    color: 'var(--text-dim)', padding: '5px 6px',
    borderRadius: 6, display: 'flex', alignItems: 'center',
    transition: 'color 0.15s, background 0.15s',
  },
  iconBtnDanger: {},
  title: {
    fontFamily: 'var(--font-body)',
    fontSize: 15, fontWeight: 600,
    color: 'var(--text)', lineHeight: 1.4,
  },
  desc: { fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.55 },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 },
  meta: { fontSize: 12, color: 'var(--text-dim)', display: 'inline-flex', alignItems: 'center' },
};
