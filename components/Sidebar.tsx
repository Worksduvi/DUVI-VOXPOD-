import React from 'react';
import { AppTab } from '../types';
import { Mic2, Radio, Sliders, BarChart3, Settings } from 'lucide-react';
import { APP_VERSION, JAMKAI_INFO } from '../constants';
import { Translations } from '../services/i18n';

interface SidebarProps {
  current: AppTab;
  onChange: (t: AppTab) => void;
  t: Translations;
  recordCount: number;
  onHaptic: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  current,
  onChange,
  t,
  recordCount,
  onHaptic,
}) => {
  const menu = [
    { id: AppTab.VOX, label: t.navVox, icon: Mic2, desc: t.navVoxDesc },
    { id: AppTab.PODCAST, label: t.navPodcast, icon: Radio, desc: t.navPodcastDesc },
    { id: AppTab.MIXER, label: t.navMixer, icon: Sliders, desc: t.navMixerDesc },
    { id: AppTab.STATS, label: t.navStats, icon: BarChart3, desc: t.navStatsDesc },
    { id: AppTab.SETTINGS, label: t.navSettings, icon: Settings, desc: t.navSettingsDesc },
  ];

  const handleSelect = (tab: AppTab) => {
    onHaptic();
    onChange(tab);
  };

  return (
    <>
      {/* Desktop / Tablet Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 border-r border-white/10 flex-col glass-panel p-4">
        <div className="flex-1 space-y-2">
          {menu.map((item) => {
            const active = current === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full group flex flex-col gap-1 p-4 rounded-2xl transition-all relative overflow-hidden border ${
                  active ? 'studio-accent-soft' : 'border-transparent hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon
                    size={20}
                    className={active ? 'studio-accent-text' : 'studio-muted'}
                  />
                  <span
                    className={`text-xs font-black tracking-wider uppercase truncate ${
                      active ? '' : 'studio-muted'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                <p className="text-[10px] studio-muted text-left font-medium ml-8 truncate">
                  {item.desc}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-auto p-4 studio-soft rounded-3xl space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full studio-accent-bg flex items-center justify-center font-black text-xs shrink-0">
              JK
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold truncate">{JAMKAI_INFO.brand} Studio</p>
              <p className="text-[10px] studio-muted font-semibold tabular-nums">
                v{APP_VERSION}
              </p>
            </div>
          </div>
          <div className="flex justify-between text-[10px] font-bold studio-muted tabular-nums pt-1">
            <span>{t.sessionsCount}</span>
            <span className="studio-accent-text">{recordCount}</span>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation (60% opacity) */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-[60] bottom-nav-60 flex items-center justify-around px-1 py-1.5"
        aria-label="Primary"
      >
        {menu.map((item) => {
          const active = current === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1.5 rounded-xl min-w-[56px] transition-colors ${
                active ? 'studio-accent-text' : 'studio-muted'
              }`}
            >
              <item.icon size={18} />
              <span className="text-[9px] font-bold truncate max-w-[60px]">
                {item.label.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};

export default Sidebar;