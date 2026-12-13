import { ArrowLeft, ArrowUpRight, BookOpen, Dumbbell, MoonStar, Wallet } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { PillarId } from '../../types/domain';
import { PILLARS } from '../../types/domain';

const details: Record<PillarId, { icon: typeof Dumbbell; eyebrow: string; intro: string; areas: string[] }> = {
  body: { icon: Dumbbell, eyebrow: 'PILAR 01 · VERMELHO', intro: 'Força, massa muscular, velocidade, mobilidade, condicionamento e preparação para luta. A evolução respeita técnica, recuperação e segurança.', areas: ['Treinos em casa e na academia', 'Boxe, Muay Thai e preparação atlética', 'Mobilidade, yoga e recuperação', 'Evolução física e histórico de sessões'] },
  mind: { icon: BookOpen, eyebrow: 'PILAR 02 · AZUL', intro: 'Conhecimento, disciplina, inteligência emocional, concentração, memória, criatividade e expansão de habilidades.', areas: ['Biblioteca do Conhecimento', 'Biblioteca de Aprendizado e Expansão', 'Leituras e cursos em andamento', 'Exercícios de autoconhecimento'] },
  spirit: { icon: MoonStar, eyebrow: 'PILAR 03 · ROXO', intro: 'Presença, gratidão, espiritualidade, reflexão e equilíbrio. Um espaço respeitoso, pessoal e adaptável às suas práticas.', areas: ['Rotinas de manhã, tarde e noite', 'Orações e práticas pessoais', 'Diário de gratidão e reflexão', 'Constância e equilíbrio'] },
  finance: { icon: Wallet, eyebrow: 'PILAR 04 · DOURADO', intro: 'Uma visão organizada e rastreável do dinheiro, recebíveis, compromissos, dívidas, negócios e investimentos.', areas: ['Painel financeiro e movimentações', 'Empréstimos pessoais a receber', 'Dívidas, orçamento e reservas', 'Negócios, ativos e investimentos'] },
};

export function PillarPage({ pillar, onBack }: { pillar: PillarId; onBack: () => void }) {
  const config = details[pillar]; const Icon = config.icon; const item = PILLARS[pillar];
  return <main className={`pillar-page pillar-page-${pillar}`} style={{ '--pillar-color': item.color } as CSSProperties}>
    <button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Central de Comando</button>
    <section className="pillar-intro"><div className="pillar-intro-icon"><Icon size={30}/></div><span className="eyebrow">{config.eyebrow}</span><h1>{item.label}</h1><p>{config.intro}</p><span className="coming-label">ESTRUTURA INICIAL · CONTEÚDO EM CONSTRUÇÃO</span></section>
    <section className="pillar-area-grid">{config.areas.map((area, index) => <article className="pillar-area-card" key={area}><span className="area-number">0{index+1}</span><h3>{area}</h3><p>Área preparada para receber seus registros, ferramentas e histórico.</p><ArrowUpRight size={17}/></article>)}</section>
    <div className="pillar-note"><strong>Construção com segurança</strong><p>Este espaço será desenvolvido em etapas funcionais. Nenhum dado será inventado para preencher indicadores ou históricos.</p></div>
  </main>;
}
