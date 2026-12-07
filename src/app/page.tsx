
"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { PageTitle, Card, Badge } from "@/components/ui";
import { useApp } from "@/context/app-context";
import {
  Moon,
  Sun,
  Bell,
  UserRound,
  Check,
  ShieldCheck,
  KeyRound,
} from "lucide-react";

export default function SettingsPage() {
  const {
    user,
    dark,
    toggleTheme,
    notifications,
    setNotifications,
    updateUsername,
    changePassword,
  } = useApp();

  const [username, setUsername] = useState(user?.name || "");
  const [usernameMessage, setUsernameMessage] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  useEffect(() => {
    setUsername(user?.name || "");
  }, [user?.name]);

  const handleUsername = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim()) {
      setUsernameMessage("Username cannot be empty.");
      return;
    }

    updateUsername(username);
    setUsernameMessage("Username updated successfully!");
  };

  const handlePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMessage("");
    setPasswordSuccess(false);

    if (newPassword.length < 6) {
      setPasswordMessage("Your new password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage("The new passwords do not match.");
      return;
    }

    if (!changePassword(currentPassword, newPassword)) {
      setPasswordMessage("Your current password is incorrect.");
      return;
    }

    setPasswordSuccess(true);
    setPasswordMessage("Password changed successfully!");

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <AppShell>
      <PageTitle
        title="Settings"
        subtitle="Manage your profile, security, notifications and appearance."
      />

      <div className="grid max-w-4xl gap-6">
        {/* Profile */}
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950">
              <UserRound size={20} />
            </div>
            <div>
              <h2 className="font-bold">Profile information</h2>
              <p className="text-xs muted">Your account details</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold muted">
                Username
              </label>
              <input className="field" value={user?.name || ""} readOnly />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold muted">
                Email address
              </label>
              <input className="field" value={user?.email || ""} readOnly />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold muted">
                Role
              </label>
              <input className="field" value={user?.role || ""} readOnly />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold muted">
                Account status
              </label>
              <div className="pt-2">
                <Badge tone="green">Active</Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Change username */}
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600 dark:bg-violet-950">
              <UserRound size={20} />
            </div>
            <div>
              <h2 className="font-bold">Change username</h2>
              <p className="text-xs muted">
                Update the name displayed across your workspace.
              </p>
            </div>
          </div>

          <form onSubmit={handleUsername} className="mt-5 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                New username
              </label>
              <input
                className="field"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setUsernameMessage("");
                }}
                placeholder="Enter your username"
                maxLength={40}
                required
              />
            </div>

            <button className="btn-primary" type="submit">
              Save username
            </button>

            {usernameMessage && (
              <p className="text-sm text-indigo-600">{usernameMessage}</p>
            )}
          </form>
        </Card>

        {/* Change password */}
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600 dark:bg-emerald-950">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h2 className="font-bold">Account security</h2>
              <p className="text-xs muted">
                Change your account password.
              </p>
            </div>
          </div>

          <form onSubmit={handlePassword} className="mt-5 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Current password
              </label>
              <input
                className="field"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                New password
              </label>
              <input
                className="field"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 6 characters"
                minLength={6}
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Confirm new password
              </label>
              <input
                className="field"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Enter the new password again"
                minLength={6}
                required
              />
            </div>

            <button className="btn-primary" type="submit">
              <KeyRound size={17} />
              Update password
            </button>

            {passwordMessage && (
              <p
                className={`text-sm ${
                  passwordSuccess ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {passwordMessage}
              </p>
            )}
          </form>
        </Card>

        {/* Notifications */}
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600 dark:bg-amber-950">
              <Bell size={20} />
            </div>
            <div>
              <h2 className="font-bold">Notifications</h2>
              <p className="text-xs muted">
                Choose how you receive updates
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">Email notifications</p>
              <p className="mt-1 text-xs muted">
                Receive updates about deals and tasks.
              </p>
            </div>

            <button
              onClick={() => setNotifications(!notifications)}
              className={`relative h-7 w-12 rounded-full transition ${
                notifications
                  ? "bg-indigo-600"
                  : "bg-slate-300 dark:bg-slate-700"
              }`}
              aria-label="Toggle notifications"
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
                  notifications ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
        </Card>

        {/* Appearance */}
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-50 p-3 text-violet-600 dark:bg-violet-950">
              {dark ? <Moon size={20} /> : <Sun size={20} />}
            </div>
            <div>
              <h2 className="font-bold">Appearance</h2>
              <p className="text-xs muted">
                Customize the look of your workspace
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              onClick={() => dark && toggleTheme()}
              className={`flex items-center justify-between rounded-xl border p-4 text-left ${
                !dark
                  ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30"
                  : "border-slate-200 dark:border-slate-700"
              }`}
            >
              <span>
                <Sun size={18} className="mb-2 text-amber-500" />
                <b className="block text-sm">Light mode</b>
                <small className="muted">Clean and bright</small>
              </span>
              {!dark && <Check className="text-indigo-600" />}
            </button>

            <button
              onClick={() => !dark && toggleTheme()}
              className={`flex items-center justify-between rounded-xl border p-4 text-left ${
                dark
                  ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30"
                  : "border-slate-200 dark:border-slate-700"
              }`}
            >
              <span>
                <Moon size={18} className="mb-2 text-indigo-500" />
                <b className="block text-sm">Dark mode</b>
                <small className="muted">Easy on the eyes</small>
              </span>
              {dark && <Check className="text-indigo-600" />}
            </button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
