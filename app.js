const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const STORE = "projeto-evolucao-data-v1";
const dayNames = ["Domingo","Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sábado"];
const dateKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
const today = new Date().getDay();
const safeLoad = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };
let data = safeLoad();
data.checks ||= {}; data.gratitude ||= {}; data.weekly ||= {};

const schedule = {
  0:{label:"Domingo",morning:["Descanso físico; mobilidade opcional e confortável."],afternoon:["Reflexão livre, sem cobrança."],night:["Revisão semanal e autoconhecimento."],workout:"Descanso"},
  1:{label:"Segunda-feira",morning:["20 min: mobilidade e ativação leve."],afternoon:["10 min: memória e recuperação ativa de informações."],night:["Treino de tronco e explosão (45–60 min).","10 min: rotina mental noturna."],workout:"Tronco e explosão"},
  2:{label:"Terça-feira",morning:["20 min: mobilidade e coordenação."],afternoon:["10 min: leitura concentrada e ideia principal."],night:["Treino de calistenia atlética (45–60 min).","10 min: rotina mental noturna."],workout:"Calistenia atlética"},
  3:{label:"Quarta-feira",morning:["20 min: recuperação e alongamento confortável."],afternoon:["10 min: raciocínio lógico e análise."],night:["Recuperação física; sem treino pesado.","10 min: rotina mental + autoconhecimento."],workout:"Recuperação"},
  4:{label:"Quinta-feira",morning:["20 min: mobilidade e ativação leve."],afternoon:["10 min: memória e aprendizagem."],night:["Treino técnico de preparação para combate (45–60 min).","10 min: rotina mental noturna."],workout:"Preparação para combate"},
  5:{label:"Sexta-feira",morning:["20 min: mobilidade de quadril, tornozelos e pernas."],afternoon:["10 min: foco e revisão da semana."],night:["Treino de pernas e potência controlada (45–60 min).","10 min: rotina mental noturna."],workout:"Pernas e potência"},
  6:{label:"Sábado",morning:["Movimento leve e mobilidade opcional."],afternoon:["Criatividade e revisão do que aprendeu."],night:["Recuperação, reflexão e preparação da próxima semana."],workout:"Recuperação ativa"}
};

