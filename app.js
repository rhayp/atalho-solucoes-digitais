/* =====================================================
   CONFIGURAÇÃO: preencha com os SEUS dados de contato.
   whatsapp: só números, com 55 + DDD. Ex.: "5511987654321"
   email:    ex.: "contato@suaempresa.com.br"
   Deixe "" (vazio) o que não quiser mostrar.
   ===================================================== */
const CONFIG = {
  whatsapp: "5562986274575",
  email: "pradorhaynara1@gmail.com"
};

(() => {
"use strict";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const PAINS=[["wa","Responder WhatsApp o dia todo"],["pl","Planilhas copiadas à mão"],["site","Site fraco ou inexistente"],["rel","Relatórios que demoram"],["ag","Agenda e confirmações"],["cob","Cobranças e lembretes"]];
const REC={wa:"Assistente de IA no WhatsApp que responde dúvidas e qualifica clientes",pl:"Integração entre sistemas para acabar com o copia-e-cola",site:"Site rápido, com página de serviços e captura de contatos",rel:"Painel de indicadores que se atualiza sozinho",ag:"Agendamento online com confirmação automática",cob:"Régua de cobrança automática por e-mail e WhatsApp"};
const SVC=[
 ["Sites e landing pages","M8 12h40v32H8zM8 20h40M14 16h2M19 16h2",["Rápidos no celular e bem posicionados no Google","Páginas de venda e captura de contatos","Integração com WhatsApp e agenda"],"Para quem precisa ser encontrado e passar confiança"],
 ["Automação de processos","M12 28a8 8 0 1 0 16 0a8 8 0 1 0-16 0M36 14l8 8-8 8M44 22H30M20 36v10h24",["Pedidos, estoque e planilhas conversando sozinhos","Emissão de documentos e e-mails automáticos","Integração entre os sistemas que você já usa"],"Para quem repete a mesma tarefa todo dia"],
 ["Assistentes de IA","M10 14h36v22H26l-10 8v-8h-6zM20 25h2M28 25h2M36 25h2",["Atendimento 24h no WhatsApp e no site","Respostas com base nas informações da sua empresa","Passa para um humano quando precisa"],"Para quem perde cliente por demora na resposta"],
 ["Painéis de dados","M10 46V10M10 46h38M18 40V30M26 40V22M34 40V26M42 40V16",["Vendas, caixa e metas num só lugar","Atualização automática, sem montar relatório","Acesso pelo celular"],"Para quem decide no escuro ou no feeling"]];
const SET={
 "Clínicas e consultórios":[["Agenda sem faltas","Confirmação e lembrete automáticos pelo WhatsApp, com reagendamento."],["Pré-atendimento","Assistente que tira dúvidas sobre convênios, preparo e horários."],["Pós-consulta","Pesquisa de satisfação e lembrete de retorno."]],
 "Lojas e e-commerce":[["Estoque integrado","Venda na loja física e online baixando o mesmo estoque."],["Carrinho abandonado","Mensagem automática para quem não concluiu a compra."],["Atendimento","Respostas sobre prazo, troca e rastreio a qualquer hora."]],
 "Restaurantes e delivery":[["Cardápio digital","Pedido direto, sem taxa de aplicativo, com envio para a cozinha."],["Clientes fiéis","Programa de pontos e mensagens de aniversário."],["Custos","Painel de vendas por prato e horário."]],
 "Serviços e consultorias":[["Propostas","Orçamentos gerados a partir de um formulário em minutos."],["Captação","Site com conteúdo e formulário que leva o contato direto ao CRM."],["Onboarding","Contrato, cobrança e boas-vindas disparados sozinhos."]],
 "Indústria e distribuição":[["Pedidos de representantes","Formulário que alimenta o sistema sem redigitação."],["Produção","Painel com o andamento de cada pedido."],["Cobrança","Régua automática de lembretes de vencimento."]],
 "Imobiliárias e construtoras":[["Leads","Assistente que qualifica interessados e agenda visitas."],["Vitrine","Site com imóveis filtráveis e atualizados."],["Documentação","Checklist e coleta de documentos online."]]};
const FAQ=[["Preciso trocar os sistemas que já uso?","Quase nunca. O normal é conectar o que você já tem (planilhas, ERP, WhatsApp, e-mail) e automatizar o caminho entre eles."],
 ["Quanto custa?","Depende do tamanho do problema. Depois do diagnóstico você recebe um valor fechado. Projetos pequenos começam pequenos, e você pode crescer por etapas."],
 ["Em quanto tempo fica pronto?","Uma landing page ou automação simples leva poucas semanas. Projetos maiores são divididos em entregas semanais, para você já usar partes funcionando."],
 ["Minha equipe não é de tecnologia. Vai conseguir usar?","Esse é o objetivo: tudo é pensado para quem usa no dia a dia, com treinamento e um guia simples ao final."],
 ["E os dados dos meus clientes?","São tratados com cuidado e de acordo com a LGPD. Acessos e contas ficam no nome da sua empresa."],
 ["E se der problema depois?","Há um período de suporte incluso e, se quiser, um plano mensal de manutenção e melhorias."]];

/* ---------- estado da calculadora (validado ao carregar) ---------- */
const RATES=[.4,.6,.8];
const isPain=k=>PAINS.some(p=>p[0]===k);
const clamp=(v,a,b,d)=>{v=Number(v);return Number.isFinite(v)?Math.min(b,Math.max(a,Math.round(v))):d};
let st={h:8,p:4,c:35,r:.6,pains:["wa","pl"]};
try{
  const s=JSON.parse(localStorage.getItem("atalho-calc")||"null");
  if(s&&typeof s==="object")st={h:clamp(s.h,1,30,8),p:clamp(s.p,1,40,4),c:clamp(s.c,15,200,35),r:RATES.includes(s.r)?s.r:.6,pains:Array.isArray(s.pains)?s.pains.filter(isPain):st.pains};
}catch(e){}

const brl=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
const num=v=>Math.round(v).toLocaleString("pt-BR");

/* ---------- conteúdo fixo (somente textos deste arquivo) ---------- */
$("#pains").innerHTML=PAINS.map(([k,t])=>`<label><input type="checkbox" value="${k}">${t}</label>`).join("");
$("#svc").innerHTML=SVC.map(([t,d,l,f])=>`<article class="card"><svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="30" y="30" width="22" height="22" fill="#ffe600" stroke="none" opacity=".9"/><path d="${d}"/></svg><h3>${t}</h3><ul>${l.map(x=>`<li>${x}</li>`).join("")}</ul><div class="for">${f}</div></article>`).join("");
$("#faq").innerHTML=FAQ.map(([q,a],i)=>`<details${i?"":" open"}><summary>${q}</summary><p>${a}</p></details>`).join("");
const sk=Object.keys(SET);
$("#tags").innerHTML=sk.map((k,i)=>`<button type="button" data-k="${i}">${k}</button>`).join("");
$("#s").innerHTML=sk.map(k=>`<option>${k}</option>`).join("")+"<option>Outro</option>";
const showSet=i=>{$$("#tags button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.k==i)));$("#ex").innerHTML=SET[sk[i]].map(([t,d])=>`<div><h3>${t}</h3><p>${d}</p></div>`).join("");};
$("#tags").addEventListener("click",e=>{const b=e.target.closest("button");if(b){showSet(b.dataset.k);$("#s").selectedIndex=+b.dataset.k}});
showSet(0);
$("#yr").textContent=new Date().getFullYear();

/* ---------- contato (dados do CONFIG, sempre como texto) ---------- */
const wa=String(CONFIG.whatsapp||"").replace(/\D/g,"");
const waOk=/^\d{12,13}$/.test(wa);
const em=String(CONFIG.email||"").trim();
const emOk=/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(em);
const ci=$("#cinfo");
if(waOk){const d=document.createElement("span");d.textContent="WhatsApp: +"+wa.replace(/^(\d{2})(\d{2})(\d{4,5})(\d{4})$/,"$1 $2 $3-$4");ci.append(d)}
if(emOk){const d=document.createElement("span");d.textContent="E-mail: "+em;ci.append(d)}
if(!waOk&&!emOk){const d=document.createElement("span");d.textContent="Contato direto em breve. Use o formulário ao lado e copie a mensagem.";ci.append(d)}

/* ---------- calculadora ---------- */
let res={tot:0,rec:0,val:0};
function calc(){
  for(const k of["h","p","c"])$("#"+k).value=st[k];
  $("#ho").textContent=st.h+" h";$("#po").textContent=st.p;$("#co").textContent=brl(st.c);
  $$(".seg button").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.r===st.r)));
  $$("#pains input").forEach(i=>i.checked=st.pains.includes(i.value));
  const tot=st.h*st.p*4.33, rec=tot*st.r, val=rec*st.c;
  res={tot,rec,val};
  $("#hm").textContent=num(rec);
  $("#rm").textContent=brl(val);
  $("#ra").textContent=`${brl(val*12)} por ano · o equivalente a ${(rec/176).toLocaleString("pt-BR",{maximumFractionDigits:1})} pessoa(s) em tempo integral`;
  $("#bars").innerHTML=`<div class="bar"><span>Hoje, à mão</span><div><i style="width:100%"></i></div><b>${num(tot)} h</b></div><div class="bar"><span>Com o atalho</span><div class="y"><i style="width:${Math.round((1-st.r)*100)}%"></i></div><b>${num(tot-rec)} h</b></div>`;
  const r=st.pains.length?st.pains.map(k=>REC[k]):["Marque o que incomoda para ver uma sugestão"];
  $("#rec").innerHTML=r.map(x=>`<li>${x}</li>`).join("");
  try{localStorage.setItem("atalho-calc",JSON.stringify(st))}catch(e){}
}
for(const k of["h","p","c"])$("#"+k).addEventListener("input",e=>{st[k]=+e.target.value;calc()});
$(".seg").addEventListener("click",e=>{const b=e.target.closest("button");if(b){st.r=+b.dataset.r;calc()}});
$("#pains").addEventListener("change",()=>{st.pains=$$("#pains input:checked").map(i=>i.value);calc()});
$("#send").addEventListener("click",()=>{
  if(!$("#m").value.trim()){
    const p=st.pains.map(k=>{const t=PAINS.find(x=>x[0]===k)[1];return t[0].toLowerCase()+t.slice(1)});
    $("#m").value=`Hoje temos cerca de ${num(res.tot)} horas por mês em tarefas repetitivas (${st.p} pessoa(s)).`+(p.length?` O que mais incomoda: ${p.join(", ")}.`:"");
  }
  setTimeout(()=>$("#n").focus({preventScroll:true}),400);
});
calc();

/* ---------- formulário: nada é enviado a servidor algum ---------- */
const clean=v=>v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g,"").trim();
$("#n").addEventListener("input",()=>{$("#n").removeAttribute("aria-invalid");$("#ne").hidden=true});
$("#ok").addEventListener("change",()=>{$("#ok").removeAttribute("aria-invalid");$("#oke").hidden=true});
$("#fm").addEventListener("submit",e=>{
  e.preventDefault();
  const n=clean($("#n").value).slice(0,80);
  if(!n){$("#n").setAttribute("aria-invalid","true");$("#ne").hidden=false;$("#n").focus();return}
  if(!$("#ok").checked){$("#ok").setAttribute("aria-invalid","true");$("#oke").hidden=false;$("#ok").focus();return}
  const emp=clean($("#e").value).slice(0,80);
  const msg=clean($("#m").value).slice(0,1500);
  const txt=`Olá! Sou ${n}${emp?", da "+emp:""} (${$("#s").value}, ${$("#t").value}).\nGostaria de agendar o diagnóstico gratuito.`+(msg?`\n\n${msg}`:"");
  $("#msg").textContent=txt;
  const w=$("#wa"), m=$("#ml");
  w.hidden=!waOk; m.hidden=!emOk;
  if(waOk)w.href=`https://wa.me/${wa}?text=${encodeURIComponent(txt)}`;
  if(emOk)m.href=`mailto:${encodeURIComponent(em).replace("%40","@")}?subject=${encodeURIComponent("Diagnóstico gratuito")}&body=${encodeURIComponent(txt)}`;
  $("#out").hidden=false;
  $("#out").scrollIntoView({block:"nearest"});
});
$("#cp").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText($("#msg").textContent);$("#cp").textContent="Copiada!"}
  catch(e){const r=document.createRange();r.selectNodeContents($("#msg"));const s=getSelection();s.removeAllRanges();s.addRange(r);$("#cp").textContent="Texto selecionado: use Ctrl+C"}
});
})();
