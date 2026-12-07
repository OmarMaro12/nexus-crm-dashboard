
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { Task, User } from "@/lib/types";
import { initialTasks } from "@/lib/data";

type Role = "Admin" | "Customer";

type AppContextType = {
  user: User | null;
  login: (email: string, password: string, role: Role) => boolean;
  logout: () => void;
  updateUsername: (name: string) => void;
  changePassword: (currentPassword: string, newPassword: string) => boolean;
  dark: boolean;
  toggleTheme: () => void;
  tasks: Task[];
  updateTask: (id: string, status: Task["status"]) => void;
  addTask: (task: Task) => void;
  notifications: boolean;
  setNotifications: (v: boolean) => void;
};

const Context = createContext<AppContextType | null>(null);

const accountKey = (email: string, role: Role) =>
  `${role.toLowerCase()}:${email.toLowerCase()}`;

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [dark, setDark] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("nexus-user");
      if (savedUser) setUser(JSON.parse(savedUser));

      setDark(localStorage.getItem("nexus-theme") === "dark");

      const savedTasks = localStorage.getItem("nexus-tasks");
      if (savedTasks) setTasks(JSON.parse(savedTasks));

      const savedNotifications = localStorage.getItem("nexus-notifications");
      if (savedNotifications !== null) {
        setNotifications(savedNotifications === "true");
      }
    } catch {
      console.error("Could not load saved Nexus data.");
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("nexus-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    localStorage.setItem("nexus-notifications", String(notifications));
  }, [notifications]);

  const login = (email: string, password: string, role: Role): boolean => {
    const key = accountKey(email, role);

    const passwords = JSON.parse(
      localStorage.getItem("nexus-passwords") || "{}"
    ) as Record<string, string>;

    // First login: save the password entered for this demo account.
    if (passwords[key] === undefined) {
      passwords[key] = password;
      localStorage.setItem("nexus-passwords", JSON.stringify(passwords));
    } else if (passwords[key] !== password) {
      return false;
    }

    const profiles = JSON.parse(
      localStorage.getItem("nexus-profiles") || "{}"
    ) as Record<string, string>;

    const defaultName =
      role === "Admin"
        ? "Jordan Taylor"
        : (email.split("@")[0] || "Customer")
            .replace(/[._]/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());

    const nextUser: User = {
      name: profiles[key] || defaultName,
      email,
      role,
    };

    setUser(nextUser);
    localStorage.setItem("nexus-user", JSON.stringify(nextUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("nexus-user");
  };

  const updateUsername = (name: string) => {
    if (!user || !name.trim()) return;

    const updatedUser = { ...user, name: name.trim() };
    const key = accountKey(user.email, user.role);

    const profiles = JSON.parse(
      localStorage.getItem("nexus-profiles") || "{}"
    ) as Record<string, string>;

    profiles[key] = name.trim();

    localStorage.setItem("nexus-profiles", JSON.stringify(profiles));
    localStorage.setItem("nexus-user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const changePassword = (
    currentPassword: string,
    newPassword: string
  ): boolean => {
    if (!user) return false;

    const key = accountKey(user.email, user.role);

    const passwords = JSON.parse(
      localStorage.getItem("nexus-passwords") || "{}"
    ) as Record<string, string>;

    if (passwords[key] !== currentPassword) return false;

    passwords[key] = newPassword;
    localStorage.setItem("nexus-passwords", JSON.stringify(passwords));

    return true;
  };

  const updateTask = (id: string, status: Task["status"]) => {
    setTasks((old) => {
      const next = old.map((task) =>
        task.id === id ? { ...task, status } : task
      );
      localStorage.setItem("nexus-tasks", JSON.stringify(next));
      return next;
    });
  };

  const addTask = (task: Task) => {
    setTasks((old) => {
      const next = [task, ...old];
      localStorage.setItem("nexus-tasks", JSON.stringify(next));
      return next;
    });
  };

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      updateUsername,
      changePassword,
      dark,
      toggleTheme: () => setDark((v) => !v),
      tasks,
      updateTask,
      addTask,
      notifications,
      setNotifications,
    }),
    [user, dark, tasks, notifications]
  );

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useApp() {
  const value = useContext(Context);
  if (!value) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return value;
}
