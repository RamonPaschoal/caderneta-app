/* Caderneta da Criança
   Os dados NÃO ficam neste código: ficam num arquivo dados.json dentro de um
   repositório PRIVADO do GitHub, lido e gravado com uma chave de acesso (token)
   que cada aparelho guarda só para si.                                        */

// ------------------------------------------------------------------
// Calendário Nacional de Vacinação (SUS/PNI) — referência. Confira sempre no posto.
// ------------------------------------------------------------------
const CALENDARIO = [
  { id: "bcg",       vacina: "BCG",                              dose: "Dose única",  meses: 0 },
  { id: "hepb-0",    vacina: "Hepatite B",                       dose: "Ao nascer",   meses: 0 },
  { id: "penta-1",   vacina: "Pentavalente (DTP+Hib+HB)",        dose: "1ª dose",     meses: 2 },
  { id: "vip-1",     vacina: "VIP (Poliomielite inativada)",     dose: "1ª dose",     meses: 2 },
  { id: "pneumo-1",  vacina: "Pneumocócica 20-valente",          dose: "1ª dose",     meses: 2 },
  { id: "rota-1",    vacina: "Rotavírus humano",                 dose: "1ª dose",     meses: 2 },
  { id: "menc-1",    vacina: "Meningocócica C",                  dose: "1ª dose",     meses: 3 },
  { id: "acwy-part-1", vacina: "Meningocócica ACWY",            dose: "1ª dose",     meses: 3, obs: "Particular" },
  { id: "penta-2",   vacina: "Pentavalente (DTP+Hib+HB)",        dose: "2ª dose",     meses: 4 },
  { id: "vip-2",     vacina: "VIP (Poliomielite inativada)",     dose: "2ª dose",     meses: 4 },
  { id: "pneumo-2",  vacina: "Pneumocócica 20-valente",          dose: "2ª dose",     meses: 4 },
  { id: "rota-2",    vacina: "Rotavírus humano",                 dose: "2ª dose",     meses: 4 },
  { id: "menc-2",    vacina: "Meningocócica C",                  dose: "2ª dose",     meses: 5 },
  { id: "penta-3",   vacina: "Pentavalente (DTP+Hib+HB)",        dose: "3ª dose",     meses: 6 },
  { id: "vip-3",     vacina: "VIP (Poliomielite inativada)",     dose: "3ª dose",     meses: 6 },
  { id: "covid-1",   vacina: "Covid-19",                         dose: "1ª dose",     meses: 6 },
  { id: "flu-1",     vacina: "Influenza (gripe)",                dose: "1ª dose",     meses: 6, obs: "Depois, 1 dose por ano na campanha" },
  { id: "flu-2",     vacina: "Influenza (gripe)",                dose: "2ª dose",     meses: 7 },
  { id: "covid-2",   vacina: "Covid-19",                         dose: "2ª dose",     meses: 7 },
  { id: "fa-1",      vacina: "Febre amarela",                    dose: "1ª dose",     meses: 9 },
  { id: "covid-3",   vacina: "Covid-19",                         dose: "3ª dose",     meses: 9 },
  { id: "scr-1",     vacina: "Tríplice viral (sarampo, caxumba, rubéola)", dose: "1ª dose", meses: 12 },
  { id: "pneumo-r",  vacina: "Pneumocócica 20-valente",          dose: "Reforço",     meses: 12 },
  { id: "mening-r",  vacina: "Meningocócica ACWY / C",           dose: "Reforço",     meses: 12 },
  { id: "dtp-r1",    vacina: "DTP (tríplice bacteriana)",        dose: "1º reforço",  meses: 15 },
  { id: "vip-r",     vacina: "VIP (Poliomielite inativada)",     dose: "Reforço",     meses: 15 },
  { id: "hepa",      vacina: "Hepatite A",                       dose: "Dose única",  meses: 15 },
  { id: "tetra",     vacina: "Tetra viral (SCR + varicela)",     dose: "Dose única",  meses: 15 },
  { id: "dtp-r2",    vacina: "DTP (tríplice bacteriana)",        dose: "2º reforço",  meses: 48 },
  { id: "fa-r",      vacina: "Febre amarela",                    dose: "Reforço",     meses: 48 },
  { id: "varicela-2",vacina: "Varicela",                         dose: "2ª dose",     meses: 48 },
  { id: "hpv",       vacina: "HPV quadrivalente",                dose: "Dose única",  meses: 108 },
  { id: "menacwy",   vacina: "Meningocócica ACWY",               dose: "Dose única",  meses: 132 },
];

// ------------------------------------------------------------------
// Marcos do desenvolvimento (baseado na Caderneta da Criança — vigilância do desenvolvimento)
// ------------------------------------------------------------------
const MARCOS_POR_IDADE = [
  [1,  ["Postura: pernas e braços fletidos, cabeça lateralizada", "Observa um rosto", "Reage ao som", "Eleva a cabeça (de bruços)"]],
  [2,  ["Sorriso social quando estimulada", "Abre as mãos", "Emite sons", "Movimenta ativamente os membros"]],
  [4,  ["Responde ativamente ao contato social", "Segura objetos", "Emite sons (balbucia)", "De bruços, levanta a cabeça apoiando nos antebraços"]],
  [6,  ["Busca ativa de objetos", "Leva objetos à boca", "Localiza o som", "Muda de posição ativamente (rola)"]],
  [9,  ["Brinca de esconde-achou", "Transfere objetos de uma mão para outra", "Duplica sílabas (papa, mama)", "Senta-se sem apoio"]],
  [12, ["Imita gestos (tchau, bater palmas)", "Faz pinça (polegar e indicador)", "Produz 'jargão'", "Anda com apoio"]],
  [15, ["Mostra o que quer", "Coloca blocos na caneca", "Diz uma palavra", "Anda sem apoio"]],
  [18, ["Usa colher ou garfo", "Constrói torre de 2 cubos", "Fala 3 palavras", "Anda para trás"]],
  [24, ["Tira a roupa", "Constrói torre de 3 cubos", "Aponta 2 figuras", "Chuta a bola"]],
  [30, ["Veste-se com supervisão", "Constrói torre de 6 cubos", "Frases com 2 palavras", "Pula com ambos os pés"]],
  [36, ["Brinca com outras crianças", "Imita linha vertical", "Reconhece 2 ações", "Arremessa a bola"]],
];
const MARCOS = MARCOS_POR_IDADE.flatMap(([meses, lista]) => lista.map((marco, i) => ({ id: `m${meses}-${i}`, marco, meses })));

// Mediana OMS (meninas) — referência aproximada para o gráfico
const REF_OMS = {
  peso:   [[0,3.2],[1,4.2],[2,5.1],[3,5.8],[4,6.4],[5,6.9],[6,7.3],[7,7.6],[8,7.9],[9,8.2],[10,8.5],[11,8.7],[12,8.9],[15,9.6],[18,10.2],[21,10.9],[24,11.5],[30,12.7],[36,13.9],[48,16.1],[60,18.2]],
  altura: [[0,49.1],[1,53.7],[2,57.1],[3,59.8],[4,62.1],[5,64.0],[6,65.7],[7,67.3],[8,68.7],[9,70.1],[10,71.5],[11,72.8],[12,74.0],[15,77.5],[18,80.7],[21,83.7],[24,86.4],[30,90.7],[36,95.1],[48,102.7],[60,109.4]],
  pc:     [[0,33.9],[1,36.5],[2,38.3],[3,39.5],[4,40.6],[5,41.5],[6,42.2],[7,42.8],[8,43.4],[9,43.8],[10,44.2],[11,44.6],[12,44.9],[15,45.7],[18,46.2],[21,46.7],[24,47.2],[36,48.0]],
};

