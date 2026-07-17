'use client';

import { useState } from 'react';
import { Car, BellRing, MapPin, CheckCircle2, ShieldAlert, Phone, Droplet, User, Image as ImageIcon } from 'lucide-react';

export default function AppHome() {
  const [activeMode, setActiveMode] = useState<'register' | 'alerts'>('register');
  const [regStatus, setRegStatus] = useState<'idle' | 'registered'>('idle');
  const [alertTab, setAlertTab] = useState<'send' | 'nearby'>('send');
  const [sosSent, setSosSent] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegStatus('registered');
  };

  const handleSOS = () => {
    setSosSent(true);
    setTimeout(() => setSosSent(false), 5000); // Reset after 5s for demo
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col h-full relative pb-10">
      
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-[#111827] mb-2 tracking-tight">Stay Safe. Stay Connected.</h1>
        <p className="text-[#6B7280]">Get help nearby, when it matters most.</p>
      </div>

      <div className="flex bg-[#F9FAFB] p-1.5 rounded-xl border border-[#E5E7EB] mb-8 shrink-0">
        <button 
          onClick={() => setActiveMode('register')}
          className={`flex-1 py-3.5 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all ${activeMode === 'register' ? 'bg-white text-[#1E3A8A] shadow-sm border border-[#E5E7EB]' : 'text-[#6B7280] hover:text-[#111827]'}`}
        >
          <Car className="w-5 h-5" />
          Register My Car
        </button>
        <button 
          onClick={() => setActiveMode('alerts')}
          className={`flex-1 py-3.5 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all ${activeMode === 'alerts' ? 'bg-white text-[#1E3A8A] shadow-sm border border-[#E5E7EB]' : 'text-[#6B7280] hover:text-[#111827]'}`}
        >
          <BellRing className="w-5 h-5" />
          Give / Receive Alerts
        </button>
      </div>

      <div className="flex-1">
        {activeMode === 'register' && (
          <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] overflow-hidden">
            {regStatus === 'idle' ? (
              <form onSubmit={handleRegister} className="p-6 sm:p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-bold text-[#111827]">Car Number Plate</label>
                    <input required type="text" placeholder="e.g. ABC-1234" className="w-full p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] placeholder:text-[#9CA3AF]" />
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-bold text-[#111827]">Car Model & Color</label>
                    <input required type="text" placeholder="e.g. Blue Toyota RAV4" className="w-full p-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] placeholder:text-[#9CA3AF]" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-bold text-[#111827]">Owner Name</label>
                      <div className="relative">
                        <User className="w-4 h-4 absolute left-3 top-3.5 text-[#9CA3AF]" />
                        <input required type="text" placeholder="Full Name" className="w-full pl-10 pr-3 py-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] placeholder:text-[#9CA3AF]" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-bold text-[#111827]">Emergency Contact</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 absolute left-3 top-3.5 text-[#9CA3AF]" />
                        <input required type="tel" placeholder="Phone Number" className="w-full pl-10 pr-3 py-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] placeholder:text-[#9CA3AF]" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-bold text-[#111827]">Blood Group <span className="font-normal text-[#6B7280]">(Optional)</span></label>
                      <div className="relative">
                        <Droplet className="w-4 h-4 absolute left-3 top-3.5 text-[#9CA3AF]" />
                        <select className="w-full pl-10 pr-3 py-3 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] appearance-none">
                          <option value="">Select Group</option>
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-bold text-[#111827]">Car Photo <span className="font-normal text-[#6B7280]">(Optional)</span></label>
                      <button type="button" className="w-full p-3 rounded-lg border-2 border-dashed border-[#E5E7EB] text-sm text-[#6B7280] font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors h-[46px]">
                        <ImageIcon className="w-4 h-4" />
                        Upload Photo
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button type="submit" className="w-full bg-[#1E3A8A] text-white py-4 rounded-xl font-bold text-base hover:bg-[#3B82F6] transition-colors shadow-md">
                    Save / Register
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-8 sm:p-12 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-green-50 text-[#16A34A] rounded-2xl flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-bold text-[#111827] mb-2">Registration Complete</h2>
                <p className="text-sm text-[#6B7280] mb-8 max-w-sm">
                  Your car details are securely saved. You are now visible to nearby helpers in case of an emergency.
                </p>
                <button 
                  onClick={() => setActiveMode('alerts')}
                  className="px-8 py-3.5 bg-[#3B82F6] text-white font-bold rounded-xl hover:bg-blue-600 transition-colors shadow-md"
                >
                  Go to Alerts
                </button>
              </div>
            )}
          </div>
        )}

        {activeMode === 'alerts' && (
          <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] overflow-hidden flex flex-col">
            <div className="flex border-b border-[#E5E7EB] bg-[#F9FAFB]">
              <button 
                onClick={() => setAlertTab('send')} 
                className={`flex-1 py-4 text-sm font-bold transition-colors ${alertTab === 'send' ? 'text-[#DC2626] border-b-2 border-[#DC2626] bg-white' : 'text-[#6B7280] hover:bg-gray-50'}`}
              >
                Send Alert
              </button>
              <button 
                onClick={() => setAlertTab('nearby')} 
                className={`flex-1 py-4 text-sm font-bold transition-colors ${alertTab === 'nearby' ? 'text-[#1E3A8A] border-b-2 border-[#1E3A8A] bg-white' : 'text-[#6B7280] hover:bg-gray-50'}`}
              >
                Nearby Alerts
              </button>
            </div>
            
            <div className="p-6 sm:p-8">
              {alertTab === 'send' ? (
                <div className="flex flex-col items-center py-4">
                  {sosSent ? (
                    <div className="w-full p-6 bg-red-50 rounded-2xl border border-red-100 text-center flex flex-col items-center animate-in fade-in zoom-in duration-300">
                      <ShieldAlert className="w-12 h-12 text-[#DC2626] mb-4 animate-pulse" />
                      <h3 className="text-lg font-bold text-[#DC2626] mb-2">Alert Broadcasted!</h3>
                      <p className="text-sm text-[#991B1B]">Notifying registered helpers within a 5km radius. Stay calm, help is on the way.</p>
                    </div>
                  ) : (
                    <>
                      <button 
                        onClick={handleSOS}
                        className="w-56 h-56 rounded-full bg-[#DC2626] text-white font-black text-3xl flex flex-col items-center justify-center gap-3 shadow-[0_0_40px_rgba(220,38,38,0.3)] hover:scale-105 transition-transform active:scale-95 active:shadow-none"
                      >
                        <ShieldAlert className="w-14 h-14" />
                        SOS
                      </button>
                      <p className="mt-8 text-sm text-[#6B7280] text-center max-w-xs font-medium">
                        Tap to instantly alert nearby helpers with your registered vehicle details and live location.
                      </p>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {/* Map Placeholder */}
                  <div className="h-40 bg-[#F3F4F6] rounded-xl border border-[#E5E7EB] relative overflow-hidden flex items-center justify-center mb-2">
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#9CA3AF 2px, transparent 2px)', backgroundSize: '24px 24px' }}></div>
                    <MapPin className="w-8 h-8 text-[#1E3A8A] absolute z-10" />
                    <span className="bg-white/90 px-3 py-1.5 rounded-full text-xs font-bold text-[#1E3A8A] absolute bottom-4 shadow-sm backdrop-blur-sm">
                      Live Radar Active
                    </span>
                  </div>

                  {/* Alert Card 1 */}
                  <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-sm flex flex-col gap-3 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#DC2626]"></div>
                    <div className="flex justify-between items-start">
                      <div className="font-bold text-[#111827] text-base">Accident Reported</div>
                      <div className="text-xs font-bold text-[#DC2626] bg-red-50 px-2.5 py-1 rounded-md border border-red-100">
                        200m away
                      </div>
                    </div>
                    <div className="text-sm text-[#6B7280] flex items-center gap-2">
                      <Car className="w-4 h-4 text-[#9CA3AF]" />
                      Blue Toyota RAV4 • KY-9281
                    </div>
                    <div className="text-xs text-[#9CA3AF] mb-1">Reported 2 mins ago</div>
                    <button className="w-full bg-[#3B82F6] text-white py-3 rounded-lg font-bold text-sm hover:bg-blue-600 transition-colors mt-1">
                      I'm nearby, I can help
                    </button>
                  </div>

                  {/* Alert Card 2 */}
                  <div className="p-5 bg-white rounded-xl border border-[#E5E7EB] shadow-sm flex flex-col gap-3 relative overflow-hidden opacity-70">
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#F59E0B]"></div>
                    <div className="flex justify-between items-start">
                      <div className="font-bold text-[#111827] text-base">Stranded Vehicle</div>
                      <div className="text-xs font-bold text-[#D97706] bg-amber-50 px-2.5 py-1 rounded-md border border-amber-100">
                        1.2km away
                      </div>
                    </div>
                    <div className="text-sm text-[#6B7280] flex items-center gap-2">
                      <Car className="w-4 h-4 text-[#9CA3AF]" />
                      White Honda Civic • TX-0912
                    </div>
                    <div className="text-xs text-[#9CA3AF] mb-1">Reported 15 mins ago</div>
                    <button className="w-full bg-[#F9FAFB] border border-[#E5E7EB] text-[#111827] py-3 rounded-lg font-bold text-sm hover:bg-gray-50 transition-colors mt-1">
                      View Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
