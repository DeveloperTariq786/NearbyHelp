import Link from 'next/link';
import { Shield, Car, BellRing, Users, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col gap-16 w-full max-w-5xl mx-auto py-8">
      {/* Hero Section */}
      <div className="text-center flex flex-col items-center">
        <div className="w-16 h-16 bg-[#1E3A8A] text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg">
          <Shield className="w-8 h-8" strokeWidth={2.5} />
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] mb-6 tracking-tight max-w-3xl">
          Community-Powered <br className="hidden sm:block" />
          <span className="text-[#3B82F6]">Emergency Response</span>
        </h1>
        <p className="text-lg sm:text-xl text-[#6B7280] max-w-2xl mb-10 leading-relaxed">
          NearbyHelp connects anyone in danger—like an accident or emergency—with local volunteers who can help. Register your vehicle, broadcast instant SOS alerts, and keep your community safe.
        </p>
        <Link href="/main" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#1E3A8A] text-white font-bold rounded-xl hover:bg-[#3B82F6] transition-colors shadow-lg shadow-blue-900/20 hover:shadow-xl group text-lg w-full sm:w-auto">
          Launch App
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-[#E5E7EB] flex flex-col items-start text-left hover:border-[#3B82F6] transition-colors">
          <div className="w-12 h-12 bg-blue-50 text-[#3B82F6] rounded-xl flex items-center justify-center mb-6">
            <Car className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[#111827] mb-3">Register Your Vehicle</h3>
          <p className="text-sm text-[#6B7280] leading-relaxed">
            Securely store your car's details and emergency contacts so responders know exactly who to look for during an incident.
          </p>
        </div>

        <div className="p-8 bg-white rounded-2xl shadow-sm border border-[#E5E7EB] flex flex-col items-start text-left hover:border-[#DC2626] transition-colors">
          <div className="w-12 h-12 bg-red-50 text-[#DC2626] rounded-xl flex items-center justify-center mb-6">
            <BellRing className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[#111827] mb-3">Instant SOS Alerts</h3>
          <p className="text-sm text-[#6B7280] leading-relaxed">
            With one tap, broadcast your live location and vehicle information to registered helpers within a 5km radius.
          </p>
        </div>

        <div className="p-8 bg-white rounded-2xl shadow-sm border border-[#E5E7EB] flex flex-col items-start text-left hover:border-[#16A34A] transition-colors">
          <div className="w-12 h-12 bg-green-50 text-[#16A34A] rounded-xl flex items-center justify-center mb-6">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-[#111827] mb-3">Community Network</h3>
          <p className="text-sm text-[#6B7280] leading-relaxed">
            Act as a responder. Receive push notifications when someone nearby needs assistance and navigate directly to their location.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="p-10 bg-[#F9FAFB] rounded-3xl border border-[#E5E7EB] text-center flex flex-col items-center">
        <h2 className="text-2xl font-bold text-[#111827] mb-4">Ready to join the network?</h2>
        <p className="text-[#6B7280] mb-8 max-w-md">
          No login required. Simply register your car details locally and become part of a safer driving community today.
        </p>
        <Link href="/main" className="px-8 py-4 bg-white border-2 border-[#E5E7EB] text-[#111827] font-bold rounded-xl hover:border-[#3B82F6] hover:text-[#3B82F6] transition-colors w-full sm:w-auto">
          Open NearbyHelp
        </Link>
      </div>
    </div>
  );
}
