import { useState, useEffect } from 'react';

const EMPTY = {
  postId: '',
  jobProfile: '',
  jobDesc: '',
  reqExp: '',
  jobTechStack: '',
};

export default function JobFormModal({ existing, onClose, onSave }) {
  const isEdit = !!existing;
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (existing) {
      setForm({
        ...existing,
        jobTechStack: Array.isArray(existing.jobTechStack)
          ? existing.jobTechStack.join(', ')
          : existing.jobTechStack,
      });
    }
  }, [existing]);

  const validate = () => {
    const e = {};
    if (!form.postId || isNaN(Number(form.postId))) e.postId = 'Valid numeric ID required';
    if (!form.jobProfile.trim()) e.jobProfile = 'Job profile is required';
    if (!form.jobDesc.trim()) e.jobDesc = 'Description is required';
    if (form.reqExp === '' || isNaN(Number(form.reqExp))) e.reqExp = 'Valid experience required';
    if (!form.jobTechStack.trim()) e.jobTechStack = 'At least one technology required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const payload = {
        postId: Number(form.postId),
        jobProfile: form.jobProfile.trim(),
        jobDesc: form.jobDesc.trim(),
        reqExp: Number(form.reqExp),
        jobTechStack: form.jobTechStack
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      await onSave(payload);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <h2 className="modal-title" id="modal-title">
            {isEdit ? '✏️ Edit Job Post' : '➕ Add New Job'}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="postId">Post ID</label>
                <input
                  id="postId"
                  name="postId"
                  type="number"
                  className="form-input"
                  placeholder="e.g. 101"
                  value={form.postId}
                  onChange={handleChange}
                  disabled={isEdit}
                />
                {errors.postId && <span style={{ color: 'var(--danger)', fontSize: '0.78rem' }}>{errors.postId}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reqExp">Experience (yrs)</label>
                <input
                  id="reqExp"
                  name="reqExp"
                  type="number"
                  min="0"
                  className="form-input"
                  placeholder="e.g. 2"
                  value={form.reqExp}
                  onChange={handleChange}
                />
                {errors.reqExp && <span style={{ color: 'var(--danger)', fontSize: '0.78rem' }}>{errors.reqExp}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="jobProfile">Job Profile</label>
              <input
                id="jobProfile"
                name="jobProfile"
                type="text"
                className="form-input"
                placeholder="e.g. Full Stack Developer"
                value={form.jobProfile}
                onChange={handleChange}
              />
              {errors.jobProfile && <span style={{ color: 'var(--danger)', fontSize: '0.78rem' }}>{errors.jobProfile}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="jobDesc">Description</label>
              <textarea
                id="jobDesc"
                name="jobDesc"
                className="form-textarea"
                placeholder="Describe the role and responsibilities…"
                value={form.jobDesc}
                onChange={handleChange}
              />
              {errors.jobDesc && <span style={{ color: 'var(--danger)', fontSize: '0.78rem' }}>{errors.jobDesc}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="jobTechStack">Tech Stack</label>
              <input
                id="jobTechStack"
                name="jobTechStack"
                type="text"
                className="form-input"
                placeholder="Java, Spring Boot, React, MySQL"
                value={form.jobTechStack}
                onChange={handleChange}
              />
              <span className="form-hint">Comma-separated list of technologies</span>
              {errors.jobTechStack && <span style={{ color: 'var(--danger)', fontSize: '0.78rem' }}>{errors.jobTechStack}</span>}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving…' : isEdit ? '💾 Update Job' : '🚀 Post Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