const workouts = [
 {day:"SEGUNDA-FEIRA",name:"Tronco e explosão",goal:"Força de membros superiores, potência controlada e equilíbrio entre empurrar e puxar.",warm:"7–10 min: mobilidade de ombros e punhos, ativação escapular e flexões leves.",rows:[["Flexão com subida rápida (sem tirar as mãos do chão)","3","5–8"],["Flexão tradicional","3","8–12"],["Barra fixa assistida ou remada com elástico","3","3–5 ou 10–12"],["Remada com elástico","3","12–15"],["Flexão fechada (adaptada se necessário)","2","6–8"],["Rotação externa com elástico","2","12–15"],["Prancha com toque no ombro","2","8–10/lado"]],finish:"3–5 min de mobilidade leve. Se a barra grossa prejudicar a pegada, priorize remada com elástico; não force punhos ou cotovelos."},
 {day:"TERÇA-FEIRA",name:"Calistenia atlética",goal:"Controle corporal, força relativa, coordenação e estabilidade.",warm:"7–10 min: mobilidade geral, ativação de escápulas, quadril e punhos.",rows:[["Pike push-up adaptada","3","5–8"],["Barra assistida ou remada com elástico","3","3–5 ou 10–12"],["Flexão arqueiro assistida","2","5/lado"],["Bear crawl controlado","3","15–20 s"],["Ponte unilateral de glúteos","2","10/lado"],["Hollow hold adaptado","3","15–25 s"]],finish:"Alongar suavemente ombros, quadril e coluna. Use amplitude confortável e pare antes de perder a técnica."},
 {day:"QUARTA-FEIRA",name:"Recuperação",goal:"Reduzir fadiga e manter mobilidade sem adicionar carga de treino.",warm:"Sem aquecimento formal; comece com movimentos suaves.",rows:[["Caminhada confortável","1","5 min"],["Mobilidade de quadril","1","5 min"],["Mobilidade torácica e ombros","1","5 min"],["Alongamentos confortáveis","1","5 min"]],finish:"Se estiver cansado pelo trabalho ou pelo treino, reduza ainda mais. Recuperar também é cumprir o plano."},
 {day:"QUINTA-FEIRA",name:"Preparação para combate",goal:"Movimentação, coordenação, resistência técnica e inteligência corporal.",warm:"7–10 min: movimentação leve, mobilidade de quadril e tornozelos, rotações controladas.",rows:[["Shadowboxing técnico leve","3","2 min"],["Avanços e recuos","3","30 s"],["Pivôs e mudanças de direção","3","30 s"],["Esquivas e movimentação de tronco","3","30 s"],["Mudanças de nível","3","6"],["Sprawl técnico, somente em superfície adequada","2","3–5"]],finish:"Finalize com 3–5 min de respiração e mobilidade. Sem sparring sozinho, sem golpes máximos e sem quedas em piso inadequado."},
 {day:"SEXTA-FEIRA",name:"Pernas e potência",goal:"Força de pernas, estabilidade, glúteos e potência progressiva.",warm:"8–10 min: mobilidade de tornozelos e quadril, agachamentos leves e ponte de glúteos.",rows:[["Agachamento com peso corporal","3","10–12"],["Afundo (com apoio se necessário)","3","8/lado"],["Agachamento com subida rápida, sem salto","3","6"],["Ponte de glúteos","3","12–15"],["Levantamento romeno com elástico","3","10–12"],["Panturrilha em pé","3","15–20"],["Prancha","2","20–30 s"]],finish:"Alongamento leve. Evite saltos na areia fofa; saltos só futuramente, em superfície firme e segura."},
 {day:"SÁBADO",name:"Recuperação ativa",goal:"Movimento leve e restauração.",warm:"Sem aquecimento formal.",rows:[["Caminhada confortável (opcional)","1","10–20 min"],["Mobilidade geral","1","10 min"]],finish:"Nenhuma sessão pesada. Se houver fadiga, descanso completo."},
 {day:"DOMINGO",name:"Descanso",goal:"Descanso físico e preparação tranquila da semana.",warm:"—",rows:[["Descanso","—","Livre"]],finish:"Não compensar treinos perdidos. Retomar a programação normal na segunda."}
];

const mindContent = {
 emocional:{title:"Inteligência emocional",intro:"Reconhecer emoções, escolher respostas e construir relações com respeito e limites.",blocks:[
 ["Diário emocional — 3 min à noite","O que senti? O que provocou? Como reagi? Minha reação ajudou? O que posso fazer melhor?"],
 ["Protocolo de autocontrole","Ao notar tensão, voz elevada ou impulso de discutir: interrompa a conversa, afaste-se da pessoa e de objetos que possam ferir, respire e só retome quando estiver calmo."],
 ["Empatia e comunicação","Escute sem interromper. Pergunte se a pessoa quer ser ouvida ou deseja ajuda. Discorde sem humilhar. Reconheça erros sem transformar a conversa em disputa."],
 ["Paciência e frustração","Separe o que está sob seu controle do que não está. Escolha uma ação pequena e concreta em vez de reagir no impulso."],
 ["Autoconhecimento — quarta e domingo","O que estou sentindo? O que estou evitando? Que atitude preciso corrigir? Estou agindo de acordo com meus princípios?"]
 ],note:"Como você já relatou episódios de agressividade, o plano inclui prevenção concreta: distância, interrupção do conflito e busca de apoio presencial. Acompanhamento psicológico é uma parte importante desse trabalho; o aplicativo não substitui cuidado profissional."},
 disciplina:{title:"Disciplina e autodisciplina",intro:"Fazer o necessário com consistência, sem confundir disciplina com ignorar limites reais.",blocks:[
 ["Os seis pilares","Força de vontade; foco; consistência; autocontrole; organização; persistência."],
 ["Prioridade do dia — manhã","Escolha uma tarefa principal e defina o primeiro passo. Divida tarefas grandes em etapas pequenas."],
 ["Execução — durante o dia","Comece pelo que importa, reduza distrações e cumpra o compromisso possível. Ajuste o ritmo quando houver fadiga real."],
 ["Revisão — noite","O que prometi? O que fiz? O que atrapalhou? Qual ajuste concreto farei amanhã?"],
 ["Protocolo para falhas","Reconheça a falha, identifique o motivo, evite punição ou compensação exagerada, ajuste e retome."]
 ],note:"Disciplina sustentável inclui sono, alimentação, descanso e recuperação. Não use culpa para forçar o corpo."},
 foco:{title:"Foco, atenção e concentração",intro:"Treinar atenção, memória, aprendizagem, raciocínio e criatividade em blocos pequenos.",blocks:[
 ["Atenção — 2 min diariamente","Observe um objeto e note forma, textura e detalhes. Quando a mente se dispersar, retorne com calma."],
 ["Memória — 4 a 5 vezes por semana","Estude por 10 minutos, feche o material e recorde os pontos principais sem consultar. Depois confira o que faltou."],
 ["Concentração — 4 a 5 vezes por semana","Faça uma tarefa sem alternar para celular ou outras atividades. Comece com 15–25 min e faça uma pausa."],
 ["Raciocínio — 3 vezes por semana","Resolva problemas, compare alternativas e identifique causas e consequências."],
 ["Criatividade — 2 a 3 vezes por semana","Escolha um objeto ou situação e pense em cinco usos ou soluções diferentes."]
 ],note:"As atividades são exercícios de prática, não testes clínicos nem avaliação diagnóstica."}
};

