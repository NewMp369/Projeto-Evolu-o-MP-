import { BookOpen, Brain, CalendarDays, CircleUserRound, Command, Dumbbell, Gem, LayoutDashboard, MoonStar, Settings2, Sparkles, Trophy, Wallet, X } from 'lucide-react';
import type { PillarId } from '../types/domain';

export type PageId = 'overview' | PillarId | 'calendar' | 'goals' | 'diary' | 'achievements' | 'assistant' | 'settings';

const primary = [
  { id: 'overview' as const, label: 'Central de Comando', icon: LayoutDashboard },
  { id: 'body' as const, label: 'Corpo', icon: Dumbbell },
  { id: 'mind' as const, label: 'Mente', icon: Brain },
  { id: 'spirit' as const, label: 'Espírito', icon: MoonStar },
  { id: 'finance' as const, label: 'Financeiro', icon: Wallet },
];
const secondary = [
  { id: 'calendar' as const, label: 'Calendário', icon: CalendarDays },
  { id: 'goals' as const, label: 'Metas', icon: Gem },
  { id: 'diary' as const, label: 'Diário de Evolução', icon: BookOpen },
  { id: 'achievements' as const, label: 'Patentes e conquistas', icon: Trophy },
  { id: 'assistant' as const, label: 'Assistente', icon: Sparkles },
];

interface SidebarProps { active: PageId; onNavigate: (page: PageId) => void; open: boolean; onClose: () => void }
export function Sidebar({ active, onNavigate, open, onClose }: SidebarProps) {
  const item = (entry: typeof primary[number] | typeof secondary[number]) => {
    const Icon = entry.icon;
    return <button key={entry.id} className={`side-link ${active === entry.id ? 'is-active' : ''} ${['body','mind','spirit','finance'].includes(entry.id) ? `pillar-${entry.id}` : ''}`} onClick={() => { onNavigate(entry.id); onClose(); }}>
      <Icon size={18} strokeWidth={1.8} /><span>{entry.label}</span>
      {active === entry.id && <i />}
    </button>;
  };
  return <>
    {open && <button className="sidebar-scrim" aria-label="Fechar menu" onClick={onClose} />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand"><div className="brand-mark"><Gem size={21}/></div><div><strong>PROJETO <em>EVOLUÇÃO</em></strong><small>VERSÃO 2.0 · PESSOAL</small></div><button className="mobile-close" onClick={onClose} aria-label="Fechar menu"><X size={19}/></button></div>
      <div className="profile-mini"><div className="profile-avatar"><CircleUserRound size={25}/></div><div><strong>Seu perfil</strong><small>Codinome a definir</small></div><span className="profile-rank">—</span></div>
      <span className="nav-caption">SEU ESPAÇO</span>
      <nav className="side-nav">{primary.map(item)}</nav>
      <span className="nav-caption nav-caption-spaced">ACOMPANHAMENTO</span>
      <nav className="side-nav">{secondary.map(item)}</nav>
      <div className="sidebar-bottom"><button className={`side-link ${active === 'settings' ? 'is-active' : ''}`} onClick={() => { onNavigate('settings'); onClose(); }}><Settings2 size={18}/><span>Configurações</span></button><div className="privacy-note"><Command size={15}/><span>Seu espaço pessoal<br/><b>Privado e independente</b></span></div></div>
    </aside>
  </>;
}
