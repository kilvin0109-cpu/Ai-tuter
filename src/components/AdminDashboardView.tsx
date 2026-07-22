import React, { useState } from 'react';
import { ShieldAlert, Users, BookOpen, Settings, BarChart3, CheckCircle, Shield } from 'lucide-react';
import { UserRole } from '../types';

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'suspended';
  joinedDate: string;
}

const INITIAL_USERS_LIST: UserRecord[] = [
  { id: '1', name: 'Alex Rivera', email: 'alex.rivera@student.edu', role: 'student', status: 'active', joinedDate: '2026-01-10' },
  { id: '2', name: 'Prof. Vance', email: 'vance@faculty.edu', role: 'teacher', status: 'active', joinedDate: '2025-11-04' },
  { id: '3', name: 'Sarah Chen', email: 'sarah.chen@student.edu', role: 'student', status: 'active', joinedDate: '2026-02-15' },
  { id: '4', name: 'Dr. Robert Miller', email: 'miller@faculty.edu', role: 'teacher', status: 'active', joinedDate: '2025-09-01' },
];

export const AdminDashboardView: React.FC = () => {
  const [users, setUsers] = useState<UserRecord[]>(INITIAL_USERS_LIST);

  const toggleUserRole = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const nextRole: UserRole = u.role === 'student' ? 'teacher' : u.role === 'teacher' ? 'admin' : 'student';
          return { ...u, role: nextRole };
        }
        return u;
      })
    );
  };

  const toggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          return { ...u, status: u.status === 'active' ? 'suspended' : 'active' };
        }
        return u;
      })
    );
  };

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-800 to-slate-900 rounded-3xl p-6 text-white shadow-xl space-y-2">
        <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-300" />
          <span>System Administration Console</span>
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight">Platform Control Center</h2>
        <p className="text-xs text-rose-100/90 max-w-xl">
          Manage system users, reassign roles, configure course directories, and monitor API token usage.
        </p>
      </div>

      {/* User Management Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center space-x-2">
          <Users className="w-5 h-5 text-rose-600" />
          <span>User & Role Management ({users.length})</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="pb-3">User</th>
                <th className="pb-3">Email</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Joined</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3 font-bold text-slate-900 dark:text-white">{u.name}</td>
                  <td className="py-3 text-slate-500">{u.email}</td>
                  <td className="py-3">
                    <span className="capitalize font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3">
                    <span
                      className={`font-bold px-2 py-0.5 rounded-full ${
                        u.status === 'active'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 text-slate-400">{u.joinedDate}</td>
                  <td className="py-3 text-right space-x-2">
                    <button
                      onClick={() => toggleUserRole(u.id)}
                      className="px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold hover:bg-blue-200"
                    >
                      Cycle Role
                    </button>
                    <button
                      onClick={() => toggleUserStatus(u.id)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-200"
                    >
                      Toggle Status
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
