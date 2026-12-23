import React, { useState } from 'react';
import { Activity, ShieldCheck, Clock, Info, User, Menu, X, ChevronRight, Stethoscope } from 'lucide-react';

interface NavbarProps {
  currentTab: 'home' | 'assessment' | 'history' | 'about';
  setCurrentTab: (tab: 'home' | 'assessment' | 'history' | 'about') => void;
  onStartAssessment: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, onStartAssessment }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Activity },
    { id: 'assessment', label: 'Assessment', icon: Stethoscope },
    { id: 'history', label: 'History', icon: Clock },
    { id: 'about', label: 'About', icon: Info },
  ] as const;

  const handleNavClick = (tab: 'home' | 'assessment' | 'history' | 'about') => {
    if (tab === 'assessment') {
      onStartAssessment();
    } else {
      setCurrentTab(tab);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-blue-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo & Branding */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left focus:outline-hidden focus:ring-2 focus:ring-[#1769AA]/20 rounded-lg p-1"
            id="brand-logo-button"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1769AA] to-[#00A6A6] flex items-center justify-center text-white shadow-md shadow-blue-500/10 group-hover:scale-105 transition-transform duration-200">
              <div className="relative flex items-center justify-center">
                <Activity className="w-6 h-6 stroke-[2.2]" />
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00A6A6] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00A6A6]"></span>
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-[#172B4D]">
                  MEDISCAN <span className="text-[#1769AA]">AI</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-md bg-[#EAF6FF] text-[#1769AA] border border-blue-200/60">
                  Screening
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 hidden sm:block">
                Understand. Analyze. Act.
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-50/80 p-1.5 rounded-2xl border border-slate-200/60">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-tab-${item.id}`}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-[#1769AA] shadow-sm border border-blue-100'
                      : 'text-slate-600 hover:text-[#172B4D] hover:bg-slate-100/70'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#1769AA]' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action & Profile */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => handleNavClick('assessment')}
              id="header-start-assessment-btn"
              className="px-4 py-2.5 rounded-xl bg-[#1769AA] hover:bg-[#145a93] text-white text-sm font-bold shadow-sm shadow-blue-600/20 hover:shadow-md transition-all flex items-center gap-2"
            >
              <Stethoscope className="w-4 h-4" />
              <span>Assess Symptoms</span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-0.5" />
            <div className="w-9 h-9 rounded-xl bg-[#EAF6FF] border border-blue-200 flex items-center justify-center text-[#1769AA]" title="User Profile">
              <User className="w-5 h-5" />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => handleNavClick('assessment')}
              className="px-3 py-1.5 rounded-lg bg-[#1769AA] text-white text-xs font-bold"
            >
              Assess
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle Navigation Menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#EAF6FF] text-[#1769AA] font-bold border border-blue-200'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-[#1769AA]' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              );
            })}
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 px-2">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#00A6A6]" /> Safe & Private AI
            </span>
            <span>v2.4 Healthcare Edition</span>
          </div>
        </div>
      )}
    </header>
  );
};
