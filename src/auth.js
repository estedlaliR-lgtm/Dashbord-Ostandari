export const AUTH_STORAGE_KEY = 'dashboardAuthState';
export const REFRESH_STORAGE_KEY = 'dashboardRefreshCount';
export const AUTHENTICATED_VALUE = 'authenticated';

export const clearDashboardAuth = () => {
  sessionStorage.removeItem(AUTH_STORAGE_KEY);
  sessionStorage.removeItem(REFRESH_STORAGE_KEY);
  sessionStorage.removeItem('loginPhone');
};

export const completeDashboardLogin = () => {
  sessionStorage.setItem(AUTH_STORAGE_KEY, AUTHENTICATED_VALUE);
  sessionStorage.setItem(REFRESH_STORAGE_KEY, '0');
};

const isDashboardPath = () => !window.location.pathname.startsWith('/login/');

const guardDashboardAccess = () => {
  if (!isDashboardPath()) return true;

  if (sessionStorage.getItem(AUTH_STORAGE_KEY) !== AUTHENTICATED_VALUE) {
    document.documentElement.style.visibility = 'hidden';
    window.location.replace('/login/');
    return false;
  }

  const navigation = performance.getEntriesByType('navigation')[0];
  if (navigation?.type === 'reload') {
    const refreshCount = Number(sessionStorage.getItem(REFRESH_STORAGE_KEY) || '0') + 1;
    if (refreshCount >= 2) {
      clearDashboardAuth();
      document.documentElement.style.visibility = 'hidden';
      window.location.replace('/login/');
      return false;
    }
    sessionStorage.setItem(REFRESH_STORAGE_KEY, String(refreshCount));
  }

  return true;
};

if (isDashboardPath()) guardDashboardAccess();

document.addEventListener('click', (event) => {
  const logoutLink = event.target.closest?.('.logout-link');
  if (!logoutLink) return;
  event.preventDefault();
  clearDashboardAuth();
  window.location.replace('/login/');
});
