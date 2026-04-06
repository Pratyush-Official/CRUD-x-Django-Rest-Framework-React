import React, { useState, useEffect, useCallback } from 'react';
import { taskAPI } from './api';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';

const style = document.createElement('style');
style.textContent = `
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
  @keyframes slideUp { from { opacity:0;transform:translateY(10px) } to { opacity:1;transform:translateY(0) } }
  @keyframes scaleIn { from { opacity:0;transform:scale(0.97) } to { opacity:1;transform:scale(1) } }
  .icon-btn:hover { background: var(--surface2) !important; color: var(--text) !important; }
  .danger-btn:hover { background: var(--red-bg) !important; color: var(--red) !important; }
  .cancel-btn:hover { background: var(--surface2) !important; }
  .submit-btn:hover { opacity: 0.88 !important; }
  .create-btn:hover { opacity: 0.9 !important; }
  .filter-select:focus, .search-input:focus { border-color: var(--accent) !important; box-shadow: 0 0 0 3px rgba(91,79,232,0.1) !important; }
  input:focus, textarea:focus, select:focus { border-color: var(--accent) !important; box-shadow: 0 0 0 3px rgba(91,79,232,0.1) !important; }
`;
document.head.appendChild(style);

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [toast, setToast] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (filterStatus) params.status = filterStatus;
      if (filterPriority) params.priority = filterPriority;
      const res = await taskAPI.list(params);
      setTasks(res.data.results || res.data);
    } catch {
      showToast('Failed to load tasks', 'error');
    } finally {
      setLoading(false);
    }
  }, [search, filterStatus, filterPriority]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await taskAPI.stats();
      setStats(res.data);
    } catch {}
  }, []);

  useEffect(() => { fetchTasks(); fetchStats(); }, [fetchTasks, fetchStats]);

  const handleCreate = () => { setEditingTask(null); setShowModal(true); };
  const handleEdit = (task) => { setEditingTask(task); setShowModal(true); };
  const handleCloseModal = () => { setShowModal(false); setEditingTask(null); };

  const handleSubmit = async (data) => {
    setFormLoading(true);
    try {
      if (editingTask) {
        await taskAPI.update(editingTask.id, data);
        showToast('Task updated');
      } else {
        await taskAPI.create(data);
        showToast('Task created');
      }
      handleCloseModal();
      fetchTasks();
      fetchStats();
    } catch {
      showToast('Something went wrong', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await taskAPI.delete(id);
      showToast('Task deleted');
      setDeleteConfirm(null);
      fetchTasks();
      fetchStats();
    } catch {
      showToast('Delete failed', 'error');
    }
  };

  const clearFilters = () => { setSearch(''); setFilterStatus(''); setFilterPriority(''); };
  const hasFilters = search || filterStatus || filterPriority;

  const statItems = [
    { label: 'Total', value: stats.total || 0, color: 'var(--text)' },
    { label: 'To do', value: stats.todo || 0, color: 'var(--text-muted)' },
    { label: 'In progress', value: stats.in_progress || 0, color: 'var(--accent)' },
    { label: 'Done', value: stats.done || 0, color: 'var(--green)' },
  ];

  return (
    <div style={s.root}>
      <header style={s.header}>
        <div style={s.headerInner}>
          <div style={s.brand}>
            <div style={s.brandMark} />
            <div>
              <h1 style={s.logo}>TaskFlow</h1>
            </div>
          </div>
          <button className="create-btn" onClick={handleCreate} style={s.createBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New task
          </button>
        </div>
      </header>

      <main style={s.main}>
        <div style={s.statsRow}>
          {statItems.map(item => (
            <div key={item.label} style={s.statCard}>
              <span style={{ ...s.statNum, color: item.color }}>{item.value}</span>
              <span style={s.statLabel}>{item.label}</span>
            </div>
          ))}
        </div>

        <div style={s.filtersRow}>
          <div style={s.searchWrap}>
            <svg style={s.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input
              className="search-input"
              style={s.searchInput}
              placeholder="Search tasks…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select className="filter-select" style={s.filterSelect} value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">All statuses</option>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
          <select className="filter-select" style={s.filterSelect} value={filterPriority} onChange={e => setFilterPriority(e.target.value)}>
            <option value="">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          {hasFilters && (
            <button onClick={clearFilters} style={s.clearBtn}>
              Clear filters
            </button>
          )}
        </div>

        {loading ? (
          <div style={s.center}>
            <div style={s.spinner} />
          </div>
        ) : tasks.length === 0 ? (
          <div style={s.empty}>
            <div style={s.emptyIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--text-dim)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            </div>
            <p style={s.emptyTitle}>{hasFilters ? 'No matching tasks' : 'No tasks yet'}</p>
            <p style={s.emptyText}>{hasFilters ? 'Try adjusting your filters.' : 'Create your first task to get started.'}</p>
            {!hasFilters && (
              <button className="create-btn" onClick={handleCreate} style={{ ...s.createBtn, marginTop: 16 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                New task
              </button>
            )}
          </div>
        ) : (
          <div style={s.grid}>
            {tasks.map(task => (
              <TaskCard key={task.id} task={task} onEdit={handleEdit} onDelete={id => setDeleteConfirm(id)} />
            ))}
          </div>
        )}
      </main>

      {showModal && (
        <div style={s.overlay} onClick={handleCloseModal}>
          <div style={s.modal} onClick={e => e.stopPropagation()}>
            <div style={s.modalHeader}>
              <h2 style={s.modalTitle}>{editingTask ? 'Edit task' : 'New task'}</h2>
              <button className="icon-btn" onClick={handleCloseModal} style={{ ...s.closeBtn }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <TaskForm initial={editingTask} onSubmit={handleSubmit} onCancel={handleCloseModal} loading={formLoading} />
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div style={s.overlay} onClick={() => setDeleteConfirm(null)}>
          <div style={{ ...s.modal, maxWidth: 380 }} onClick={e => e.stopPropagation()}>
            <div style={{ marginBottom: 8, display:'flex', alignItems:'center', gap:10 }}>
              <div style={s.warningIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinecap="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              </div>
              <h2 style={s.modalTitle}>Delete task?</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 24, marginLeft: 42 }}>This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="cancel-btn" onClick={() => setDeleteConfirm(null)} style={s.cancelBtn}>Cancel</button>
              <button className="danger-btn" onClick={() => handleDelete(deleteConfirm)} style={s.dangerBtn}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div style={{
          ...s.toast,
          background: toast.type === 'error' ? 'var(--red-bg)' : 'var(--green-bg)',
          color: toast.type === 'error' ? 'var(--red-text)' : 'var(--green-text)',
          borderColor: toast.type === 'error' ? 'var(--red)' : 'var(--green)',
        }}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}

const inputBase = {
  background: 'var(--surface)',
  border: '1px solid var(--border-strong)',
  borderRadius: 'var(--radius-sm)',
  color: 'var(--text)',
  padding: '9px 13px',
  fontSize: 14,
  outline: 'none',
  transition: 'border-color 0.15s, box-shadow 0.15s',
};

const s = {
  root: { minHeight: '100vh', background: 'var(--bg)' },

  header: {
    background: 'var(--surface)',
    borderBottom: '0.5px solid var(--border-strong)',
    position: 'sticky', top: 0, zIndex: 100,
  },
  headerInner: {
    maxWidth: 1140, margin: '0 auto', padding: '14px 24px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  },
  brand: { display: 'flex', alignItems: 'center', gap: 10 },
  brandMark: {
    width: 28, height: 28, borderRadius: 8,
    background: 'var(--accent)',
  },
  logo: {
    fontFamily: 'var(--font-display)',
    fontSize: 18, fontWeight: 800,
    color: 'var(--text)', letterSpacing: '-0.02em',
  },
  createBtn: {
    background: 'var(--accent)', border: 'none',
    borderRadius: 'var(--radius-sm)', color: '#fff',
    padding: '9px 16px', fontSize: 13, fontWeight: 600,
    display: 'flex', alignItems: 'center', gap: 7,
    transition: 'opacity 0.15s',
    cursor: 'pointer',
  },

  main: { maxWidth: 1140, margin: '0 auto', padding: '28px 24px' },

  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 10, marginBottom: 24,
  },
  statCard: {
    background: 'var(--surface)',
    border: '0.5px solid var(--border-strong)',
    borderRadius: 'var(--radius)',
    padding: '14px 18px',
    display: 'flex', flexDirection: 'column', gap: 4,
    boxShadow: 'var(--shadow-sm)',
  },
  statNum: { fontSize: 28, fontWeight: 700, fontFamily: 'var(--font-display)', lineHeight: 1 },
  statLabel: { fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 },

  filtersRow: { display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' },
  searchWrap: { position: 'relative', flex: 1, minWidth: 180 },
  searchIcon: { position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)', pointerEvents: 'none' },
  searchInput: { ...inputBase, width: '100%', paddingLeft: 34 },
  filterSelect: {
    ...inputBase,
    cursor: 'pointer',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 10px center',
    paddingRight: 32,
  },
  clearBtn: {
    background: 'transparent', border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-sm)', color: 'var(--text-muted)',
    padding: '9px 14px', fontSize: 13, cursor: 'pointer',
  },

  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 },

  center: { display: 'flex', justifyContent: 'center', padding: '80px 0' },
  spinner: {
    width: 28, height: 28,
    border: '2.5px solid var(--border)',
    borderTopColor: 'var(--accent)',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
  },

  empty: {
    textAlign: 'center', padding: '80px 0',
    display: 'flex', flexDirection: 'column', alignItems: 'center',
  },
  emptyIcon: {
    width: 64, height: 64, borderRadius: '50%',
    background: 'var(--surface)',
    border: '0.5px solid var(--border-strong)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: { fontSize: 16, fontWeight: 600, color: 'var(--text)', marginBottom: 6 },
  emptyText: { fontSize: 14, color: 'var(--text-muted)' },

  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.35)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 200,
    animation: 'fadeIn 0.15s ease',
    backdropFilter: 'blur(2px)',
  },
  modal: {
    background: 'var(--surface)',
    border: '0.5px solid var(--border-strong)',
    borderRadius: 'var(--radius)',
    padding: '24px 28px',
    width: '90%', maxWidth: 540,
    boxShadow: 'var(--shadow-lg)',
    animation: 'scaleIn 0.18s ease',
  },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 },
  modalTitle: { fontSize: 17, fontWeight: 700, color: 'var(--text)' },
  closeBtn: {
    background: 'transparent', border: 'none',
    color: 'var(--text-dim)', padding: '5px',
    borderRadius: 6, display: 'flex', alignItems: 'center',
    cursor: 'pointer', transition: 'background 0.15s, color 0.15s',
  },
  warningIcon: {
    width: 32, height: 32, borderRadius: 8,
    background: 'var(--red-bg)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  cancelBtn: {
    background: 'transparent', border: '1px solid var(--border-strong)',
    borderRadius: 'var(--radius-sm)', color: 'var(--text-muted)',
    padding: '8px 18px', fontSize: 14, fontWeight: 500, cursor: 'pointer',
    transition: 'background 0.15s',
  },
  dangerBtn: {
    background: 'var(--red-bg)', border: '1px solid var(--red)',
    borderRadius: 'var(--radius-sm)', color: 'var(--red-text)',
    padding: '8px 18px', fontSize: 14, fontWeight: 600, cursor: 'pointer',
    transition: 'background 0.15s',
  },

  toast: {
    position: 'fixed', bottom: 24, right: 24, zIndex: 300,
    borderRadius: 'var(--radius-sm)',
    padding: '11px 18px',
    fontSize: 13, fontWeight: 600,
    border: '1px solid',
    boxShadow: 'var(--shadow)',
    animation: 'slideUp 0.2s ease',
  },
};
