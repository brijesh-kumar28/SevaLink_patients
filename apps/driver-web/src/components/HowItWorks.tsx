
import { Power, Bell, CheckCircle, MapPin, Wallet } from "lucide-react";

const HowItWorks = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            🔄 How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Start Earning in 5 Simple Steps
          </h2>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-primary/20" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Step 1: Go Online */}
            <div className="relative bg-card rounded-2xl border shadow-sm p-5 hover:shadow-lg transition-shadow">
              <div className="absolute -top-3 left-4 w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground shadow-md z-10">
                1
              </div>
              
              {/* Interactive UI Mockup */}
              <div className="mb-4 bg-slate-900 rounded-xl p-3 shadow-inner">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-slate-400">Status</span>
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                </div>
                <div className="flex items-center justify-center gap-2 py-2">
                  <div className="w-10 h-5 bg-green-500 rounded-full relative">
                    <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow" />
                  </div>
                  <span className="text-green-400 text-xs font-semibold">ONLINE</span>
                </div>
                <div className="text-center text-[10px] text-slate-500 mt-1">Ready for trips</div>
              </div>

              <div className="relative z-10 w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Power className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-sm text-center">
                Go online on SevaLink
              </h3>
            </div>

            {/* Step 2: Receive Request */}
            <div className="relative bg-card rounded-2xl border shadow-sm p-5 hover:shadow-lg transition-shadow">
              <div className="absolute -top-3 left-4 w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground shadow-md z-10">
                2
              </div>
              
              {/* Interactive UI Mockup */}
              <div className="mb-4 bg-slate-900 rounded-xl p-3 shadow-inner">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-emergency rounded-lg flex items-center justify-center">
                    <Bell className="w-3 h-3 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white text-[10px] font-medium">New Request!</div>
                    <div className="text-slate-400 text-[8px]">1.2 km away</div>
                  </div>
                  <div className="w-3 h-3 bg-emergency rounded-full animate-ping" />
                </div>
                <div className="bg-slate-800 rounded-lg p-2">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-slate-400">🏥 City Hospital</span>
                    <span className="text-green-400 font-semibold">₹480</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Bell className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-sm text-center">
                Receive nearby emergency request
              </h3>
            </div>

            {/* Step 3: Accept Trip */}
            <div className="relative bg-card rounded-2xl border shadow-sm p-5 hover:shadow-lg transition-shadow">
              <div className="absolute -top-3 left-4 w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground shadow-md z-10">
                3
              </div>
              
              {/* Interactive UI Mockup */}
              <div className="mb-4 bg-slate-900 rounded-xl p-3 shadow-inner">
                <div className="text-center text-white text-[10px] mb-2">Accept this trip?</div>
                <div className="bg-slate-800 rounded-lg p-2 mb-2">
                  <div className="text-center text-green-400 text-sm font-bold">₹480</div>
                  <div className="text-center text-slate-400 text-[8px]">Est. 15 min</div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-green-500 text-white text-[10px] py-1.5 rounded-lg font-medium flex items-center justify-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Accept
                  </button>
                  <button className="flex-1 bg-slate-700 text-slate-300 text-[10px] py-1.5 rounded-lg font-medium">
                    Skip
                  </button>
                </div>
              </div>

              <div className="relative z-10 w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <CheckCircle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-sm text-center">
                Accept trip
              </h3>
            </div>

            {/* Step 4: Reach Patient & Hospital */}
            <div className="relative bg-card rounded-2xl border shadow-sm p-5 hover:shadow-lg transition-shadow">
              <div className="absolute -top-3 left-4 w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground shadow-md z-10">
                4
              </div>
              
              {/* Interactive UI Mockup - Map */}
              <div className="mb-4 bg-gradient-to-br from-emerald-100 to-blue-100 dark:from-emerald-900/40 dark:to-blue-900/40 rounded-xl p-3 shadow-inner relative overflow-hidden">
                <svg className="w-full h-16" viewBox="0 0 100 50">
                  <path d="M10,40 Q30,35 50,25 T90,10" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" strokeDasharray="4,2" />
                  <path d="M10,40 Q30,35 50,25" stroke="#22c55e" strokeWidth="3" fill="none" />
                </svg>
                <div className="absolute bottom-3 left-3 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow flex items-center justify-center">
                  <span className="text-[6px]">🚑</span>
                </div>
                <div className="absolute top-3 right-3 w-4 h-4 bg-emergency rounded-full border-2 border-white shadow flex items-center justify-center">
                  <span className="text-[6px]">🏥</span>
                </div>
                <div className="absolute bottom-1 right-1 bg-white dark:bg-slate-800 rounded px-1.5 py-0.5 text-[8px] font-medium text-slate-600 dark:text-slate-300 shadow">
                  ETA: 8 min
                </div>
              </div>

              <div className="relative z-10 w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-sm text-center">
                Reach patient & hospital
              </h3>
            </div>

            {/* Step 5: Get Paid */}
            <div className="relative bg-card rounded-2xl border shadow-sm p-5 hover:shadow-lg transition-shadow">
              <div className="absolute -top-3 left-4 w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground shadow-md z-10">
                5
              </div>
              
              {/* Interactive UI Mockup */}
              <div className="mb-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30 rounded-xl p-3 shadow-inner border border-green-200 dark:border-green-800">
                <div className="flex justify-center mb-2">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                </div>
                <div className="text-center text-green-600 dark:text-green-400 text-[10px] font-medium mb-1">Payment Received!</div>
                <div className="text-center text-green-700 dark:text-green-300 text-lg font-bold">₹480</div>
                <div className="text-center text-green-600/60 dark:text-green-400/60 text-[8px]">Credited to Bank</div>
              </div>

              <div className="relative z-10 w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Wallet className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-sm text-center">
                Get paid digitally
              </h3>
            </div>
          </div>
        </div>

        <p className="text-center text-xl font-semibold text-primary mt-12">
          Simple. Fair. Reliable.
        </p>
      </div>
    </section>
  );
};

export default HowItWorks;