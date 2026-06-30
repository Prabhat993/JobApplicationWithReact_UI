const BASE = '/api';

const defaultHeaders = { 'Content-Type': 'application/json' };

export async function fetchAllJobs() {
  // The Spring controller produces XML for /jobs. We override via Accept header.
  const res = await fetch(`${BASE}/jobs`, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Failed to fetch jobs: ${res.status}`);
  return res.json();
}

export async function addJob(jobPost) {
  const res = await fetch(`${BASE}/jobs`, {
    method: 'POST',
    headers: defaultHeaders,
    body: JSON.stringify(jobPost),
  });
  if (!res.ok) throw new Error(`Failed to add job: ${res.status}`);
}

export async function updateJob(jobPost) {
  const res = await fetch(`${BASE}/jobs`, {
    method: 'PUT',
    headers: defaultHeaders,
    body: JSON.stringify(jobPost),
  });
  if (!res.ok) throw new Error(`Failed to update job: ${res.status}`);
  return res.json();
}

export async function deleteJob(id) {
  const res = await fetch(`${BASE}/jobs/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`Failed to delete job: ${res.status}`);
  return res.text();
}

export async function loadSampleJobs() {
  const res = await fetch(`${BASE}/load`);
  if (!res.ok) throw new Error(`Failed to load sample data: ${res.status}`);
  return res.text();
}

export async function searchJobs(keyword) {
  const res = await fetch(`${BASE}/jobs/keyword/${encodeURIComponent(keyword)}`, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Search failed: ${res.status}`);
  return res.json();
}