// ------------------------------------------------------------------
// Armazenamento
// ------------------------------------------------------------------
const CFG_KEY = "caderneta-config";     // { token, repo } — só neste aparelho
const CACHE_KEY = "caderneta-cache";    // última cópia dos dados (para abrir rápido / sem internet)
const PEND_KEY = "caderneta-pendente";  // há alterações que ainda não subiram
const OLD_KEY = "caderneta-app-v1";     // versão antiga (dados só no navegador)
const ARQUIVO = "dados.json";
const LISTAS = ["triagens", "medidas", "vacinas", "consultas", "marcos", "alergias", "medicamentos", "intercorrencias", "laudos"];

let cfg = lerJSON(CFG_KEY) || {};
let DB = normalizar(lerJSON(CACHE_KEY));
let sha = null;
let sync = { estado: cfg.token ? "carregando" : "desconectado", msg: "" };
let abaAtual = "inicio";
let graficoAtual = "peso";
let fila = Promise.resolve();

function lerJSON(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }
function normalizar(d) {
  d = d && typeof d === "object" ? d : {};
  d.perfil = d.perfil || {};
  d.feitos = d.feitos || {};
  LISTAS.forEach(n => {
    d[n] = Array.isArray(d[n]) ? d[n] : [];
    d[n].forEach((x, i) => { if (!x._id) x._id = `${n}-${i}-${Math.random().toString(36).slice(2, 7)}`; });
  });
  d.medidas.forEach(emKg);
  if (d.perfil.pesoNascer > 100) d.perfil.pesoNascer = d.perfil.pesoNascer / 1000;
  return d;
}
// Peso digitado em gramas (ex.: 3815) vira quilos (3,815)
function emKg(m) { if (m && Number(m.peso) > 100) m.peso = Number(m.peso) / 1000; return m; }
function guardarCache() { localStorage.setItem(CACHE_KEY, JSON.stringify(DB)); }

function lista(nome) { return (DB[nome] || []).slice(); }
function perfil() { return DB.perfil || {}; }
function novoId() { return "a-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function chaveFeito(c) { return `${c.data}|${c.titulo}`; }

// Cada alteração é uma "operação" que pode ser reaplicada com segurança
// (se outra pessoa salvou ao mesmo tempo, baixamos a versão nova e reaplicamos).
function addItem(nome, obj) {
  const item = { ...obj, _id: novoId() };
  mudar(d => { if (!d[nome].some(x => x._id === item._id)) d[nome].push(item); }, `Adiciona ${nome}`);
}
function delItem(nome, id) { mudar(d => { d[nome] = d[nome].filter(x => x._id !== id); }, `Remove ${nome}`); }
function updItem(nome, id, obj) { mudar(d => { d[nome] = d[nome].map(x => x._id === id ? { ...x, ...obj } : x); }, `Edita ${nome}`); }

// Junta duas versões (usado ao importar a versão antiga ou alterações feitas sem internet)
function juntar(base, extra) {
  extra = normalizar(JSON.parse(JSON.stringify(extra || {})));
  LISTAS.forEach(n => extra[n].forEach(x => {
    const i = base[n].findIndex(y => y._id === x._id);
    if (i < 0) base[n].push(x); else base[n][i] = { ...base[n][i], ...x };
  }));
  for (const [k, v] of Object.entries(extra.perfil)) if (v !== "" && v != null) base.perfil[k] = v;
  Object.assign(base.feitos, extra.feitos);
  return base;
}

// ------------------------------------------------------------------
// GitHub
// ------------------------------------------------------------------
async function gh(caminho, opts = {}) {
  return fetch("https://api.github.com" + caminho, {
    ...opts, cache: "no-store",
    headers: { Authorization: "Bearer " + cfg.token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(opts.headers || {}) },
  });
}
function b64dec(s) { const bin = atob(s.replace(/\s/g, "")); return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))); }
function b64enc(str) {
  const b = new TextEncoder().encode(str); let bin = "";
  for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
  return btoa(bin);
}
function erroHttp(r) {
  if (r.status === 401) return "Chave de acesso inválida ou vencida. Gere uma nova na aba Conexão.";
  if (r.status === 403) return "A chave não tem permissão para gravar (precisa de Contents: Read and write).";
  if (r.status === 404) return "Repositório não encontrado ou a chave não tem acesso a ele.";
  return `Erro do GitHub (${r.status}).`;
}
async function baixar() {
  const r = await gh(`/repos/${cfg.repo}/contents/${ARQUIVO}`);
  if (r.status === 404) {
    const repo = await gh(`/repos/${cfg.repo}`);
    if (repo.ok) return { data: normalizar({}), sha: null }; // repositório existe, arquivo ainda não
    throw new Error(erroHttp(repo));
  }
  if (!r.ok) throw new Error(erroHttp(r));
  const j = await r.json();
  return { data: normalizar(JSON.parse(b64dec(j.content))), sha: j.sha };
}
function status(estado, msg = "") { sync = { estado, msg }; desenharStatus(); }

async function sincronizar() {
  if (!cfg.token) return;
  status("carregando");
  try {
    const { data, sha: s } = await baixar();
    sha = s;
    if (localStorage.getItem(PEND_KEY)) {           // havia alterações locais que não subiram
      DB = juntar(data, DB); guardarCache(); render();
      await enviar(() => {}, "Envia alterações feitas sem internet");
    } else { DB = data; guardarCache(); status("ok"); render(); }
    migrarAntigo();
  } catch (e) {
    status(e instanceof TypeError ? "offline" : "erro", e instanceof TypeError ? "Sem conexão — mostrando a última cópia salva." : e.message);
    render();
  }
}

// Com o app aberto na tela, confere de tempos em tempos se outro aparelho salvou algo.
// Só redesenha quando há novidade, para não atrapalhar quem está lendo ou digitando.
const INTERVALO_MS = 60000;
const ocupado = () => sync.estado === "salvando" || sync.estado === "carregando";
async function verificarNovidades() {
  if (!cfg.token || document.visibilityState !== "visible" || ocupado()) return;
  const antes = sha, chave = cfg.token;
  try {
    const novo = await baixar();
    // Se algo foi salvo (ou o aparelho foi desconectado) durante a consulta, esta resposta já está velha
    if (cfg.token !== chave || ocupado() || sha !== antes) return;
    if (localStorage.getItem(PEND_KEY)) return sincronizar();   // ficou algo sem enviar: tenta de novo
    if (novo.sha !== sha) { DB = novo.data; sha = novo.sha; guardarCache(); status("ok"); render(); }
    else if (sync.estado !== "ok") status("ok");
  } catch (e) {
    if (cfg.token !== chave || ocupado()) return;
    status(e instanceof TypeError ? "offline" : "erro", e instanceof TypeError ? "Sem conexão — mostrando a última cópia salva." : e.message);
  }
}

function mudar(op, msg) {
  op(DB); guardarCache(); render();
  if (!cfg.token) return;
  localStorage.setItem(PEND_KEY, "1");
  fila = fila.then(() => enviar(op, msg)).catch(() => {});
}

async function enviar(op, msg) {
  status("salvando");
  try {
    for (let t = 0; t < 5; t++) {
      op(DB);
      const corpo = { message: msg || "Atualiza caderneta", content: b64enc(JSON.stringify(DB, null, 2)) };
      if (sha) corpo.sha = sha;
      const r = await gh(`/repos/${cfg.repo}/contents/${ARQUIVO}`, { method: "PUT", body: JSON.stringify(corpo) });
      if (r.ok) {
        sha = (await r.json()).content.sha;
        localStorage.removeItem(PEND_KEY); guardarCache(); status("ok");
        return;
      }
      if (r.status === 409 || r.status === 422) {   // alguém salvou antes: pega a versão nova e reaplica
        const novo = await baixar(); DB = novo.data; sha = novo.sha; guardarCache(); render();
        continue;
      }
      throw new Error(erroHttp(r));
    }
    throw new Error("Não foi possível salvar depois de várias tentativas.");
  } catch (e) {
    status(e instanceof TypeError ? "offline" : "erro", e instanceof TypeError ? "Sem conexão — a alteração ficou guardada e sobe quando a internet voltar." : e.message);
  }
}

