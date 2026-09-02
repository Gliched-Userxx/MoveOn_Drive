// Simple local auth fallback using localStorage for development when backend is down
const STORAGE_KEY = 'moveon_local_users';

export function loadLocalUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveLocalUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

export function createLocalUser(payload) {
  const users = loadLocalUsers();
  const id = Date.now();
  const user = {
    id,
    fullName: payload.fullName || 'User',
    email: payload.email || '',
    phone: payload.phone || '',
    dateOfBirth: payload.dateOfBirth || null,
    address: payload.address || '',
    drivingLicense: payload.drivingLicense || '',
    governmentId: payload.governmentId || '',
    // store plain password only for dev fallback (not secure)
    password: payload.password || ''
  };
  users.push(user);
  saveLocalUsers(users);
  return user;
}

export function findLocalUser(identifier, password) {
  const users = loadLocalUsers();
  return users.find(u => (u.email === identifier || u.phone === identifier) && u.password === password) || null;
}
