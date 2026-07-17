'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function DeleteData() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call for deletion request
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-3xl mx-auto">
      {status === 'success' ? (
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-[#E5E7EB] text-center flex flex-col items-center">
          <div className="w-16 h-16 bg-green-50 text-[#16A34A] rounded-2xl flex items-center justify-center mb-6">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-[#111827] mb-3">Request Received</h2>
          <p className="text-sm text-[#6B7280] mb-8 max-w-md">
            Your data deletion request has been submitted successfully. We will process this within 7-14 business days and notify you once your data is permanently removed.
          </p>
          <div className="flex gap-4 w-full sm:w-auto">
            <Link
              href="/"
              className="flex-1 sm:flex-none px-6 py-3 border-2 border-dashed border-[#E5E7EB] text-[#6B7280] font-semibold rounded-xl hover:bg-gray-50 transition-colors"
            >
              Back to Policy
            </Link>
            <button
              onClick={() => setStatus('idle')}
              className="flex-1 sm:flex-none px-6 py-3 bg-[#3B82F6] text-white font-bold rounded-xl hover:bg-blue-600 transition-colors"
            >
              Submit Another
            </button>
          </div>
        </div>
      ) : (
        <div className="p-6 sm:p-8 bg-white rounded-2xl shadow-sm border border-[#E5E7EB]">
          <div className="mb-8">
            <h1 className="text-xl sm:text-2xl font-bold text-[#111827] mb-2 flex items-center gap-3">
              <div className="w-10 h-10 bg-red-50 text-[#DC2626] rounded-xl flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              Request Data Deletion
            </h1>
            <p className="text-sm text-[#6B7280]">
              Use this form to request the complete removal of your vehicle registrations, alerts, and personal data from NearbyHelp.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="p-4 bg-[#FEF2F2] rounded-xl border border-[#FEE2E2] flex gap-3 text-[#991B1B]">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="text-sm">
                <strong className="font-bold block mb-1">Warning: This action is permanent.</strong> 
                Once your data is deleted, you will not be able to send or receive alerts until you re-register your vehicle in the NearbyHelp app.
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="fullName" className="text-sm font-bold text-[#111827]">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  required
                  className="w-full p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] placeholder:text-[#9CA3AF]"
                  placeholder="e.g. Jane Doe"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="phoneNumber" className="text-sm font-bold text-[#111827]">
                  Registered Phone Number
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  required
                  className="w-full p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] placeholder:text-[#9CA3AF]"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="carNumber" className="text-sm font-bold text-[#111827]">
                  Registered Car Number Plate <span className="text-[#6B7280] font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  id="carNumber"
                  className="w-full p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] placeholder:text-[#9CA3AF]"
                  placeholder="e.g. ABC-1234"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="reason" className="text-sm font-bold text-[#111827]">
                  Reason for Deletion <span className="text-[#6B7280] font-normal">(Optional)</span>
                </label>
                <textarea
                  id="reason"
                  rows={3}
                  className="w-full p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] placeholder:text-[#9CA3AF] resize-none"
                  placeholder="Please tell us why you are leaving..."
                />
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center mt-0.5 shrink-0">
                  <input
                    type="checkbox"
                    required
                    className="peer w-5 h-5 appearance-none border-2 border-[#E5E7EB] rounded bg-white checked:bg-[#DC2626] checked:border-[#DC2626] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-200 focus:ring-offset-1"
                  />
                  <svg className="w-3.5 h-3.5 text-white absolute pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <span className="text-xs text-[#6B7280] leading-relaxed">
                  I understand that this request will permanently delete all my associated data from NearbyHelp. I acknowledge that I will lose access to the alert network for the provided details.
                </span>
              </label>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full flex items-center justify-center gap-2 bg-[#DC2626] text-white py-4 rounded-xl font-bold shadow-lg shadow-red-200 disabled:opacity-70 disabled:cursor-not-allowed hover:bg-red-700 transition-colors"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  'Delete All My Data'
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