async function conectar(token, repoInformado) {
  cfg = { token: token.trim() };
  const u = await gh("/user");
  if (!u.ok) { cfg = {}; throw new Error(erroHttp(u)); }
  const login = (await u.json()).login;
  cfg.repo = (repoInformado || "").trim() || `${login}/caderneta-dados`;
  const { data, sha: s } = await baixar();
  sha = s;
  localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
  // Se este aparelho já tinha dados guardados de antes, junta (sem apagar nada)
  const local = lerJSON(CACHE_KEY);
  DB = local ? juntar(data, local) : data;
  guardarCache(); status("ok"); abaAtual = "inicio"; render();
  if (local) mudar(() => {}, "Junta dados deste aparelho");
  migrarAntigo();
}

// Versão antiga do app guardava tudo só no navegador: sobe esses dados uma única vez
function migrarAntigo() {
  const antigo = lerJSON(OLD_KEY);
  if (!antigo || !cfg.token) return;
  localStorage.setItem(OLD_KEY + "-backup", JSON.stringify(antigo)); // cópia de segurança, nunca apagada
  localStorage.removeItem(OLD_KEY);
  mudar(d => { juntar(d, antigo); }, "Importa dados da versão antiga do app");
}

function desconectar() {
  localStorage.removeItem(CFG_KEY); localStorage.removeItem(CACHE_KEY); localStorage.removeItem(PEND_KEY);
  cfg = {}; DB = normalizar(null); sha = null; status("desconectado"); render();
}

