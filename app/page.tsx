import { Eye, Lock, Share2, Map, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full">
      <div className="w-full lg:w-2/5 flex flex-col gap-6">
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-[#E5E7EB]">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Eye className="w-5 h-5 text-[#3B82F6]" />
            Information We Collect
          </h2>
          <p className="text-sm text-[#6B7280] mb-6 leading-relaxed">
            When you use NearbyHelp to register a vehicle or participate as a responder, we collect the following information to identify you during emergency alerts.
          </p>
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-[#F9FAFB] rounded-lg gap-2">
              <div className="text-xs uppercase tracking-wider text-[#6B7280] font-semibold">Vehicle Info</div>
              <div className="text-sm font-medium text-[#111827]">Number Plate, Model, Color</div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-[#F9FAFB] rounded-lg gap-2">
              <div className="text-xs uppercase tracking-wider text-[#6B7280] font-semibold">Personal Details</div>
              <div className="text-sm font-medium text-[#111827]">Name, Contact, Blood Group</div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-[#F9FAFB] rounded-lg gap-2">
              <div className="text-xs uppercase tracking-wider text-[#6B7280] font-semibold">Location Data</div>
              <div className="text-sm font-medium text-[#111827]">Real-time during active alerts</div>
            </div>
          </div>
          <button className="mt-6 w-full py-3 border-2 border-dashed border-[#E5E7EB] text-[#3B82F6] font-semibold rounded-xl text-sm">
            Request Data Export (JSON)
          </button>
        </div>
        
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-[#E5E7EB]">
           <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#3B82F6]" />
            Data Security
          </h2>
          <p className="text-sm text-[#6B7280] leading-relaxed">
            We employ standard security practices to protect your data. Your data is retained as long as you have an active registration with NearbyHelp. You can request full deletion of your data at any time.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-3/5 flex flex-col gap-6">
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-[#E5E7EB]">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Share2 className="w-5 h-5 text-[#3B82F6]" />
            How We Use Your Information
          </h2>
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Alert Broadcasting</h3>
                <p className="text-xs text-[#6B7280] mt-1">To broadcast your vehicle and contact details to nearby helpers during an active alert.</p>
              </div>
              <div className="w-12 h-6 bg-[#16A34A] rounded-full relative shrink-0">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Responder Notifications</h3>
                <p className="text-xs text-[#6B7280] mt-1">To notify you of nearby incidents if you are acting as a responder.</p>
              </div>
              <div className="w-12 h-6 bg-[#16A34A] rounded-full relative shrink-0">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">Identity Verification</h3>
                <p className="text-xs text-[#6B7280] mt-1">To ensure responders can identify the correct vehicle and contact emergency numbers.</p>
              </div>
              <div className="w-12 h-6 bg-[#16A34A] rounded-full relative shrink-0">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-[#FEF2F2] rounded-2xl border border-[#FEE2E2]">
          <h2 className="text-lg font-bold text-[#DC2626] mb-2 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5" />
            Data Deletion
          </h2>
          <p className="text-sm text-[#991B1B] mb-6">
            Want to remove your data? Deleting your data is permanent. You will no longer be visible to responders, and all emergency contact links will be broken instantly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/delete-data" className="flex-1 text-center bg-[#DC2626] text-white py-4 rounded-xl font-bold shadow-lg shadow-red-200">
              Delete All My Data
            </Link>
            <button className="flex-1 bg-white border border-[#FCA5A5] text-[#991B1B] py-4 rounded-xl font-bold">
              Deactivate Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