function persist(){localStorage.setItem(STORE,JSON.stringify(data));}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}
function showPage(name){$$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${name}`));$$(".nav-button").forEach(b=>b.classList.toggle("active",b.dataset.page===name));window.scrollTo({top:0,behavior:"smooth"});}
$$(".nav-button").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
function taskId(period,index){return `${dateKey()}-${period}-${index}`;}
function isDone(id){return !!(data.checks[dateKey()]||{})[id];}
function setDone(id,checked){data.checks[dateKey()] ||= {};data.checks[dateKey()][id]=checked;persist();renderToday();}
function renderToday(){
 const plan=schedule[today], container=$("#dailyPlan");$("#dateLabel").textContent=new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"}).toUpperCase();$("#dayTag").textContent=plan.label;
 const periods=[["MANHÃ","morning"],["TARDE","afternoon"],["NOITE","night"]];
 let total=0,done=0;
 container.innerHTML=periods.map(([label,key])=>`<article class="time-block"><h3><span>${label}</span>${key==="morning"?"Começar bem":key==="afternoon"?"Manter presença":"Fechar o dia"}</h3>${plan[key].map((item,i)=>{const id=taskId(key,i);total++;if(isDone(id))done++;return `<label class="task-row"><input type="checkbox" data-task="${id}" ${isDone(id)?"checked":""}><span class="task-copy">${item}<small>${key==="morning"?"Rotina leve":key==="afternoon"?"10 minutos de prática":"Conforme o planejamento do dia"}</small></span></label>`}).join("")}</article>`).join("");
 container.querySelectorAll("[data-task]").forEach(input=>input.addEventListener("change",e=>setDone(e.target.dataset.task,e.target.checked)));
 const pct=total?Math.round(done/total*100):0;$("#todayPercent").textContent=pct+"%";$("#todayProgressBar").style.width=pct+"%";
}
function renderWorkouts(){
 $("#workoutArea").innerHTML=workouts.map(w=>`<article class="workout-card"><span class="dayline">${w.day}</span><h3>${w.name}</h3><p><b>Objetivo:</b> ${w.goal}</p><p><b>Aquecimento:</b> ${w.warm}</p><table class="exercise-table"><thead><tr><th>EXERCÍCIO</th><th>SÉRIES</th><th>REPS/TEMPO</th></tr></thead><tbody>${w.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table><p><b>Finalização:</b> ${w.finish}</p></article>`).join("");
}
function renderMind(which="emocional"){
 const m=mindContent[which];$("#mindArea").innerHTML=`<div class="content-card"><h3>${m.title}</h3><p>${m.intro}</p></div>${m.blocks.map(([title,body])=>`<article class="content-card"><h3>${title}</h3><p>${body}</p></article>`).join("")}<div class="safety-note">${m.note}</div>`;
}
$$(".segment").forEach(b=>b.addEventListener("click",()=>{$$(".segment").forEach(x=>x.classList.toggle("active",x===b));renderMind(b.dataset.mind);}));
$("#saveGratitude").addEventListener("click",()=>{data.gratitude[dateKey()]=$("#gratitudeInput").value.trim();persist();toast("Reflexão salva neste dispositivo.");});
const scoreNames=["Disciplina","Concentração","Autocontrole","Consistência","Recuperação","Organização"];
function renderScores(){const existing=data.weekly[weekKey()]||{};$("#scoreFields").innerHTML=scoreNames.map(n=>`<label class="score-row"><span>${n}</span><input type="number" min="0" max="10" step="1" inputmode="numeric" data-score="${n}" value="${existing.scores?.[n]??""}" placeholder="0–10"></label>`).join("");$("#weeklyReflection").value=existing.note||"";}
function weekKey(){const d=new Date();const first=new Date(d.getFullYear(),0,1);const days=Math.floor((d-first)/86400000);return `${d.getFullYear()}-S${Math.ceil((days+first.getDay()+1)/7)}`;}
$("#saveWeekly").addEventListener("click",()=>{const scores={};let invalid=false;$$("[data-score]").forEach(i=>{if(i.value!==""&&(Number(i.value)<0||Number(i.value)>10)){invalid=true;}scores[i.dataset.score]=i.value===""?null:Number(i.value)});if(invalid){toast("Use notas entre 0 e 10.");return;}data.weekly[weekKey()]={scores,note:$("#weeklyReflection").value.trim(),savedAt:new Date().toISOString()};persist();renderProgress();toast("Avaliação semanal salva.");});
function renderProgress(){
 let taskCount=0,activeDays=0;Object.entries(data.checks).forEach(([date,checks])=>{const count=Object.values(checks).filter(Boolean).length;taskCount+=count;if(count>0)activeDays++;});$("#tasksTotal").textContent=taskCount;$("#daysActive").textContent=activeDays;
 const rows=Object.entries(data.weekly).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,6);$("#historyList").innerHTML=rows.length?rows.map(([week,v])=>`<div class="history-row"><span>${week}</span><span>${scoreNames.filter(n=>v.scores?.[n]!==null&&v.scores?.[n]!==undefined).length} notas registradas</span></div>`).join(""):'<div class="empty">Ainda não há avaliações salvas.</div>';
}
$("#exportButton").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="projeto-evolucao-backup.json";a.click();URL.revokeObjectURL(url);toast("Backup preparado.");});
$("#importInput").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const parsed=JSON.parse(await f.text());if(typeof parsed!=="object"||parsed===null)throw new Error();data=parsed;data.checks||={};data.gratitude||={};data.weekly||={};persist();renderAll();toast("Backup importado.");}catch{toast("Arquivo de backup inválido.");}e.target.value="";});
$("#resetButton").addEventListener("click",()=>{if(confirm("Tem certeza? Isso apagará os dados salvos neste navegador. Exporte um backup antes, se quiser guardar seu histórico.")){data={checks:{},gratitude:{},weekly:{}};persist();renderAll();toast("Dados locais apagados.");}});
function renderAll(){renderToday();renderWorkouts();renderMind();renderScores();renderProgress();$("#gratitudeInput").value=data.gratitude[dateKey()]||"";}
renderAll();

let deferredPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("#installButton").hidden=false;});
$("#installButton").addEventListener("click",async()=>{if(!deferredPrompt){toast("Use o menu do navegador e escolha Adicionar à tela inicial.");return;}deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("#installButton").hidden=true;});
if("serviceWorker" in navigator && (location.protocol==="https:"||location.hostname==="localhost")){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));}
