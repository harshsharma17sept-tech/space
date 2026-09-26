'use client';

import React, { useState } from 'react';
import {
  Settings,
  Download,
  Upload,
  RefreshCw,
  FolderOpen,
  Shield,
  CheckCircle,
  AlertCircle,
  Bell,
  Lock,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';

export default function SettingsPage() {
  const {
    user,
    updateUserProfile,
    exportVaultJSON,
    importVaultJSON,
    reloadDemoData,
    resetToEmptyVault,
    products,
    claims,
  } = useAssureStore();

  const [currency, setCurrency] = useState(user.currency || 'USD');
  const [dateFormat, setDateFormat] = useState(user.dateFormat || 'DD/MM/YYYY');
  const [emailAlerts, setEmailAlerts] = useState(user.emailAlerts ?? true);
  const [saveStatus, setSaveStatus] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      currency,
      dateFormat,
      emailAlerts,
    });
    setSaveStatus(true);
    setTimeout(() => setSaveStatus(false), 2000);
  };

  const handleExport = () => {
    const dataStr = exportVaultJSON();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AssureOne_Vault_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = importVaultJSON(content);
      if (success) {
        setImportStatus('Backup restored successfully!');
      } else {
        setImportStatus('Invalid backup file format.');
      }
      setTimeout(() => setImportStatus(null), 3000);
    };
    reader.readAsText(file);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 text-[#F5F7FA]">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F7FA]">
          Settings & Preferences
        </h1>
        <p className="text-xs sm:text-sm text-[#8E9895] mt-1">
          Customize currency defaults, manage backup exports, and configure reminder policies.
        </p>
      </div>

      {/* Preferences Form */}
      <form onSubmit={handleSavePreferences} className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#BAC2CC] pb-2 border-b border-white/[0.08]">
          User Preferences
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#BAC2CC] mb-1">
              Default Currency
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
            >
              <option value="USD" className="bg-[#121614] text-[#F5F7FA]">USD ($ - US Dollar)</option>
              <option value="INR" className="bg-[#121614] text-[#F5F7FA]">INR (₹ - Indian Rupee)</option>
              <option value="EUR" className="bg-[#121614] text-[#F5F7FA]">EUR (€ - Euro)</option>
              <option value="GBP" className="bg-[#121614] text-[#F5F7FA]">GBP (£ - British Pound)</option>
              <option value="CAD" className="bg-[#121614] text-[#F5F7FA]">CAD (CA$ - Canadian Dollar)</option>
              <option value="AUD" className="bg-[#121614] text-[#F5F7FA]">AUD (A$ - Australian Dollar)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#BAC2CC] mb-1">
              Date Display Format
            </label>
            <select
              value={dateFormat}
              onChange={(e) => setDateFormat(e.target.value)}
              className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
            >
              <option value="DD/MM/YYYY" className="bg-[#121614] text-[#F5F7FA]">DD/MM/YYYY (e.g. 12/01/2026)</option>
              <option value="MM/DD/YYYY" className="bg-[#121614] text-[#F5F7FA]">MM/DD/YYYY (e.g. 01/12/2026)</option>
              <option value="YYYY-MM-DD" className="bg-[#121614] text-[#F5F7FA]">YYYY-MM-DD (ISO standard)</option>
            </select>
          </div>
        </div>

        <div className="pt-2">
          <label className="flex items-center space-x-2.5 cursor-pointer text-xs text-[#BAC2CC]">
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="rounded text-[#D4F82A] focus:ring-0 accent-[#D4F82A]"
            />
            <span>Send automated email notifications before warranties expire</span>
          </label>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/[0.08]">
          {saveStatus ? (
            <span className="text-xs text-[#D4F82A] font-semibold">✓ Preferences saved!</span>
          ) : (
            <span className="text-xs text-[#545E5B] font-mono">Changes apply to all products</span>
          )}

          <button
            type="submit"
            className="px-4 py-2 bg-[#D4F82A] hover:bg-[#CCFF00] text-[#080A09] font-extrabold text-xs rounded-lg transition-colors shadow-[0_4px_20px_0_rgba(212,248,42,0.25)]"
          >
            Save Preferences
          </button>
        </div>
      </form>

      {/* Backup & Data Vault Management */}
      <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#BAC2CC] pb-2 border-b border-white/[0.08]">
          Data Vault Backup & Migration
        </h2>

        <p className="text-xs text-[#8E9895] leading-relaxed">
          Your AssureOne vault currently contains <strong className="text-[#F5F7FA]">{products.length} products</strong> and{' '}
          <strong className="text-[#F5F7FA]">{claims.length} claims</strong>. You can export a full offline JSON archive or
          restore from a previous backup at any time.
        </p>

        {importStatus && (
          <div className="p-3 rounded-lg bg-[#D4F82A]/10 border border-[#D4F82A]/30 text-[#D4F82A] text-xs font-semibold">
            {importStatus}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleExport}
            className="px-4 py-2 bg-[#18201C] hover:bg-[#222E26] text-[#BAC2CC] hover:text-[#F5F7FA] font-semibold text-xs rounded-lg transition-colors flex items-center space-x-2 border border-white/10"
          >
            <Download className="w-3.5 h-3.5 text-[#D4F82A]" />
            <span>Export Full Vault (JSON)</span>
          </button>

          <label className="cursor-pointer px-4 py-2 bg-[#18201C] hover:bg-[#222E26] text-[#BAC2CC] hover:text-[#F5F7FA] font-semibold text-xs rounded-lg transition-colors flex items-center space-x-2 border border-white/10">
            <Upload className="w-3.5 h-3.5 text-[#D4F82A]" />
            <span>Restore Backup</span>
            <input type="file" accept=".json" onChange={handleFileImport} className="hidden" />
          </label>
        </div>
      </div>

      {/* Demo Vault Controls */}
      <div className="p-6 rounded-2xl bg-[#111513] border border-white/[0.08] space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#BAC2CC] pb-2 border-b border-white/[0.08]">
          Demo Dataset & Reset Controls
        </h2>

        <p className="text-xs text-[#8E9895] leading-relaxed">
          Use these developer controls to switch between the realistic sample vault (ASUS laptop, Sony
          headphones, LG monitor, etc.) and a clean empty vault to test first-run onboarding states.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            onClick={reloadDemoData}
            className="px-4 py-2 bg-[#18201C] hover:bg-[#222E26] text-[#D4F82A] font-semibold text-xs rounded-lg transition-colors flex items-center space-x-2 border border-[#D4F82A]/30"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#D4F82A]" />
            <span>Reset / Reload Demo Data</span>
          </button>

          <button
            onClick={resetToEmptyVault}
            className="px-4 py-2 bg-rose-950/30 hover:bg-rose-950/60 text-rose-300 font-semibold text-xs rounded-lg transition-colors flex items-center space-x-2 border border-rose-800/40"
          >
            <FolderOpen className="w-3.5 h-3.5 text-rose-400" />
            <span>Empty Vault (Test Zero-Products State)</span>
          </button>
        </div>
      </div>

      {/* Security Architecture Notice */}
      <div className="p-4 rounded-xl bg-[#080A09] border border-white/[0.08] text-xs text-[#545E5B] font-mono flex items-center space-x-3">
        <Lock className="w-4 h-4 text-[#8E9895] shrink-0" />
        <span>
          Gemini API endpoints are executed strictly server-side with zero browser API key exposure.
          Documents and product records are isolated to your authenticated account.
        </span>
      </div>
    </div>
  );
}
