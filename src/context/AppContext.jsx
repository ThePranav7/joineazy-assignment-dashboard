import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { initialAssignments, users } from '../data/seed';
const AppContext = createContext(null);
const read = (key, fallback) => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch { return fallback; } };
export function AppProvider({ children }) {
  const [userId, setUserId] = useState(() => read('joineazy-user', 'student-1'));
  const [assignments, setAssignments] = useState(() => read('joineazy-assignments', initialAssignments));
  const [dark, setDark] = useState(() => read('joineazy-dark', false));
  const user = users.find(u => u.id === userId) || users[2];
  useEffect(() => localStorage.setItem('joineazy-user', JSON.stringify(userId)), [userId]);
  useEffect(() => localStorage.setItem('joineazy-assignments', JSON.stringify(assignments)), [assignments]);
  useEffect(() => localStorage.setItem('joineazy-dark', JSON.stringify(dark)), [dark]);
  const value = useMemo(() => ({ users, user, setUserId, assignments, setAssignments, dark, setDark }), [user, assignments, dark]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export const useApp = () => useContext(AppContext);