import React, { useState, useEffect } from 'react';

const EMPTY = { title: '', description: '', priority: 'medium', status: 'todo', due_date: '' };

export default function TaskForm({ initial, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(initial ? {
      title: initial.title || '',
      description: initial.description || '',
      priority: initial.priority || 'medium',
      status: initial.status || 'todo',
      due_date: initial.due_date || '',
    } : EMPTY);
    setErrors({});
  }, [initial]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setErrors({ title: 'Title is required' }); return; }
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.field}>
        <label style={styles.label}>Title</label>
        <input
          style={{ ...styles.input, ...(errors.title ? { borderColor: 'var(--red)', background: 'var(--red-bg)' } : {}) }}
          value={form.title}
          onChange={e => set('title', e.target.value)}
          placeholder="What needs to be done?"
          autoFocus
        />
        {errors.title && <span style={styles.error}>{errors.title}</span>}
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Description <span style={styles.optional}>optional</span></label>
        <textarea
          style={styles.textarea}
          value={form.description}
          onChange={e => set('description', e.target.value)}
          placeholder="Add more details…"
          rows={3}
        />
      </div>

      <div style={styles.row}>
        <div style={styles.field}>
          <label style={styles.label}>Priority</label>
          <select style={styles.select} value={form.priority} onChange={e => set('priority', e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div style={styles.field}>
          <label style={styles.label}>Status</label>
          <select style={styles.select} value={form.status} onChange={e => set('status', e.target.value)}>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
        <div style={styles.field}>
          <label style={styles.label}>Due date <span style={styles.optional}>optional</span></label>
          <input type="date" style={styles.input} value={form.due_date} onChange={e => set('due_date', e.target.value)} />
        </div>
      </div>

      <div style={styles.divider} />

      <div style={styles.actions}>
        <button type="button" onClick={onCancel} style={styles.cancelBtn}>Cancel</button>
        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? 'Saving…' : initial ? 'Save changes' : 'Create task'}
        </button>
      </div>
    </form>
  );
}

const inputBase = {
  width: '100%',
  background: 'var(--bg)',
  border: '1px solid var(--border-strong)',
  borderRadius: 'var(--radius-sm)',
  color: 'var(--text)',
  padding: '9px 13px',
  fontSize: 14,
  outline: 'none',
  transition: 'border-color 0.15s, box-shadow 0.15s',
};

const styles = {
  form: { display: 'flex', flexDirection: 'column', gap: 18 },
  field: { display: 'flex', flexDirection: 'column', gap: 6, flex: 1 },
  row: { display: 'flex', gap: 12, flexWrap: 'wrap' },
  label: { fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.04em', textTransform: 'uppercase' },
  optional: { fontWeight: 400, textTransform: 'none', letterSpacing: 0, color: 'var(--text-dim)', marginLeft: 4 },
  input: { ...inputBase },
  textarea: { ...inputBase, resize: 'vertical', lineHeight: 1.5 },
  select: { ...inputBase, cursor: 'pointer', appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center', paddingRight: 30 },
  error: { fontSize: 12, color: 'var(--red)', marginTop: 2 },
  divider: { height: '0.5px', background: 'var(--border)', margin: '0 -4px' },
  actions: { display: 'flex', justifyContent: 'flex-end', gap: 10 },
  cancelBtn: {
    background: 'transparent', border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-sm)', color: 'var(--text-muted)',
    padding: '9px 18px', fontSize: 14, fontWeight: 500,
    transition: 'background 0.15s',
  },
  submitBtn: {
    background: 'var(--accent)', border: 'none',
    borderRadius: 'var(--radius-sm)', color: '#fff',
    padding: '9px 22px', fontSize: 14, fontWeight: 600,
    transition: 'opacity 0.15s',
  },
};