// ------------------------------------------------------------------
// Datas
// ------------------------------------------------------------------
const MESES = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
function pd(s) { if (!s) return null; const [y, m, d] = String(s).split("-").map(Number); if (!y) return null; return new Date(y, (m || 1) - 1, d || 1); }
function fd(s) { const d = s instanceof Date ? s : pd(s); return d ? d.toLocaleDateString("pt-BR") : "—"; }
function hoje() { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); }
function iso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
function addMeses(d, m) { const r = new Date(d.getFullYear(), d.getMonth() + m, d.getDate()); if (r.getDate() !== d.getDate()) r.setDate(0); return r; }
function difDias(a, b) { return Math.round((b - a) / 86400000); }
function idadeMeses(nasc, em) { return difDias(nasc, em) / 30.4375; }
function partesIdade(nasc, em) {
  let y = em.getFullYear() - nasc.getFullYear(), m = em.getMonth() - nasc.getMonth(), d = em.getDate() - nasc.getDate();
  if (d < 0) { m--; d += new Date(em.getFullYear(), em.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  return { y, m, d };
}
function textoIdade(nasc, em = hoje()) {
  if (!nasc) return "";
  const { y, m, d } = partesIdade(nasc, em);
  const p = [];
  if (y) p.push(`${y} ${y > 1 ? "anos" : "ano"}`);
  if (m) p.push(`${m} ${m > 1 ? "meses" : "mês"}`);
  if (d || !p.length) p.push(`${d} ${d === 1 ? "dia" : "dias"}`);
  return p.length > 1 ? p.slice(0, -1).join(", ") + " e " + p[p.length - 1] : p[0];
}
function rotuloIdadeMeses(m) {
  if (m === 0) return "Ao nascer";
  if (m < 24) return `${m} ${m > 1 ? "meses" : "mês"}`;
  if (m % 12 === 0) return `${m / 12} anos`;
  return `${Math.floor(m / 12)} anos e ${m % 12} meses`;
}
function emDias(n) {
  if (n === 0) return "hoje";
  if (n === 1) return "amanhã";
  if (n === -1) return "ontem";
  if (n > 0) return `em ${n} dias`;
  return `há ${-n} dias`;
}

// ------------------------------------------------------------------
// Utilidades
// ------------------------------------------------------------------
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (v, casas = 2) => (v == null || v === "" || isNaN(v)) ? "—" : Number(v).toLocaleString("pt-BR", { maximumFractionDigits: casas });
const origemTag = x => x.origem === "caderneta" ? `<span class="origem" title="Veio das fotos da caderneta">📒</span>` : "";
const btnDel = (nome, x) => x._id ? `<button class="btn del" data-del="${esc(nome)}" data-id="${esc(x._id)}" title="Excluir">✕</button>` : "";
const porData = (a, b) => (a.data || "").localeCompare(b.data || "");

function statusVacinas() {
  const p = perfil(), nasc = pd(p.nascimento), t = hoje();
  const aplicadas = lista("vacinas");
  return CALENDARIO.map(v => {
    const ap = aplicadas.find(a => a.id === v.id);
    const prevista = nasc ? addMeses(nasc, v.meses) : null;
    let st = "futura", dias = null;
    if (ap) st = "aplicada";
    else if (!prevista) st = "sem-data";
    else { dias = difDias(t, prevista); st = dias < 0 ? "atrasada" : dias <= 45 ? "proxima" : "futura"; }
    return { ...v, ap, prevista, st, dias };
  });
}
const TAG_VAC = {
  aplicada: '<span class="tag t-ok">Aplicada</span>',
  atrasada: '<span class="tag t-err">Pendente</span>',
  proxima:  '<span class="tag t-warn">Em breve</span>',
  futura:   '<span class="tag t-neutro">Futura</span>',
  "sem-data": '<span class="tag t-neutro">—</span>',
};

function lembretes() {
  const t = hoje(), feitos = DB.feitos || {};
  return lista("consultas")
    .filter(c => c.data && pd(c.data) >= t && !feitos[chaveFeito(c)])
    .sort(porData);
}

// ------------------------------------------------------------------
// Render
// ------------------------------------------------------------------
function render() {
  const p = perfil(), nasc = pd(p.nascimento);
  const conectado = !!cfg.token;
  document.getElementById("nomeTopo").textContent = p.nome || "Caderneta da Criança";
  document.getElementById("idadeTopo").textContent = !conectado ? "Conecte este aparelho para ver os dados" : nasc ? `${textoIdade(nasc)} · nasceu em ${fd(nasc)}` : "Preencha o perfil ou mande as fotos da caderneta";
  document.title = p.nome ? `Caderneta · ${p.nome}` : "Caderneta da Criança";
  document.getElementById("abas").hidden = !conectado;
  document.querySelectorAll("#abas button").forEach(b => b.classList.toggle("ativa", b.dataset.aba === abaAtual));
  const telas = { inicio, crescimento, vacinas, consultas, laudos, desenvolvimento, saude, perfil: telaPerfil, backup: telaConexao };
  document.getElementById("app").innerHTML = conectado ? telas[abaAtual]() : telaConectar();
  desenharStatus();
}

function desenharStatus() {
  const el = document.getElementById("sync");
  if (!el) return;
  const m = {
    ok: ["✓ Sincronizado", "t-ok"], salvando: ["Salvando…", "t-info"], carregando: ["Atualizando…", "t-info"],
    offline: ["Sem conexão", "t-warn"], erro: ["Erro ao sincronizar", "t-err"], desconectado: ["", ""],
  }[sync.estado] || ["", ""];
  el.className = "tag " + m[1];
  el.textContent = m[0];
  el.title = sync.msg || "";
  el.hidden = !m[0];
}

function telaConectar(erro = "") {
  return `<div class="card" style="max-width:640px;margin:20px auto">
    <h2>🔒 Conectar este aparelho</h2>
    <p class="muted">Os dados da caderneta ficam num repositório <b>privado</b> do GitHub. Para ver e editar neste aparelho, cole a chave de acesso (token). Ela fica guardada só aqui.</p>
    <div class="campo"><label>Chave de acesso (token do GitHub)</label><input id="cxToken" type="password" autocomplete="off" placeholder="github_pat_…"></div>
    <details class="pequeno" style="margin-bottom:12px"><summary class="muted">Avançado</summary>
      <div class="campo" style="margin-top:8px"><label>Repositório dos dados</label><input id="cxRepo" placeholder="usuario/caderneta-dados (padrão)"></div></details>
    <div id="cxErro" class="pequeno" style="color:var(--err);margin-bottom:10px">${esc(erro)}</div>
    <button class="btn" data-acao="conectar">Conectar</button>
    <details class="pequeno" style="margin-top:18px"><summary><b>Como gerar a chave</b></summary>
      <ol style="padding-left:20px">
        <li>No GitHub, abra <b>Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token</b>.</li>
        <li>Em <b>Repository access</b>, escolha <b>Only select repositories</b> e marque só <code>caderneta-dados</code>.</li>
        <li>Em <b>Permissions → Repository permissions</b>, coloque <b>Contents: Read and write</b>.</li>
        <li>Gere a chave, copie e cole acima.</li>
      </ol></details>
  </div>`;
}

// ----- Início -----
function inicio() {
  const p = perfil(), nasc = pd(p.nascimento), t = hoje();
  const med = lista("medidas").filter(m => m.data).sort(porData);
  const ult = med[med.length - 1];
  const vs = statusVacinas();
  const pend = vs.filter(v => v.st === "atrasada");
  const prox = vs.filter(v => v.st === "proxima" || v.st === "futura").sort((a, b) => a.prevista - b.prevista);
  const proxData = prox[0]?.prevista;
  const proxGrupo = proxData ? prox.filter(v => +v.prevista === +proxData) : [];
  const lemb = lembretes();
  const aplicadas = vs.filter(v => v.st === "aplicada").length;
  const devidas = vs.filter(v => v.prevista && v.prevista <= t).length;

  let h = "";
  if (!nasc) h += `<div class="alerta info">👋 Comece mandando as fotos da caderneta para o Claude, ou preencha a data de nascimento na aba <b>Perfil</b>.</div>`;
  if (pend.length && nasc) h += `<div class="alerta warn">⚠️ <b>${pend.length} vacina(s)</b> do calendário com data já passada e sem registro de aplicação. Se ela já tomou, é só registrar (ou mandar a foto da página de vacinas). <a href="#" data-ir="vacinas">Ver vacinas</a></div>`;

  h += `<div class="grid">`;
  h += `<div class="card"><div class="rotulo">Idade</div><div class="grande">${nasc ? textoIdade(nasc) : "—"}</div>
        <div class="muted pequeno">${nasc ? `${num(idadeMeses(nasc, t), 1)} meses` : ""}</div></div>`;
  h += `<div class="card"><div class="rotulo">Última medição</div>
        ${ult ? `<div class="grande">${num(ult.peso)} kg · ${num(ult.altura, 1)} cm</div>
        <div class="muted pequeno">${fd(ult.data)}${ult.pc ? ` · PC ${num(ult.pc, 1)} cm` : ""}${nasc ? ` · com ${textoIdade(nasc, pd(ult.data))}` : ""}</div>`
        : `<div class="muted">Nenhuma medida ainda</div>`}</div>`;
  h += `<div class="card"><div class="rotulo">Próxima vacina</div>
        ${proxData ? `<div class="grande">${fd(proxData)}</div><div class="muted pequeno">${emDias(difDias(t, proxData))} · ${rotuloIdadeMeses(proxGrupo[0].meses)}</div>
        <div style="margin-top:8px" class="pequeno">${proxGrupo.map(v => `• ${esc(v.vacina)} <span class="muted">(${esc(v.dose)})</span>`).join("<br>")}</div>`
        : `<div class="muted">${nasc ? "Calendário em dia 🎉" : "Informe a data de nascimento"}</div>`}</div>`;
  h += `<div class="card"><div class="rotulo">Vacinas do calendário</div>
        <div class="grande">${aplicadas} <span class="muted" style="font-size:1rem">de ${devidas} devidas até hoje</span></div>
        <div class="progresso"><div style="width:${devidas ? Math.min(100, aplicadas / devidas * 100) : 0}%"></div></div></div>`;
  h += `</div>`;

  h += `<div class="secao"><div class="secao-cab"><h2>📅 Lembretes</h2><button class="btn" data-acao="novaConsulta">+ Novo lembrete</button></div>`;
  if (!lemb.length) h += `<div class="vazio">Nenhuma consulta ou exame agendado. Use “+ Novo lembrete” para criar um card.</div>`;
  else h += `<div class="grid">${lemb.map(cardLembrete).join("")}</div>`;
  h += `</div>`;

  const marcosFeitos = lista("marcos").filter(m => m.data).sort(porData).slice(-3).reverse();
  if (marcosFeitos.length) {
    h += `<div class="secao"><h2>🌱 Conquistas recentes</h2><div class="grid">${marcosFeitos.map(m => {
      const def = MARCOS.find(x => x.id === m.id);
      return `<div class="card"><div class="rotulo">${fd(m.data)}</div><div style="font-weight:600;margin-top:4px">${esc(m.marco || def?.marco || "")}</div>${m.obs ? `<div class="muted pequeno">${esc(m.obs)}</div>` : ""}</div>`;
    }).join("")}</div></div>`;
  }
  return h;
}

function cardLembrete(c) {
  const d = pd(c.data), dias = difDias(hoje(), d);
  const cls = dias === 0 ? "hoje" : dias <= 7 ? "urgente" : "";
  return `<div class="card lembrete ${cls}">
    <div class="data-box"><div class="d">${d.getDate()}</div><div class="m">${MESES[d.getMonth()]}</div></div>
    <div style="flex:1">
      <div><span class="tag ${c.tipo === "Exame" ? "t-info" : c.tipo === "Vacina" ? "t-ok" : "t-pri"}">${esc(c.tipo || "Consulta")}</span> <span class="muted pequeno">${emDias(dias)}${c.hora ? " · " + esc(c.hora) : ""}</span></div>
      <div style="font-weight:600;margin-top:4px">${esc(c.titulo)}</div>
      ${c.profissional || c.local ? `<div class="muted pequeno">${esc([c.profissional, c.local].filter(Boolean).join(" · "))}</div>` : ""}
      ${c.obs ? `<div class="pequeno" style="margin-top:4px">${esc(c.obs)}</div>` : ""}
      <div style="margin-top:8px;display:flex;gap:6px">
        <button class="btn mini sec" data-feito="${esc(chaveFeito(c))}">✓ Concluído</button>
        <button class="btn mini sec" data-editar-consulta="${esc(c._id)}">Editar</button>
      </div>
    </div></div>`;
}

// ----- Crescimento -----
function crescimento() {
  const p = perfil(), nasc = pd(p.nascimento);
  const med = lista("medidas").sort(porData);
  const ini = [];
  if (nasc && (p.pesoNascer || p.comprimentoNascer || p.pcNascer) && !med.some(m => m.data === p.nascimento))
    ini.push({ data: p.nascimento, peso: p.pesoNascer, altura: p.comprimentoNascer, pc: p.pcNascer, obs: "Nascimento" });
  const todas = ini.concat(med);

  let h = `<div class="secao-cab"><h2>📈 Crescimento</h2><button class="btn" data-acao="novaMedida">+ Nova medida</button></div>`;
  h += `<div class="chips" style="margin-bottom:12px">
    ${[["peso", "Peso (kg)"], ["altura", "Comprimento/altura (cm)"], ["pc", "Perímetro cefálico (cm)"]]
      .map(([k, r]) => `<button class="chip ${graficoAtual === k ? "ativa" : ""}" data-graf="${k}">${r}</button>`).join("")}</div>`;
  h += nasc ? grafico(todas, nasc, graficoAtual) : `<div class="vazio">Informe a data de nascimento para ver o gráfico.</div>`;
  h += `<div class="legenda"><span><i style="background:var(--pri)"></i>${esc(p.nome || "Ela")}</span><span><i style="background:#b9b1c0;height:2px;border-top:2px dashed #b9b1c0;background:none"></i>Mediana OMS para meninas (referência aproximada)</span></div>`;

  h += `<div class="secao"><h3>Histórico</h3>`;
  if (!todas.length) h += `<div class="vazio">Nenhuma medida registrada.</div>`;
  else {
    h += `<div class="tabela-wrap"><table><thead><tr><th>Data</th><th>Idade</th><th>Peso</th><th>Ganho</th><th>Altura</th><th>PC</th><th>Obs.</th><th></th></tr></thead><tbody>`;
    let ant = null;
    todas.forEach(m => {
      let ganho = "—";
      if (ant && ant.peso && m.peso) {
        const g = (m.peso - ant.peso) * 1000, dd = difDias(pd(ant.data), pd(m.data));
        ganho = `${g >= 0 ? "+" : ""}${Math.round(g)} g${dd > 0 ? ` <span class="muted pequeno">(${Math.round(g / dd)} g/dia)</span>` : ""}`;
      }
      h += `<tr><td>${fd(m.data)}</td><td class="muted">${nasc && m.data ? textoIdade(nasc, pd(m.data)) : "—"}</td>
        <td>${m.peso ? num(m.peso, 3) + " kg" : "—"}</td><td>${ganho}</td>
        <td>${m.altura ? num(m.altura, 1) + " cm" : "—"}</td><td>${m.pc ? num(m.pc, 1) + " cm" : "—"}</td>
        <td>${esc(m.obs || "")} ${m._id ? origemTag(m) : ""}</td><td>${m._id ? btnDel("medidas", m) : ""}</td></tr>`;
      if (m.peso) ant = m;
    });
    h += `</tbody></table></div>`;
  }
  return h + `</div>`;
}

function grafico(med, nasc, campo) {
  const W = 900, H = 380, ml = 50, mr = 20, mt = 20, mb = 42;
  const pts = med.filter(m => m.data && m[campo] != null && m[campo] !== "").map(m => [idadeMeses(nasc, pd(m.data)), Number(m[campo]), m]);
  const idadeAtual = idadeMeses(nasc, hoje());
  const xMax = Math.max(12, Math.ceil(Math.max(idadeAtual, ...pts.map(p => p[0]), 0) / 6) * 6 + 3);
  const ref = REF_OMS[campo].filter(r => r[0] <= xMax + 6);
  const ys = pts.map(p => p[1]).concat(ref.filter(r => r[0] <= xMax).map(r => r[1]));
  let yMin = Math.min(...ys), yMax = Math.max(...ys);
  const pad = (yMax - yMin) * 0.08 || 1; yMin = Math.max(0, Math.floor(yMin - pad)); yMax = Math.ceil(yMax + pad);
  const X = x => ml + (x / xMax) * (W - ml - mr);
  const Y = y => mt + (1 - (y - yMin) / (yMax - yMin)) * (H - mt - mb);
  const un = campo === "peso" ? "kg" : "cm";
  let s = `<svg class="grafico" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, sans-serif" font-size="12">`;
  const passoY = (yMax - yMin) > 30 ? 10 : (yMax - yMin) > 12 ? 2 : 1;
  for (let y = Math.ceil(yMin / passoY) * passoY; y <= yMax; y += passoY)
    s += `<line x1="${ml}" x2="${W - mr}" y1="${Y(y)}" y2="${Y(y)}" stroke="#f0e9e4"/><text x="${ml - 8}" y="${Y(y) + 4}" text-anchor="end" fill="#8a8292">${y}</text>`;
  const passoX = xMax > 36 ? 12 : xMax > 18 ? 3 : 1;
  for (let x = 0; x <= xMax; x += passoX)
    s += `<line x1="${X(x)}" x2="${X(x)}" y1="${mt}" y2="${H - mb}" stroke="#f6f1ed"/><text x="${X(x)}" y="${H - mb + 18}" text-anchor="middle" fill="#8a8292">${x}</text>`;
  s += `<text x="${(W + ml) / 2}" y="${H - 6}" text-anchor="middle" fill="#8a8292">idade (meses)</text>`;
  s += `<text x="14" y="${mt + 4}" fill="#8a8292">${un}</text>`;
  if (idadeAtual <= xMax) s += `<line x1="${X(idadeAtual)}" x2="${X(idadeAtual)}" y1="${mt}" y2="${H - mb}" stroke="#c0567f" stroke-opacity=".25" stroke-dasharray="3 4"/><text x="${X(idadeAtual) + 4}" y="${mt + 10}" fill="#c0567f" fill-opacity=".7">hoje</text>`;
  const refVis = ref.filter(r => r[0] <= xMax);
  s += `<polyline fill="none" stroke="#b9b1c0" stroke-width="2" stroke-dasharray="6 5" points="${refVis.map(r => `${X(r[0])},${Y(r[1])}`).join(" ")}"/>`;
  if (pts.length) {
    s += `<polyline fill="none" stroke="#c0567f" stroke-width="3" stroke-linejoin="round" points="${pts.map(p => `${X(p[0])},${Y(p[1])}`).join(" ")}"/>`;
    pts.forEach(p => s += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="#fff" stroke="#c0567f" stroke-width="2.5"><title>${fd(p[2].data)} — ${num(p[1], 3)} ${un}</title></circle>`);
  } else s += `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="#8a8292" font-size="15">Sem medidas ainda</text>`;
  return s + `</svg>`;
}

// ----- Vacinas -----
function vacinas() {
  const vs = statusVacinas(), p = perfil();
  let h = `<div class="secao-cab"><h2>💉 Vacinas</h2><button class="btn" data-acao="novaVacinaExtra">+ Vacina fora do calendário</button></div>`;
  h += `<div class="alerta info pequeno">Calendário de referência do SUS (PNI). As datas previstas são calculadas pela data de nascimento. Sempre confirme com a unidade de saúde — o calendário muda de tempos em tempos.</div>`;
  const grupos = [...new Set(CALENDARIO.map(v => v.meses))];
  grupos.forEach(m => {
    const g = vs.filter(v => v.meses === m);
    const prev = g[0].prevista;
    h += `<div class="idade-grupo"><h3>${rotuloIdadeMeses(m)} ${prev ? `<span class="muted pequeno" style="font-weight:400">· previsto para ${fd(prev)}</span>` : ""}</h3><div class="lista-vac">`;
    g.forEach(v => {
      h += `<div class="item ${v.st === "aplicada" ? "feito" : ""}"><div>
        <div class="nome">${esc(v.vacina)}</div><div class="muted pequeno">${esc(v.dose)}${v.obs ? " · " + esc(v.obs) : ""}</div>
        ${v.ap ? `<div class="pequeno" style="margin-top:4px">Aplicada em <b>${fd(v.ap.data)}</b>${v.ap.lote ? ` · lote ${esc(v.ap.lote)}` : ""}${v.ap.local ? ` · ${esc(v.ap.local)}` : ""} ${origemTag(v.ap)}</div>` : ""}
        ${!v.ap && v.dias != null ? `<div class="muted pequeno" style="margin-top:4px">${emDias(v.dias)}</div>` : ""}
      </div><div style="text-align:right;display:flex;flex-direction:column;gap:6px;align-items:flex-end">${TAG_VAC[v.st]}
        ${!v.ap ? `<button class="btn mini sec" data-aplicar="${v.id}">Registrar</button>` : btnDel("vacinas", v.ap)}</div></div>`;
    });
    h += `</div></div>`;
  });
  const ids = new Set(CALENDARIO.map(v => v.id));
  const extras = lista("vacinas").filter(v => !v.id || !ids.has(v.id)).sort(porData);
  h += `<div class="secao"><h3>Outras vacinas (campanhas, particulares)</h3>`;
  h += extras.length ? `<div class="tabela-wrap"><table><thead><tr><th>Data</th><th>Vacina</th><th>Dose</th><th>Lote</th><th>Local</th><th></th></tr></thead><tbody>
    ${extras.map(v => `<tr><td>${fd(v.data)}</td><td>${esc(v.vacina)} ${origemTag(v)}</td><td>${esc(v.dose || "")}</td><td>${esc(v.lote || "")}</td><td>${esc(v.local || "")}</td><td>${btnDel("vacinas", v)}</td></tr>`).join("")}
    </tbody></table></div>` : `<div class="vazio">Nenhuma.</div>`;
  return h + `</div>`;
}

// ----- Consultas e exames -----
function consultas() {
  const t = hoje(), feitos = DB.feitos || {};
  const todas = lista("consultas").sort(porData);
  const futuras = todas.filter(c => c.data && pd(c.data) >= t && !feitos[chaveFeito(c)]);
  const passadas = todas.filter(c => !futuras.includes(c)).reverse();
  let h = `<div class="secao-cab"><h2>🩺 Consultas e exames</h2><button class="btn" data-acao="novaConsulta">+ Novo</button></div>`;
  h += `<h3>Agendados</h3>` + (futuras.length ? `<div class="grid">${futuras.map(cardLembrete).join("")}</div>` : `<div class="vazio">Nada agendado.</div>`);
  h += `<div class="secao"><h3>Histórico</h3>`;
  h += passadas.length ? `<div class="tabela-wrap"><table><thead><tr><th>Data</th><th>Tipo</th><th>Descrição</th><th>Profissional / local</th><th>Resultado / observações</th><th></th></tr></thead><tbody>
    ${passadas.map(c => `<tr><td>${fd(c.data)}</td><td><span class="tag ${c.tipo === "Exame" ? "t-info" : "t-pri"}">${esc(c.tipo || "Consulta")}</span></td>
      <td><b>${esc(c.titulo)}</b> ${origemTag(c)}</td><td>${esc([c.profissional, c.local].filter(Boolean).join(" · "))}</td>
      <td>${esc(c.resultado || "")}${c.resultado && c.obs ? "<br>" : ""}<span class="muted">${esc(c.obs || "")}</span></td>
      <td style="white-space:nowrap"><button class="btn mini sec" data-editar-consulta="${esc(c._id)}">Editar</button>${btnDel("consultas", c)}</td></tr>`).join("")}
    </tbody></table></div>` : `<div class="vazio">Nenhum registro.</div>`;
  return h + `</div>`;
}

// ----- Resultados de exames -----
// laudo: { nome, data, laboratorio, medico, itens: [{ grupo, nome, valor, unidade, referencia, situacao }], conclusao, obs }
// "situacao" só repete o que o próprio documento marca (ex.: "Alto"); o app não interpreta resultados.
let laudoAtual = null;
function laudos() {
  const todos = lista("laudos").sort(porData).reverse();
  const nasc = pd(perfil().nascimento);
  let h = `<div class="secao-cab"><h2>🧪 Resultados de exames</h2><button class="btn" data-acao="novoLaudo">+ Digitar resultado</button></div>`;
  if (!todos.length) return h + `<div class="vazio">Nenhum resultado ainda. Mande a foto ou o PDF do exame para o Claude preencher, ou use “+ Digitar resultado”.</div>`;
  const x = todos.find(l => l._id === laudoAtual) || todos[0];
  h += `<div class="campo"><label for="escolheLaudo">Escolha o exame</label><select id="escolheLaudo">
    ${todos.map(l => `<option value="${esc(l._id)}" ${l === x ? "selected" : ""}>${esc(l.nome || "Exame")}${l.data ? " — " + fd(l.data) : ""}</option>`).join("")}</select></div>`;
  h += `<div class="card"><div class="secao-cab"><h2>${esc(x.nome || "Exame")} ${origemTag(x)}</h2>
    <span style="white-space:nowrap"><button class="btn mini sec" data-editar-laudo="${esc(x._id)}">Editar</button>${btnDel("laudos", x)}</span></div>`;
  const dados = [["Data", x.data ? fd(x.data) : ""], ["Idade no dia", nasc && x.data ? textoIdade(nasc, pd(x.data)) : ""], ["Laboratório / clínica", x.laboratorio], ["Médico(a)", x.medico]].filter(d => d[1]);
  if (dados.length) h += `<dl class="kv">${dados.map(([r, v]) => `<dt>${r}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;
  h += `</div>`;
  const itens = x.itens || [];
  if (itens.length) {
    let grupo = "";
    h += `<div class="tabela-wrap" style="margin-top:16px"><table><thead><tr><th>Item</th><th>Resultado</th><th>Referência</th></tr></thead><tbody>`;
    itens.forEach(i => {
      if ((i.grupo || "") !== grupo) { grupo = i.grupo || ""; if (grupo) h += `<tr><th colspan="3">${esc(grupo)}</th></tr>`; }
      h += `<tr><td>${esc(i.nome)}</td><td><b>${esc(i.valor)}</b> ${esc(i.unidade || "")}${i.situacao ? ` <span class="tag t-warn">${esc(i.situacao)}</span>` : ""}</td><td class="muted">${esc(i.referencia || "—")}</td></tr>`;
    });
    h += `</tbody></table></div>`;
  }
  const texto = (t, v) => v ? `<div class="card" style="margin-top:16px"><h3>${t}</h3><div style="white-space:pre-line">${esc(v)}</div></div>` : "";
  h += texto("Laudo / conclusão", x.conclusao) + texto("Observações", x.obs);
  return h + `<p class="muted pequeno">Confira os valores com o documento original. Quem interpreta o resultado é o pediatra.</p>`;
}

// Um item por linha: nome | valor | unidade | referência | marcação. Linha com "#" abre um grupo.
function itensParaTexto(itens) {
  let grupo = ""; const linhas = [];
  (itens || []).forEach(i => {
    if ((i.grupo || "") !== grupo) { grupo = i.grupo || ""; linhas.push("# " + grupo); }
    linhas.push([i.nome, i.valor, i.unidade, i.referencia, i.situacao].map(v => v ?? "").join(" | ").replace(/[\s|]+$/, ""));
  });
  return linhas.join("\n");
}
function textoParaItens(t) {
  let grupo = ""; const itens = [];
  t.split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
    if (l.startsWith("#")) { grupo = l.slice(1).trim(); return; }
    const [nome, valor = "", unidade = "", referencia = "", situacao = ""] = l.split("|").map(v => v.trim());
    itens.push({ grupo, nome, valor, unidade, referencia, situacao });
  });
  return itens;
}
function formLaudo(titulo, x, aoSalvar) {
  abrirForm(titulo, [["nome", "Nome do exame (ex.: Hemograma)"], ["data", "Data", "date"], ["laboratorio", "Laboratório / clínica"], ["medico", "Médico(a)"],
    ["itens", "Resultados: um por linha, no formato<br>nome | valor | unidade | referência", "textarea"], ["conclusao", "Laudo / conclusão", "textarea"], ["obs", "Observações", "textarea"]],
    { ...x, itens: itensParaTexto(x.itens) }, o => aoSalvar({ ...o, itens: textoParaItens(o.itens) }));
}

// ----- Desenvolvimento -----
function desenvolvimento() {
  const p = perfil(), nasc = pd(p.nascimento), regs = lista("marcos");
  const idade = nasc ? idadeMeses(nasc, hoje()) : null;
  let h = `<div class="secao-cab"><h2>🌱 Marcos do desenvolvimento</h2><button class="btn" data-acao="novoMarcoLivre">+ Outra conquista</button></div>`;
  h += `<div class="alerta info pequeno">Marcos da Caderneta da Criança. A idade indica quando a maioria das crianças já faz aquilo — cada criança tem seu ritmo. Converse com o pediatra se tiver dúvidas.</div>`;
  MARCOS_POR_IDADE.forEach(([m]) => {
    const g = MARCOS.filter(x => x.meses === m);
    const atual = idade != null && idade >= m;
    h += `<div class="idade-grupo"><h3>${rotuloIdadeMeses(m)} ${atual ? "" : '<span class="tag t-neutro">ainda não chegou</span>'}</h3><div class="lista-vac">`;
    g.forEach(x => {
      const r = regs.find(r => r.id === x.id);
      h += `<div class="item ${r ? "feito" : ""}"><div><div class="nome">${esc(x.marco)}</div>
        ${r ? `<div class="pequeno">${r.data ? "Em " + fd(r.data) : "Presente"}${r.obs ? " · " + esc(r.obs) : ""} ${origemTag(r)}</div>` : ""}</div>
        <div>${r ? `<span class="tag t-ok">✓</span> ${btnDel("marcos", r)}` : `<button class="btn mini sec" data-marco="${x.id}">Marcar</button>`}</div></div>`;
    });
    h += `</div></div>`;
  });
  const livres = regs.filter(r => !r.id).sort(porData);
  h += `<div class="secao"><h3>Outras conquistas (primeiro dentinho, primeira palavra…)</h3>`;
  h += livres.length ? `<div class="lista-vac">${livres.map(r => `<div class="item feito"><div><div class="nome">${esc(r.marco)}</div><div class="pequeno">${fd(r.data)}${nasc && r.data ? ` · com ${textoIdade(nasc, pd(r.data))}` : ""}${r.obs ? " · " + esc(r.obs) : ""} ${origemTag(r)}</div></div>${btnDel("marcos", r)}</div>`).join("")}</div>`
    : `<div class="vazio">Nenhuma ainda.</div>`;
  return h + `</div>`;
}

// ----- Saúde -----
function saude() {
  const bloco = (titulo, nome, cols, acao) => {
    const itens = lista(nome).sort(porData);
    let h = `<div class="secao"><div class="secao-cab"><h3 style="margin:0">${titulo}</h3><button class="btn mini" data-acao="${acao}">+ Adicionar</button></div>`;
    h += itens.length ? `<div class="tabela-wrap"><table><thead><tr>${cols.map(c => `<th>${c[1]}</th>`).join("")}<th></th></tr></thead><tbody>
      ${itens.map(x => `<tr>${cols.map(([k], i) => `<td>${/data|inicio|fim/.test(k) ? fd(x[k]) : esc(x[k] || "")}${i === 0 ? " " + origemTag(x) : ""}</td>`).join("")}<td>${btnDel(nome, x)}</td></tr>`).join("")}
      </tbody></table></div>` : `<div class="vazio">Nenhum registro.</div>`;
    return h + `</div>`;
  };
  let h = `<h2>❤️ Saúde</h2>`;
  h += bloco("Triagens neonatais", "triagens", [["teste", "Teste"], ["data", "Data"], ["resultado", "Resultado"], ["obs", "Obs."]], "novaTriagem");
  h += bloco("Alergias", "alergias", [["nome", "Alergia"], ["reacao", "Reação"], ["obs", "Obs."]], "novaAlergia");
  h += bloco("Medicamentos e suplementos", "medicamentos", [["nome", "Medicamento"], ["dose", "Dose"], ["inicio", "Início"], ["fim", "Fim"], ["obs", "Obs."]], "novoMedicamento");
  h += bloco("Intercorrências (doenças, internações, acidentes)", "intercorrencias", [["data", "Data"], ["descricao", "Descrição"], ["obs", "Obs."]], "novaIntercorrencia");
  return h;
}

// ----- Perfil -----
const CAMPOS_PERFIL = [
  ["nome", "Nome"], ["nascimento", "Data de nascimento", "date"], ["horaNascimento", "Hora do nascimento"],
  ["tipoSanguineo", "Tipo sanguíneo"], ["pesoNascer", "Peso ao nascer (kg ou gramas)", "number"], ["comprimentoNascer", "Comprimento ao nascer (cm)", "number"],
  ["pcNascer", "Perímetro cefálico ao nascer (cm)", "number"], ["idadeGestacional", "Idade gestacional"], ["tipoParto", "Tipo de parto"],
  ["apgar", "Apgar"], ["maternidade", "Maternidade"], ["cartaoSUS", "Cartão SUS"], ["pediatra", "Pediatra"], ["observacoes", "Observações", "textarea"],
];
function telaPerfil() {
  const p = perfil();
  let h = `<div class="secao-cab"><h2>👶 Perfil</h2><button class="btn" data-acao="editarPerfil">Editar</button></div><div class="card"><dl class="kv">`;
  CAMPOS_PERFIL.forEach(([k, r, t]) => {
    let v = p[k];
    if (t === "date") v = v ? fd(v) : "";
    else if (t === "number" && v) v = num(v, 3);
    h += `<dt>${r}</dt><dd>${v ? esc(v) : '<span class="muted">—</span>'}</dd>`;
  });
  return h + `</dl></div>`;
}

// ----- Conexão e backup -----
function telaConexao() {
  const n = LISTAS.reduce((s, k) => s + DB[k].length, 0);
  const st = { ok: "✓ Sincronizado", salvando: "Salvando…", carregando: "Atualizando…", offline: "Sem conexão", erro: "Erro" }[sync.estado] || "";
  return `<h2>🔒 Conexão e backup</h2>
  <div class="grid">
    <div class="card"><h3>Sincronização</h3>
      <dl class="kv pequeno"><dt>Repositório</dt><dd><a href="https://github.com/${esc(cfg.repo)}" target="_blank" rel="noopener">${esc(cfg.repo)}</a> (privado)</dd>
      <dt>Situação</dt><dd>${st}${sync.msg ? `<br><span class="muted">${esc(sync.msg)}</span>` : ""}</dd><dt>Registros</dt><dd>${n}</dd></dl>
      <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
        <button class="btn" data-acao="sincronizar">Atualizar agora</button>
        <a class="btn sec" style="text-decoration:none" href="https://github.com/${esc(cfg.repo)}/commits" target="_blank" rel="noopener">Histórico de alterações</a>
      </div></div>
    <div class="card"><h3>Cópia em arquivo</h3><p class="muted pequeno">Baixa um arquivo com todos os dados. O GitHub já guarda o histórico de cada alteração, mas uma cópia extra não faz mal.</p>
      <button class="btn" data-acao="exportar">Baixar cópia</button>
      <p class="muted pequeno" style="margin-top:14px">Importar um arquivo junta os dados dele com os atuais (não apaga nada).</p>
      <input type="file" id="arquivoImport" accept=".json"></div>
    <div class="card"><h3>Este aparelho</h3><p class="muted pequeno">Desconectar apaga a chave e a cópia dos dados <b>só deste aparelho</b>. Nada é apagado do GitHub.</p>
      <button class="btn sec" data-acao="desconectar" style="color:var(--err)">Desconectar</button></div>
  </div>
  <div class="secao card"><h3>Como atualizar com fotos da caderneta</h3>
    <ol class="pequeno" style="margin:0;padding-left:20px">
      <li>Tire foto das páginas do caderninho (gráficos de peso/altura, vacinas, consultas, triagens, marcos).</li>
      <li>Mande as fotos para o Claude e peça para preencher.</li>
      <li>O Claude grava no repositório privado. Com o app aberto, as novidades aparecem sozinhas em até 1 minuto (ou toque em “Atualizar agora”).</li>
    </ol>
    <p class="muted pequeno">Os itens com 📒 vieram das fotos da caderneta.</p>
  </div>`;
}

// ------------------------------------------------------------------
// Formulários (modal)
// ------------------------------------------------------------------
function abrirForm(titulo, campos, valores, aoSalvar) {
  const dlg = document.getElementById("modal");
  document.getElementById("modalTitulo").textContent = titulo;
  document.getElementById("modalCampos").innerHTML = campos.map(c => {
    const [k, rotulo, tipo = "text", opts] = c, v = valores?.[k] ?? "";
    let inp;
    if (tipo === "textarea") inp = `<textarea name="${k}">${esc(v)}</textarea>`;
    else if (tipo === "select") inp = `<select name="${k}">${opts.map(o => `<option ${o === v ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>`;
    else inp = `<input name="${k}" type="${tipo}" ${tipo === "number" ? 'step="any"' : ""} value="${esc(v)}">`;
    return `<div class="campo"><label>${rotulo}</label>${inp}</div>`;
  }).join("");
  const form = document.getElementById("modalForm");
  form.onsubmit = e => {
    e.preventDefault();
    const obj = {};
    campos.forEach(([k, , tipo]) => {
      let v = form.elements[k].value.trim();
      if (tipo === "number") v = v === "" ? null : Number(v.replace(",", "."));
      obj[k] = v;
    });
    dlg.close();
    aoSalvar(obj);
  };
  dlg.showModal();
  form.querySelector("input,textarea,select")?.focus();
}

const F_CONSULTA = [["tipo", "Tipo", "select", ["Consulta", "Exame", "Vacina", "Outro"]], ["titulo", "Descrição (ex.: Pediatra – 6 meses, Hemograma)"], ["data", "Data", "date"], ["hora", "Horário", "time"], ["profissional", "Profissional"], ["local", "Local"], ["resultado", "Resultado"], ["obs", "Observações", "textarea"]];

const ACOES = {
  novaMedida: () => abrirForm("Nova medida", [["data", "Data", "date"], ["peso", "Peso (kg ou gramas)", "number"], ["altura", "Comprimento/altura (cm)", "number"], ["pc", "Perímetro cefálico (cm)", "number"], ["obs", "Observações"]], { data: iso(hoje()) }, o => addItem("medidas", emKg(o))),
  novoLaudo: () => formLaudo("Resultado de exame", { data: iso(hoje()) }, o => { addItem("laudos", o); laudoAtual = DB.laudos[DB.laudos.length - 1]._id; render(); }),
  novaConsulta: () => abrirForm("Nova consulta / exame", F_CONSULTA, { tipo: "Consulta" }, o => addItem("consultas", o)),
  novaVacinaExtra: () => abrirForm("Vacina fora do calendário", [["vacina", "Vacina"], ["dose", "Dose"], ["data", "Data", "date"], ["lote", "Lote"], ["local", "Local"]], { data: iso(hoje()) }, o => addItem("vacinas", o)),
  novoMarcoLivre: () => abrirForm("Nova conquista", [["marco", "O que ela fez?"], ["data", "Data", "date"], ["obs", "Observações"]], { data: iso(hoje()) }, o => addItem("marcos", o)),
  novaTriagem: () => abrirForm("Triagem neonatal", [["teste", "Teste", "select", ["Pezinho", "Orelhinha", "Olhinho", "Coraçãozinho", "Linguinha", "Outro"]], ["data", "Data", "date"], ["resultado", "Resultado"], ["obs", "Observações"]], {}, o => addItem("triagens", o)),
  novaAlergia: () => abrirForm("Alergia", [["nome", "Alergia a"], ["reacao", "Reação"], ["obs", "Observações"]], {}, o => addItem("alergias", o)),
  novoMedicamento: () => abrirForm("Medicamento / suplemento", [["nome", "Nome"], ["dose", "Dose e frequência"], ["inicio", "Início", "date"], ["fim", "Fim", "date"], ["obs", "Observações"]], { inicio: iso(hoje()) }, o => addItem("medicamentos", o)),
  novaIntercorrencia: () => abrirForm("Intercorrência", [["data", "Data", "date"], ["descricao", "Descrição"], ["obs", "Observações", "textarea"]], { data: iso(hoje()) }, o => addItem("intercorrencias", o)),
  editarPerfil: () => abrirForm("Editar perfil", CAMPOS_PERFIL.map(([k, r, t]) => [k, r, t || "text"]), perfil(), o => { if (o.pesoNascer > 100) o.pesoNascer /= 1000; mudar(d => { d.perfil = { ...d.perfil, ...o }; }, "Edita perfil"); }),
  exportar: () => {
    const blob = new Blob([JSON.stringify(DB, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `caderneta-backup-${iso(hoje())}.json`; a.click();
  },
  sincronizar: () => sincronizar(),
  desconectar: () => { if (confirm("Desconectar este aparelho? Os dados continuam no GitHub.")) desconectar(); },
  conectar: async () => {
    const btn = document.querySelector('[data-acao="conectar"]'), err = document.getElementById("cxErro");
    const token = document.getElementById("cxToken").value, repo = document.getElementById("cxRepo").value;
    if (!token.trim()) { err.textContent = "Cole a chave de acesso."; return; }
    btn.disabled = true; btn.textContent = "Conectando…"; err.textContent = "";
    try { await conectar(token, repo); }
    catch (e) {
      cfg = {};
      err.textContent = e instanceof TypeError ? "Sem conexão com a internet." : e.message;
      btn.disabled = false; btn.textContent = "Conectar";
    }
  },
};

// ------------------------------------------------------------------
// Eventos
// ------------------------------------------------------------------
document.getElementById("abas").addEventListener("click", e => {
  const b = e.target.closest("button[data-aba]"); if (!b) return;
  abaAtual = b.dataset.aba; location.hash = abaAtual; render(); window.scrollTo(0, 0);
});
document.getElementById("modalCancelar").onclick = () => document.getElementById("modal").close();

document.getElementById("app").addEventListener("click", e => {
  const el = e.target.closest("[data-acao],[data-del],[data-aplicar],[data-marco],[data-feito],[data-graf],[data-ir],[data-editar-consulta],[data-editar-laudo]");
  if (!el) return;
  const ds = el.dataset;
  if (ds.ir) { e.preventDefault(); abaAtual = ds.ir; render(); return; }
  if (ds.acao) return ACOES[ds.acao]?.();
  if (ds.graf) { graficoAtual = ds.graf; render(); return; }
  if (ds.del) { if (confirm("Excluir este registro?")) delItem(ds.del, ds.id); return; }
  if (ds.feito) { const k = ds.feito; mudar(d => { d.feitos[k] = true; }, "Marca lembrete como concluído"); return; }
  if (ds.editarLaudo) {
    const x = DB.laudos.find(l => l._id === ds.editarLaudo);
    if (x) formLaudo("Editar resultado", x, o => updItem("laudos", x._id, o));
    return;
  }
  if (ds.editarConsulta) {
    const c = DB.consultas.find(x => x._id === ds.editarConsulta);
    if (c) abrirForm("Editar", F_CONSULTA, c, o => updItem("consultas", c._id, o));
    return;
  }
  if (ds.aplicar) {
    const v = CALENDARIO.find(x => x.id === ds.aplicar);
    abrirForm(`${v.vacina} — ${v.dose}`, [["data", "Data da aplicação", "date"], ["lote", "Lote"], ["local", "Local / unidade"]], { data: iso(hoje()) },
      o => addItem("vacinas", { id: v.id, vacina: v.vacina, dose: v.dose, ...o }));
    return;
  }
  if (ds.marco) {
    const m = MARCOS.find(x => x.id === ds.marco);
    abrirForm(m.marco, [["data", "Data (aproximada)", "date"], ["obs", "Observações"]], { data: iso(hoje()) }, o => addItem("marcos", { id: m.id, ...o }));
  }
});

document.getElementById("app").addEventListener("change", e => {
  if (e.target.id === "escolheLaudo") { laudoAtual = e.target.value; render(); return; }
  if (e.target.id !== "arquivoImport") return;
  const f = e.target.files[0]; if (!f) return;
  f.text().then(t => {
    try { const d = JSON.parse(t); if (confirm("Juntar os dados deste arquivo com os atuais?")) mudar(db => { juntar(db, d); }, "Importa arquivo de backup"); }
    catch { alert("Arquivo inválido."); }
  });
});
document.getElementById("app").addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "cxToken") ACOES.conectar();
});

// Ao voltar para o app (trocar de aba / desbloquear o celular), busca alterações feitas em outro aparelho
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && sync.estado !== "salvando") sincronizar(); });
window.addEventListener("online", () => sincronizar());
setInterval(verificarNovidades, INTERVALO_MS);

const abaInicial = location.hash.slice(1);
if (["inicio", "crescimento", "vacinas", "consultas", "laudos", "desenvolvimento", "saude", "perfil", "backup"].includes(abaInicial)) abaAtual = abaInicial;
render();
sincronizar();
