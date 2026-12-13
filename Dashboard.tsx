import { ArrowUpRight, CheckCircle2, CircleDashed, Gem, Plus, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import type { CSSProperties } from 'react';
import { localDb } from '../../services/localDb';
import { greetingForHour } from '../../lib/dates';
import { PILLARS } from '../../types/domain';
import type { PageId } from '../../components/Sidebar';

interface DashboardProps { onNavigate: (page: PageId) => void; onQuickNote: () => void; isOnline: boolean }
const pillarIcons = { body: '◈', mind: '✳', spirit: '✧', finance: '◇' };

export function Dashboard({ onNavigate, onQuickNote, isOnline }: DashboardProps) {
  const notes = useLiveQuery(() => localDb.records.where('recordType').equals('daily_note').filter(record => record.status === 'active').reverse().limit(3).toArray(), [], []);
  const pending = useLiveQuery(() => localDb.outbox.where('status').anyOf('pending', 'sending', 'failed').count(), [], 0);
  const now = new Date();
  const formattedDate = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(now);

  return <div className="dashboard-page">
    <section className="welcome-row"><div><div className="eyebrow">{formattedDate.toUpperCase()}</div><h1>{greetingForHour()}, <span>vamos evoluir.</span></h1><p>Um passo consciente de cada vez. Seu progresso começa no que você faz hoje.</p></div><div className="welcome-actions"><span className={`connection-pill ${isOnline ? 'online' : 'offline'}`}><i/>{isOnline ? 'Internet disponível' : 'Modo offline'}</span><button className="icon-action" title="Abrir assistente" onClick={() => onNavigate('assistant')}><Sparkles size={18}/></button></div></section>

    <section className="command-hero"><div className="hero-orb"/><div className="hero-content"><span className="eyebrow gold-eyebrow">CENTRAL DE COMANDO</span><h2>Construa uma vida<br/><em>que faça sentido.</em></h2><p>Corpo forte. Mente preparada. Espírito presente. Finanças conscientes.</p><div className="hero-bottom"><div><span className="micro-label">TEMPORADA ATUAL</span><strong>Preparação</strong></div><div><span className="micro-label">PATENTE GERAL</span><strong>A definir</strong></div><button className="hero-link" onClick={() => onNavigate('achievements')}>Ver evolução <ArrowUpRight size={15}/></button></div></div><div className="hero-emblem"><div className="emblem-ring"><Gem size={45} strokeWidth={1.1}/></div><span>EVOLUÇÃO<br/>CONTÍNUA</span></div></section>

    <div className="section-title-row"><div><span className="eyebrow">VISÃO GERAL</span><h2>Seus quatro pilares</h2></div><button className="text-action" onClick={() => onNavigate('settings')}>Personalizar <ArrowUpRight size={14}/></button></div>
    <section className="pillar-grid">
      {(Object.keys(PILLARS) as Array<keyof typeof PILLARS>).map((id, index) => {
        const p = PILLARS[id];
        return <button key={id} className={`pillar-card pillar-card-${id}`} onClick={() => onNavigate(id)} style={{ '--pillar-color': p.color } as CSSProperties}>
          <div className="pillar-card-top"><span className="pillar-symbol">{pillarIcons[id]}</span><span className="pillar-index">0{index + 1}</span></div><div><h3>{p.label}</h3><p>{p.subtitle}</p></div><div className="pillar-card-bottom"><span>Explorar pilar</span><ArrowUpRight size={16}/></div>
        </button>;
      })}
    </section>

    <div className="dashboard-columns"><section className="surface-card"><div className="card-heading"><div><span className="eyebrow">FOCO DO DIA</span><h3>Pequenos avanços</h3></div><span className="heading-icon"><Target size={17}/></span></div><div className="empty-state"><div className="empty-icon"><CircleDashed size={22}/></div><strong>Seu dia está pronto para começar</strong><p>Suas atividades e missões aparecerão aqui quando forem configuradas.</p><button className="outline-action" onClick={() => onNavigate('goals')}><Plus size={15}/> Organizar minhas metas</button></div></section>
      <section className="surface-card"><div className="card-heading"><div><span className="eyebrow">DIÁRIO DE EVOLUÇÃO</span><h3>Registros recentes</h3></div><button className="icon-action subtle" onClick={() => onNavigate('diary')}><ArrowUpRight size={16}/></button></div>
        {notes && notes.length > 0 ? <div className="recent-notes">{notes.map(note => <div className="recent-note" key={note.id}><span className="note-date">{new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short'}).format(new Date(note.createdAt))}</span><p>{(note.payload as {text:string}).text}</p></div>)}</div> : <div className="empty-state compact"><div className="empty-icon"><Sparkles size={21}/></div><strong>Um espaço para suas reflexões</strong><p>Registre aprendizados, vitórias e pontos de atenção.</p><button className="outline-action" onClick={onQuickNote}><Plus size={15}/> Novo registro</button></div>}
      </section></div>

    <section className="bottom-strip"><div className="bottom-strip-icon"><ShieldCheck size={18}/></div><div><strong>Seus dados começam no seu dispositivo</strong><p>{pending ? `${pending} alteração(ões) aguardando sincronização.` : 'Salvamento local ativo. A sincronização em nuvem será habilitada após configurar sua conta segura.'}</p></div><div className="strip-status"><CheckCircle2 size={15}/> Local</div></section>
  </div>;
}
