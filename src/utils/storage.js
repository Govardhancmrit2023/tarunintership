const STORAGE_KEYS = {
  PROFILE: 'jal_sanchay_profile',
  LOGS: 'jal_sanchay_logs',
  TOTAL_SAVED: 'jal_sanchay_total_saved'
};

export const getProfile = () => {
  const profile = localStorage.getItem(STORAGE_KEYS.PROFILE);
  return profile ? JSON.parse(profile) : { name: '', city: '', roofArea: 25, tankCapacity: 1000 };
};

export const setProfile = (profile) => {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
};

export const getLogs = () => {
  const logs = localStorage.getItem(STORAGE_KEYS.LOGS);
  return logs ? JSON.parse(logs) : [];
};

export const addLog = (log) => {
  const logs = getLogs();
  const newLogs = [log, ...logs];
  localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(newLogs));
  
  const total = getTotalSaved() + log.amount;
  localStorage.setItem(STORAGE_KEYS.TOTAL_SAVED, total.toString());
};

export const getTotalSaved = () => {
  const total = localStorage.getItem(STORAGE_KEYS.TOTAL_SAVED);
  return total ? parseFloat(total) : 0;
};

export const clearAll = () => {
  localStorage.clear();
};
