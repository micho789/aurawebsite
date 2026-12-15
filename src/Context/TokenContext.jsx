import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const TokenContext = createContext(null);
const USERS_KEY = "aura_users";
const SESSION_KEY = "aura_session";

const read = (storage, key, fallback) => {
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

/** Persists a per-user list in localStorage (cart, wishlist). Reloads whenever the user changes. */
export function useUserList(prefix) {
  const { user } = useToken();
  const email = user?.email;
  const [items, setItems] = useState([]);
  const loadedFor = useRef(null);

  useEffect(() => {
    setItems(email ? read(localStorage, `${prefix}_${email}`, []) : []);
    loadedFor.current = email || null;
  }, [email, prefix]);

  useEffect(() => {
    if (email && loadedFor.current === email) {
      localStorage.setItem(`${prefix}_${email}`, JSON.stringify(items));
    }
  }, [items, email, prefix]);

  return [items, setItems];
}

export function TokenProvider({ children }) {
  const [user, setUser] = useState(() => read(localStorage, SESSION_KEY, null) || read(sessionStorage, SESSION_KEY, null));

  const register = useCallback(({ name, email, password }) => {
    const users = read(localStorage, USERS_KEY, []);
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: "An account with this email already exists." };
    }
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, { name, email, password }]));
    return { ok: true };
  }, []);

  const login = useCallback(({ email, password, remember }) => {
    const users = read(localStorage, USERS_KEY, []);
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) return { ok: false, message: "Incorrect email or password." };
    const session = { name: found.name, email: found.email, token: `aura-${Date.now()}` };
    (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, JSON.stringify(session));
    setUser(session);
    return { ok: true, user: session };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  const resetPassword = useCallback((email) => {
    const users = read(localStorage, USERS_KEY, []);
    return users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), register, login, logout, resetPassword }),
    [user, register, login, logout, resetPassword]
  );
  return <TokenContext.Provider value={value}>{children}</TokenContext.Provider>;
}

export const useToken = () => {
  const ctx = useContext(TokenContext);
  if (!ctx) throw new Error("useToken must be used inside TokenProvider");
  return ctx;
};
