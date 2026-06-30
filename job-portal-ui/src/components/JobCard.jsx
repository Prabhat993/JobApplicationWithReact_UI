const PROFILE_ICONS = {
  java: '☕',
  python: '🐍',
  devops: '⚙️',
  frontend: '🎨',
  full: '🔗',
  data: '📊',
  mobile: '📱',
  cloud: '☁️',
  default: '💼',
};

function getIcon(profile = '') {
  const p = profile.toLowerCase();
  for (const [key, icon] of Object.entries(PROFILE_ICONS)) {
    if (p.includes(key)) return icon;
  }
  return PROFILE_ICONS.default;
}

function getInitials(profile = '') {
  return profile
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export default function JobCard({ job, onEdit, onDelete }) {
  const icon = getIcon(job.jobProfile);

  return (
    <article className="job-card" aria-label={`Job posting: ${job.jobProfile}`}>
      <div className="card-header">
        <div className="card-avatar" title={job.jobProfile}>
          <span className="card-avatar-text">{getInitials(job.jobProfile)}</span>
        </div>
        <div className="card-meta">
          <div className="card-id">#{job.postId}</div>
          <h3 className="card-title">{icon} {job.jobProfile}</h3>
        </div>
        <div className="card-actions">
          <button
            className="btn-icon"
            title="Edit job"
            aria-label={`Edit ${job.jobProfile}`}
            onClick={() => onEdit(job)}
          >
            ✏️
          </button>
          <button
            className="btn-icon"
            title="Delete job"
            aria-label={`Delete ${job.jobProfile}`}
            onClick={() => onDelete(job)}
            style={{ '--hover-bg': 'rgba(239,68,68,0.15)' }}
          >
            🗑️
          </button>
        </div>
      </div>

      <p className="card-desc">{job.jobDesc}</p>

      <div className="card-footer">
        <div className="exp-badge">
          🕐 {job.reqExp} yr{job.reqExp !== 1 ? 's' : ''} exp
        </div>
        <div className="tech-stack">
          {(job.jobTechStack || []).slice(0, 4).map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
          {(job.jobTechStack || []).length > 4 && (
            <span className="tech-tag">+{(job.jobTechStack || []).length - 4}</span>
          )}
        </div>
      </div>
    </article>
  );
}
