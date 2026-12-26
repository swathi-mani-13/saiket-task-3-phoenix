const TASKS_STORAGE_KEY = 'phoenix_tasks_v1';
const SETTINGS_STORAGE_KEY = 'phoenix_settings_v1';
const INTRO_SEEN_KEY = 'phoenix_intro_seen_session';

const VALID_STATUSES = new Set(['todo', 'in_progress', 'completed']);
const VALID_PRIORITIES = new Set(['Low', 'Medium', 'High']);

const DEFAULT_SETTINGS = {
  userName: 'Achiever',
  reducedMotion: false,
};

function isValidTask(item) {
  return (
    item &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    item.id.trim().length > 0 &&
    typeof item.title === 'string' &&
    item.title.trim().length > 0 &&
    VALID_STATUSES.has(item.status) &&
    VALID_PRIORITIES.has(item.priority)
  );
}

export function loadTasks() {
  try {
    const raw = window.localStorage.getItem(TASKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidTask).map((t) => ({
      ...t,
      description: typeof t.description === 'string' ? t.description : '',
      dueDate: typeof t.dueDate === 'string' ? t.dueDate : '',
      createdAt: typeof t.createdAt === 'string' ? t.createdAt : new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private mode errors gracefully
  }
}

export function loadSettings() {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_SETTINGS };
    return {
      userName:
        typeof parsed.userName === 'string' && parsed.userName.trim()
          ? parsed.userName.trim()
          : DEFAULT_SETTINGS.userName,
      reducedMotion: Boolean(parsed.reducedMotion),
    };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  try {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage errors gracefully
  }
}

export function hasSeenIntroThisSession() {
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) === 'true';
  } catch {
    return false;
  }
}

export function markIntroSeenThisSession() {
  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, 'true');
  } catch {
    // Ignore storage errors gracefully
  }
}
