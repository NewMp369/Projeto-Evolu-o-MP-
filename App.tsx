import { useEffect, useState } from 'react';
import { Menu, Plus, Search, X, Sun, Moon, Monitor } from 'lucide-react';
import { Sidebar, type PageId } from '../components/Sidebar';
import { Dashboard } from '../features/dashboard/Dashboard';
import { PillarPage } from '../features/pillars/PillarPage';
import { saveLocalRecord } from '../services/localRecords';
import { localDb } from '../services/localDb';
import type { PillarId, ThemeMode } from '../types/domain';

const localIdentity = { workspaceId: 'personal-local-workspace', ownerUserId: 'local-owner' };

export default function App() {
  const [active, setActive] = useState<PageId>('overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [online, setOnline] = useState(navigator.onLine);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener('online', update); window.addEventListener('offline', update);
    return () => { window.removeEventListener('online', update); window.removeEventListener('offline', update); };
  }, []);

  useEffect(() => {
    let mounted = true;
    void localDb.preferences.get('user').then(preferences => {
      if (mounted && preferences) setTheme(preferences.theme);
      if (mounted) setPreferencesLoaded(true);
    }).catch(() => { if (mounted) setPreferencesLoaded(true); });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (!preferencesLoaded) return;
    void localDb.preferences.put({ id: 'user', theme, pillarThemes: { body: '#e05252', mind: '#438ff5', spirit: '#a477e8', finance: '#d6b45c' }, reducedMotion: false, updatedAt: new Date().toISOString() });
  }, [theme, preferencesLoaded]);

  useEffect(() => {
    let timer: number | undefined;
    if (toast) timer = window.setTimeout(() => setToast(''), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  async function saveNote() {
    const clean = noteText.trim();
    if (!clean) return;
    await saveLocalRecord(localIdentity, 'shared', 'daily_note', { text: clean });
    setNoteText(''); setNoteOpen(false); setToast('Registro salvo neste dispositivo.');
  }

  function renderPage() {
    if (active === 'overview') return <Dashboard onNavigate={setActive} onQuickNote={() => setNoteOpen(true)} isOnline={online}/>;
    if (['body','mind','spirit','finance'].includes(active)) return <PillarPage pillar={active as PillarId} onBack={() => setActive('overview')}/>;
    if (active === 'settings') return <section className="placeholder-page settings-page"><span className="eyebrow">PREFERÊNCIAS PESSOAIS</span><h1>Configurações</h1><p>Personalize a aparência do seu espaço. As preferências avançadas serão adicionadas junto dos módulos de segurança e sincronização.</p><div className="settings-group"><h2>Aparência</h2><div className="theme-options"><button className={theme === 'dark' ? 'theme-option selected' : 'theme-option'} onClick={() => setTheme('dark')}><Moon size={18}/><b>Preto e dourado</b><small>Tema padrão</small></button><button className={theme === 'graphite' ? 'theme-option selected' : 'theme-option'} onClick={() => setTheme('graphite')}><Monitor size={18}/><b>Preto e cinza</b><small>Grafite</small></button><button className={theme === 'light' ? 'theme-option selected' : 'theme-option'} onClick={() => setTheme('light')}><Sun size={18}/><b>Claro</b><small>Alta luminosidade</small></button></div></div></section>;
    const content: Record<Exclude<PageId,'overview'|PillarId|'settings'>, { title:string; desc:string }> = {
      calendar: { title:'Calendário inteligente', desc:'Sua agenda integrada será organizada por pilar, com visualizações diária, semanal e mensal.' },
      goals: { title:'Metas e objetivos', desc:'Defina objetivos, acompanhe marcos e conecte suas metas aos quatro pilares.' },
      diary: { title:'Diário de Evolução', desc:'Um espaço livre e guiado para registrar o dia, refletir e acompanhar padrões ao longo do tempo.' },
      achievements: { title:'Patentes e conquistas', desc:'Prata, Ouro, Platina, Diamante e Mestre, com subdivisões III, II e I e medalhas por raridade.' },
      assistant: { title:'Assistente inteligente', desc:'Uma inteligência central coordenará quatro especialistas. A conexão com modelos de IA será integrada em uma etapa própria.' },
    };
    const data = content[active as keyof typeof content];
    return <section className="placeholder-page"><span className="eyebrow">PROJETO EVOLUÇÃO 2.0</span><h1>{data.title}</h1><p>{data.desc}</p><div className="placeholder-panel"><span className="placeholder-mark"><Plus size={21}/></span><strong>Área reservada para implementação</strong><small>Vamos conectar esta área à base local e aos serviços seguros conforme avançarmos na construção.</small></div></section>;
  }

  return <div className="app-shell">
    <Sidebar active={active} onNavigate={setActive} open={menuOpen} onClose={() => setMenuOpen(false)}/>
    <div className="app-main"><header className="topbar"><button className="mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Abrir menu"><Menu size={20}/></button><div className="topbar-context"><span>PROJETO EVOLUÇÃO</span><b>{active === 'overview' ? 'Central de Comando' : active === 'body' ? 'Corpo' : active === 'mind' ? 'Mente' : active === 'spirit' ? 'Espírito' : active === 'finance' ? 'Financeiro' : 'Seu espaço pessoal'}</b></div><div className="topbar-actions"><button className="search-button" onClick={() => setToast('A busca global será ativada quando os módulos estiverem conectados.')}><Search size={17}/><span>Buscar</span><kbd>⌘ K</kbd></button><span className={`topbar-dot ${online ? 'is-online' : ''}`} title={online ? 'Conectado' : 'Offline'}/><div className="top-avatar">PE</div></div></header>
      <main className="content-area">{renderPage()}</main>
      <footer className="app-footer"><span>PROJETO EVOLUÇÃO 2.0</span><span>SEU ESPAÇO · PRIVADO</span></footer>
    </div>
    <button className="floating-add" onClick={() => setNoteOpen(true)} aria-label="Novo registro"><Plus size={22}/></button>
    {noteOpen && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setNoteOpen(false); }}><section className="quick-modal"><div className="modal-heading"><div><span className="eyebrow">DIÁRIO DE EVOLUÇÃO</span><h2>Novo registro</h2></div><button className="icon-action" onClick={() => setNoteOpen(false)} aria-label="Fechar"><X size={18}/></button></div><p>Registre livremente uma reflexão, aprendizado ou acontecimento do dia.</p><textarea autoFocus rows={6} value={noteText} onChange={e => setNoteText(e.target.value)} placeholder="O que você gostaria de registrar?"/><div className="modal-actions"><button className="outline-action" onClick={() => setNoteOpen(false)}>Cancelar</button><button className="solid-action" onClick={saveNote} disabled={!noteText.trim()}>Salvar no diário</button></div><small>Salvo localmente no dispositivo. Nenhum envio para a nuvem está ativo nesta etapa.</small></section></div>}
    {toast && <div className="toast-message" role="status">{toast}</div>}
  </div>;
}

