import { useState, useEffect, useCallback } from 'react';
import { fetchAllJobs, addJob, updateJob, deleteJob, loadSampleJobs, searchJobs } from './api';
import JobCard from './components/JobCard';
import JobFormModal from './components/JobFormModal';
import ConfirmModal from './components/ConfirmModal';
import { useToast, ToastContainer } from './components/Toast';

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export default function App() {
  const [jobs, setJobs]               = useState([]);
  const [loading, setLoading]         = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [formModal, setFormModal]     = useState(null);   // null | 'add' | jobPost (edit)
  const [deleteTarget, setDeleteTarget] = useState(null); // null | jobPost
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [filter, setFilter]           = useState('all');
  const { toasts, toast }             = useToast();

  const debouncedSearch = useDebounce(searchQuery, 400);

  /* ---------- Fetch all jobs ---------- */
  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAllJobs();
      setJobs(data);
    } catch {
      toast.error('Could not connect to the server. Is Spring Boot running?');
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadJobs(); }, [loadJobs]);

  /* ---------- Debounced search ---------- */
  useEffect(() => {
    if (!debouncedSearch.trim()) {
      loadJobs();
      return;
    }
    (async () => {
      setLoading(true);
      try {
        const data = await searchJobs(debouncedSearch.trim());
        setJobs(data);
      } catch {
        toast.error('Search failed. Please try again.');
      } finally {
        setLoading(false);
      }
    })();
  }, [debouncedSearch]);

  /* ---------- Add / Update ---------- */
  const handleSave = async (payload) => {
    try {
      if (formModal === 'add') {
        await addJob(payload);
        toast.success(`"${payload.jobProfile}" posted successfully! 🎉`);
      } else {
        await updateJob(payload);
        toast.success(`"${payload.jobProfile}" updated! ✨`);
      }
      setFormModal(null);
      await loadJobs();
    } catch (err) {
      toast.error(err.message || 'Something went wrong.');
    }
  };

  /* ---------- Delete ---------- */
  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await deleteJob(deleteTarget.postId);
      toast.success(`"${deleteTarget.jobProfile}" deleted.`);
      setDeleteTarget(null);
      await loadJobs();
    } catch (err) {
      toast.error(err.message || 'Delete failed.');
    } finally {
      setDeleteLoading(false);
    }
  };

  /* ---------- Load sample data ---------- */
  const handleLoadSample = async () => {
    setLoadingData(true);
    try {
      await loadSampleJobs();
      toast.success('Sample jobs loaded! 🚀');
      await loadJobs();
    } catch {
      toast.error('Failed to load sample data.');
    } finally {
      setLoadingData(false);
    }
  };

  /* ---------- Derived state ---------- */
  const allTechs = [...new Set(jobs.flatMap((j) => j.jobTechStack || []))];

  const displayedJobs = filter === 'all'
    ? jobs
    : jobs.filter((j) => (j.jobTechStack || []).includes(filter));

  const techFilters = ['all', ...allTechs.slice(0, 8)];

  /* ---------- Render ---------- */
  return (
    <div className="layout">
      {/* ── Navbar ── */}
      <header className="navbar">
        <a className="navbar-brand" href="/" aria-label="JobBoard home">
          <div className="brand-icon" aria-hidden="true">💼</div>
          <span className="brand-name">JobBoard</span>
        </a>
        <nav className="navbar-actions">
          <button
            id="btn-load-sample"
            className="btn btn-ghost btn-sm"
            onClick={handleLoadSample}
            disabled={loadingData}
            title="Load 5 sample job posts from the server"
          >
            {loadingData ? '⏳ Loading…' : '⚡ Load Samples'}
          </button>
          <button
            id="btn-add-job"
            className="btn btn-primary btn-sm"
            onClick={() => setFormModal('add')}
          >
            + Post a Job
          </button>
        </nav>
      </header>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-badge" aria-label="Powered by Spring Boot">
          <span>🌱</span> Powered by Spring Boot REST API
        </div>
        <h1 className="hero-title">
          Find Your Next <span>Dream Role</span>
        </h1>
        <p className="hero-subtitle">
          Browse, search, and manage job opportunities — all connected live to your Spring Boot backend.
        </p>

        {/* Search */}
        <div className="search-bar-wrapper" role="search">
          <div className="search-bar">
            <span className="search-icon" aria-hidden="true">🔍</span>
            <input
              id="search-input"
              type="search"
              placeholder="Search by profile or description…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search job postings"
            />
            {searchQuery && (
              <button
                className="btn-icon"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                style={{ fontSize: '0.75rem', padding: '4px 8px' }}
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      {!loading && jobs.length > 0 && (
        <div className="stats-bar" aria-label="Job board statistics">
          <div className="stat-item">
            <div className="stat-value">{jobs.length}</div>
            <div className="stat-label">Total Jobs</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{allTechs.length}</div>
            <div className="stat-label">Technologies</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">
              {Math.min(...jobs.map((j) => j.reqExp))}–{Math.max(...jobs.map((j) => j.reqExp))}
            </div>
            <div className="stat-label">Exp Range (yrs)</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">
              {(jobs.reduce((s, j) => s + j.reqExp, 0) / jobs.length).toFixed(1)}
            </div>
            <div className="stat-label">Avg Exp (yrs)</div>
          </div>
        </div>
      )}

      {/* ── Main Content ── */}
      <main className="main-content" id="main-content">

        {/* Load-sample banner shown when no jobs exist */}
        {!loading && jobs.length === 0 && !searchQuery && (
          <div className="load-banner" role="status">
            <div className="load-banner-text">
              <span className="load-banner-icon">🌟</span>
              <span>
                <strong>No jobs yet!</strong> Click <em>Load Samples</em> to seed 5 sample job posts from the server,
                or use the <em>Post a Job</em> button to create your own.
              </span>
            </div>
            <button
              className="btn btn-primary btn-sm"
              onClick={handleLoadSample}
              disabled={loadingData}
            >
              {loadingData ? 'Loading…' : '⚡ Load Sample Data'}
            </button>
          </div>
        )}

        {/* Tech filter tabs */}
        {!loading && jobs.length > 0 && (
          <div className="filter-row" role="group" aria-label="Filter by technology">
            {techFilters.map((tech) => (
              <button
                key={tech}
                className={`filter-tab${filter === tech ? ' active' : ''}`}
                onClick={() => setFilter(tech)}
                aria-pressed={filter === tech}
              >
                {tech === 'all' ? '🗂 All Jobs' : tech}
              </button>
            ))}
          </div>
        )}

        {/* Section header */}
        <div className="section-header">
          <div>
            <h2 className="section-title">
              {searchQuery ? `Search results for "${searchQuery}"` : 'Job Listings'}
            </h2>
            <p className="section-subtitle">
              {displayedJobs.length} position{displayedJobs.length !== 1 ? 's' : ''} found
            </p>
          </div>
          {jobs.length > 0 && (
            <button className="btn btn-ghost btn-sm" onClick={loadJobs} title="Refresh">
              🔄 Refresh
            </button>
          )}
        </div>

        {/* Job Grid / States */}
        {loading ? (
          <div className="spinner-wrapper" role="status" aria-label="Loading jobs">
            <div className="spinner" />
            <p className="spinner-text">Fetching jobs from server…</p>
          </div>
        ) : displayedJobs.length === 0 ? (
          <div className="empty-state" role="status">
            <span className="empty-icon" aria-hidden="true">🔎</span>
            <h3 className="empty-title">
              {searchQuery ? 'No matching jobs found' : 'No jobs available'}
            </h3>
            <p className="empty-body">
              {searchQuery
                ? 'Try a different keyword or clear the search.'
                : 'Post a new job or load sample data to get started.'}
            </p>
          </div>
        ) : (
          <div className="job-grid" role="list" aria-label="Job listings">
            {displayedJobs.map((job, i) => (
              <div role="listitem" key={job.postId} style={{ animationDelay: `${i * 50}ms` }}>
                <JobCard
                  job={job}
                  onEdit={(j) => setFormModal(j)}
                  onDelete={(j) => setDeleteTarget(j)}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        <p>
          JobBoard UI • Connected to{' '}
          <a href="http://localhost:8080" target="_blank" rel="noreferrer">
            localhost:8080
          </a>{' '}
          • Built with React + Spring Boot
        </p>
      </footer>

      {/* ── Modals ── */}
      {formModal !== null && (
        <JobFormModal
          existing={formModal === 'add' ? null : formModal}
          onClose={() => setFormModal(null)}
          onSave={handleSave}
        />
      )}

      {deleteTarget && (
        <ConfirmModal
          title="Delete Job Post"
          message={`Are you sure you want to delete "${deleteTarget.jobProfile}" (#${deleteTarget.postId})? This action cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={deleteLoading}
        />
      )}

      {/* ── Toasts ── */}
      <ToastContainer toasts={toasts} />
    </div>
  );
}
