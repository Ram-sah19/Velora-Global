const API_BASE = process.env.NODE_ENV === 'production'
  ? '/api'
  : (process.env.REACT_APP_API_URL || 'http://localhost:5000/api');

async function request(endpoint, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  let res;
  try {
    res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      signal: options.signal || controller.signal,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    });
  } finally {
    clearTimeout(timeout);
  }

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const error = new Error(errorData.error || errorData.message || `HTTP error! status: ${res.status}`);
    // Callers must tell a 503 (saved, but the server's own mail failed) from a rejection.
    error.status = res.status;
    throw error;
  }

  // Several endpoints answer DELETE with an empty 200/204 body.
  const text = await res.text();
  if (!text) return { message: 'Operation completed' };
  return JSON.parse(text);
}

export const api = {
  // Health
  getHealth: () => request('/health'),

  // Public navigation
  getNavigation: () => request('/navigation'),
  updateNavigation: (items, pages, collegeCollaborationEnabled) => request('/navigation', { method: 'PUT', body: JSON.stringify({ items, pages, collegeCollaborationEnabled }) }),

  // Authentication & Users
  getUsers: () => request('/users'),
  getFounders: () => request('/users/founders'),
  registerStudent: (data) => request('/users/register-student', { method: 'POST', body: JSON.stringify(data) }),
  registerClient: (data) => request('/users/register-client', { method: 'POST', body: JSON.stringify(data) }),
  registerAdmin: (data) => request('/users/register-admin', { method: 'POST', body: JSON.stringify(data) }),
  loginUser: (email, password) => request('/users/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  verifyLoginOtp: (email, otpCode) => request('/users/verify-login-otp', { method: 'POST', body: JSON.stringify({ email, otpCode }) }),
  getCurrentUser: () => request('/users/me'),
  logoutUser: () => request('/users/logout', { method: 'POST' }),
  deleteUser: (id) => request(`/users/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  verifyOtp: (email, otpCode) => request('/users/verify-otp', { method: 'POST', body: JSON.stringify({ email, otpCode }) }),
  resendOtp: (email) => request('/users/resend-otp', { method: 'POST', body: JSON.stringify({ email }) }),
  sendPhoneOtp: (phone, countryCode, name) => request('/users/send-phone-otp', { method: 'POST', body: JSON.stringify({ phone, countryCode, name }) }),
  verifyPhoneOtp: (phone, countryCode, otpCode) => request('/users/verify-phone-otp', { method: 'POST', body: JSON.stringify({ phone, countryCode, otpCode }) }),

  // Programs
  getPrograms: (domain = '', search = '') => request(`/programs?domain=${encodeURIComponent(domain)}&search=${encodeURIComponent(search)}`),
  getProgramById: (id) => request(`/programs/${id}`),
  createProgram: (data) => request('/programs', { method: 'POST', body: JSON.stringify(data) }),

  // Applications & Enrollments
  getApplications: (studentId = '', status = '', studentEmail = '') => request(`/applications?studentId=${encodeURIComponent(studentId)}&status=${encodeURIComponent(status)}&studentEmail=${encodeURIComponent(studentEmail)}`),
  submitApplication: (data) => request('/applications', { method: 'POST', body: JSON.stringify(data) }),
  updateApplicationStatus: (id, status, approvedBy = 'Super Admin') => request(`/applications/${id}/status`, { method: 'PUT', body: JSON.stringify({ status, approvedBy }) }),
  updateApplication: (id, data) => request(`/applications/${encodeURIComponent(id)}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteApplication: (id) => request(`/applications/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  // Tasks & Submissions
  getTasks: (studentId = '', applicationId = '') => request(`/tasks?studentId=${encodeURIComponent(studentId)}&applicationId=${encodeURIComponent(applicationId)}`),
  assignTask: (data) => request('/tasks/assign', { method: 'POST', body: JSON.stringify(data) }),
  submitTask: (taskId, submissionData) => request(`/tasks/${taskId}/submit`, { method: 'PUT', body: JSON.stringify(submissionData) }),

  // Evaluations
  getEvaluations: () => request('/evaluations'),
  evaluateTask: (data) => request('/evaluations', { method: 'POST', body: JSON.stringify(data) }),

  // Certificates
  getCertificates: (studentId = '') => request(`/certificates?studentId=${encodeURIComponent(studentId)}`),
  verifyCertificate: (certId) => request(`/certificates/verify/${encodeURIComponent(certId)}`),
  createCertificate: (data) => request('/certificates', { method: 'POST', body: JSON.stringify(data) }),

  // Client Inquiries
  submitClientInquiry: (data) => request('/client-inquiries', { method: 'POST', body: JSON.stringify(data) }),

  // Stats
  getStats: () => request('/stats'),

  // Password Reset & Email Verification
  forgotPassword: (email) => request('/users/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),
  resetPassword: (token, newPassword) => request('/users/reset-password', { method: 'POST', body: JSON.stringify({ token, newPassword }) }),
  verifyEmail: (token) => request('/users/verify-email', { method: 'POST', body: JSON.stringify({ token }) }),
  resendVerification: (email) => request('/users/resend-verification', { method: 'POST', body: JSON.stringify({ email }) })
};
