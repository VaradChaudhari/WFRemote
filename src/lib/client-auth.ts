type AuthChannelMessage =
  | { type: 'hello'; tabId: string; instanceId: string }
  | { type: 'ack'; tabId: string; targetInstanceId: string };

const TAB_ID_KEY = 'wfremote.tab-id';
const TOKEN_KEY = 'wfremote.token';
const USER_KEY = 'wfremote.user';
const CHANNEL_NAME = 'wfremote-tab-sync';

let initPromise: Promise<void> | null = null;
let channel: BroadcastChannel | null = null;
let currentTabId: string | null = null;
let currentInstanceId: string | null = null;
let pendingAckTarget: string | null = null;
let pendingResolve: (() => void) | null = null;
let isTabIsolationReady = false;

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function emitAuthChange() {
  window.dispatchEvent(new Event('auth-change'));
}

function clearStoredAuth() {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
}

function clearSessionStoragePreservingTabId(nextTabId?: string) {
  const tabId = nextTabId ?? sessionStorage.getItem(TAB_ID_KEY) ?? null;
  sessionStorage.clear();
  if (tabId) {
    sessionStorage.setItem(TAB_ID_KEY, tabId);
  }
}

function ensureChannel() {
  if (channel || typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') {
    return;
  }

  channel = new BroadcastChannel(CHANNEL_NAME);
  channel.addEventListener('message', (event: MessageEvent<AuthChannelMessage>) => {
    const message = event.data;

    if (
      message.type === 'hello' &&
      currentTabId &&
      currentInstanceId &&
      message.tabId === currentTabId &&
      message.instanceId !== currentInstanceId
    ) {
      channel?.postMessage({
        type: 'ack',
        tabId: currentTabId,
        targetInstanceId: message.instanceId,
      });
      return;
    }

    if (
      message.type === 'ack' &&
      currentTabId &&
      currentInstanceId &&
      message.tabId === currentTabId &&
      message.targetInstanceId === currentInstanceId &&
      pendingAckTarget === currentInstanceId
    ) {
      // A second live tab exists with the same sessionStorage snapshot (duplicate tab / window.open clone).
      // Create a new tab id and clear all session storage so this context is isolated.
      currentTabId = createId();
      clearSessionStoragePreservingTabId(currentTabId);
      isTabIsolationReady = true;
      emitAuthChange();
      pendingAckTarget = null;
      pendingResolve?.();
      pendingResolve = null;
    }
  });
}

export function initializeTabSessionIsolation() {
  if (typeof window === 'undefined') {
    return Promise.resolve();
  }

  if (initPromise) {
    return initPromise;
  }

  currentTabId = sessionStorage.getItem(TAB_ID_KEY) || createId();
  sessionStorage.setItem(TAB_ID_KEY, currentTabId);
  currentInstanceId = createId();
  ensureChannel();

  if (!channel || !currentTabId || !currentInstanceId) {
    isTabIsolationReady = true;
    initPromise = Promise.resolve();
    return initPromise;
  }

  initPromise = new Promise<void>((resolve) => {
    pendingAckTarget = currentInstanceId;
    pendingResolve = resolve;

    channel?.postMessage({
      type: 'hello',
      tabId: currentTabId,
      instanceId: currentInstanceId,
    });

    window.setTimeout(() => {
      if (pendingAckTarget === currentInstanceId) {
        pendingAckTarget = null;
        pendingResolve = null;
        isTabIsolationReady = true;
        emitAuthChange();
        resolve();
      }
    }, 80);
  });

  return initPromise;
}

export function hasTabSessionIsolationReady() {
  return isTabIsolationReady;
}

export function getStoredToken() {
  if (typeof window === 'undefined') {
    return null;
  }

  if (!isTabIsolationReady) {
    return null;
  }

  return sessionStorage.getItem(TOKEN_KEY);
}

export function getStoredUser<T>() {
  if (typeof window === 'undefined') {
    return null as T | null;
  }

  if (!isTabIsolationReady) {
    return null as T | null;
  }

  const raw = sessionStorage.getItem(USER_KEY);
  if (!raw) {
    return null as T | null;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return null as T | null;
  }
}

export function setStoredAuth(token: string, user: unknown) {
  if (typeof window === 'undefined') {
    return;
  }

  if (!isTabIsolationReady) {
    // Avoid writing auth into a tab before isolation logic decides whether this context is a duplicate.
    return;
  }

  sessionStorage.setItem(TOKEN_KEY, token);
  sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  emitAuthChange();
}

export function clearStoredAuthForTab() {
  if (typeof window === 'undefined') {
    return;
  }

  clearStoredAuth();
  emitAuthChange();
}

export function clearSessionStorageForTab() {
  if (typeof window === 'undefined') {
    return;
  }

  // Requirement: clear sessionStorage completely on logout, while keeping tab isolation working.
  const nextTabId = sessionStorage.getItem(TAB_ID_KEY) || createId();
  clearSessionStoragePreservingTabId(nextTabId);
  emitAuthChange();
}
