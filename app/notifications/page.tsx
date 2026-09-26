'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Bell,
  CheckCircle,
  Clock,
  AlertTriangle,
  Trash2,
  Calendar,
  Shield,
  ArrowRight,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import { formatDateShort, getDaysRemainingText, calculateDaysRemaining } from '@/lib/date-utils';

export default function NotificationsPage() {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    products,
  } = useAssureStore();

  const [activeTab, setActiveTab] = useState<'all' | 'schedule'>('all');

  // Compute upcoming reminders for each product based on typical intervals (90, 60, 30, 14, 7, 1 days)
  const reminderSchedule = products
    .map((p) => {
      const daysLeft = calculateDaysRemaining(p.warrantyExpiryDate);
      return {
        product: p,
        daysLeft,
        status: daysLeft <= 30 ? (daysLeft < 0 ? 'Expired' : 'Expiring Soon') : 'Active',
      };
    })
    .sort((a, b) => a.daysLeft - b.daysLeft);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6 text-[#F5F7FA]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F7FA]">
            Notifications & Reminders
          </h1>
          <p className="text-xs sm:text-sm text-[#8E9895] mt-1">
            Automated warranty countdown alerts, claim status updates, and reminder schedules
          </p>
        </div>

        {notifications.some((n) => !n.read) && (
          <button
            onClick={markAllNotificationsRead}
            className="text-xs text-[#D4F82A] hover:underline font-semibold self-start sm:self-auto"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-white/[0.08] pb-2">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === 'all'
              ? 'bg-[#18201C] text-[#D4F82A] shadow-sm border border-[#D4F82A]/30'
              : 'text-[#8E9895] hover:text-[#F5F7FA]'
          }`}
        >
          Notifications Feed ({notifications.length})
        </button>
        <button
          onClick={() => setActiveTab('schedule')}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center space-x-1.5 ${
            activeTab === 'schedule'
              ? 'bg-[#18201C] text-[#D4F82A] shadow-sm border border-[#D4F82A]/30'
              : 'text-[#8E9895] hover:text-[#F5F7FA]'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Automated Reminder Schedule</span>
        </button>
      </div>

      {activeTab === 'all' ? (
        /* Notifications Feed */
        notifications.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-[#111513] border border-dashed border-white/10 space-y-3">
            <Bell className="w-8 h-8 text-[#8E9895] mx-auto" />
            <h3 className="text-sm font-bold text-[#F5F7FA]">No notifications</h3>
            <p className="text-xs text-[#8E9895]">
              You are all caught up! Expiry alerts will appear here as your warranties approach their
              end dates.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-xl border transition-all flex items-start justify-between gap-4 ${
                  !n.read
                    ? 'bg-[#18201C] border-[#D4F82A]/40'
                    : 'bg-[#111513] border-white/[0.08] hover:border-white/20'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      n.type === 'warranty_reminder'
                        ? 'bg-amber-950/50 text-amber-400 border border-amber-800/40'
                        : n.type === 'claim_update'
                        ? 'bg-[#D4F82A]/10 text-[#D4F82A] border border-[#D4F82A]/30'
                        : 'bg-[#18201C] text-[#BAC2CC] border border-white/10'
                    }`}
                  >
                    {n.type === 'warranty_reminder' ? (
                      <Clock className="w-4 h-4" />
                    ) : n.type === 'claim_update' ? (
                      <AlertTriangle className="w-4 h-4" />
                    ) : (
                      <Shield className="w-4 h-4" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-xs font-bold text-[#F5F7FA]">{n.title}</h3>
                      {!n.read && (
                        <span className="text-[10px] font-mono px-1.5 py-0.2 bg-[#D4F82A]/20 text-[#D4F82A] rounded border border-[#D4F82A]/30">
                          Unread
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#8E9895] leading-relaxed max-w-2xl">{n.message}</p>
                    <div className="text-[10px] font-mono text-[#545E5B] pt-1 flex items-center gap-3">
                      <span>{formatDateShort(n.createdAt.split('T')[0])}</span>
                      {n.link && (
                        <Link href={n.link} className="text-[#D4F82A] hover:underline">
                          View Details →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-1 shrink-0">
                  {!n.read && (
                    <button
                      onClick={() => markNotificationRead(n.id)}
                      className="p-1 text-[#8E9895] hover:text-[#D4F82A] text-xs transition-colors"
                      title="Mark as read"
                    >
                      <CheckCircle className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => deleteNotification(n.id)}
                    className="p-1 text-[#545E5B] hover:text-rose-400 text-xs transition-colors"
                    title="Delete notification"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        /* Automated Reminder Schedule */
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#111513] border border-white/[0.08] text-xs text-[#BAC2CC]">
            AssureOne automatically schedules in-app and email reminder alerts for all registered
            devices at standard milestone intervals: <strong>90 days, 60 days, 30 days, 14 days, 7 days, and 1 day</strong> before expiration.
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#111513]">
            <table className="w-full text-left text-xs text-[#BAC2CC]">
              <thead className="bg-[#18201C] text-[11px] font-mono text-[#8E9895] uppercase border-b border-white/[0.08]">
                <tr>
                  <th className="p-3.5">Product</th>
                  <th className="p-3.5">Warranty Expiry Date</th>
                  <th className="p-3.5">Time Remaining</th>
                  <th className="p-3.5">Next Milestone Alert</th>
                  <th className="p-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] font-mono">
                {reminderSchedule.map(({ product, daysLeft, status }) => (
                  <tr key={product.id} className="hover:bg-[#18201C]/60 transition-colors">
                    <td className="p-3.5 font-sans font-semibold text-[#F5F7FA]">
                      {product.brand} {product.name}
                    </td>
                    <td className="p-3.5">{formatDateShort(product.warrantyExpiryDate)}</td>
                    <td className="p-3.5">
                      <span
                        className={
                          daysLeft < 0
                            ? 'text-[#545E5B]'
                            : daysLeft <= 30
                            ? 'text-amber-400'
                            : 'text-[#D4F82A]'
                        }
                      >
                        {getDaysRemainingText(product.warrantyExpiryDate)}
                      </span>
                    </td>
                    <td className="p-3.5 text-[#8E9895]">
                      {daysLeft < 0
                        ? 'Expired'
                        : daysLeft <= 1
                        ? 'Final 24hr alert'
                        : daysLeft <= 7
                        ? '7-day alert active'
                        : daysLeft <= 14
                        ? '14-day alert scheduled'
                        : '30-day alert scheduled'}
                    </td>
                    <td className="p-3.5 text-right font-sans">
                      <Link
                        href={`/products/${product.id}`}
                        className="text-[#D4F82A] hover:underline text-xs font-semibold"
                      >
                        Manage →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
