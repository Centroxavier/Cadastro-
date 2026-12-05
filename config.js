// Configuração do sistema do centro. É usada por index.html e por inscricao.html.
// Para mudar preços, turnos, classes ou limites, altere só este ficheiro.

/* =====================================================
   CONFIGURAÇÃO — MUDE AQUI AS SUAS INFORMAÇÕES
   ===================================================== */
export const CONFIG = {
  centro: "Centro de Explicação Professor Xavier",
  slogan: "Seguirei o Som das Letras",
  local: "Nampula, Moçambique",
  contacto: "",                      // ex.: "+258 84 000 0000"
  prefixoNumero: "CPX",              // número do aluno: CPX-2027-001
  anoLectivo: 2027,
  taxaInscricao: 200,                // MT
  mensalidade: 450,                  // MT (usado só se uma classe não tiver preço próprio)
  turnos: ["Manhã 1", "Manhã 2", "Tarde 1", "Tarde 2", "Noite", "Domicílio"],
  renomearTurnos: { "Manhã": "Manhã 1" },   // alunos antigos do turno "Manhã" passam a aparecer em "Manhã 1"
  horarios: {                        // horas de cada turno (aparecem em todo o sistema)
    "Manhã 1": "07:30–09:00", "Manhã 2": "09:30–11:00",
    "Tarde 1": "14:00–16:00", "Tarde 2": "16:15–17:45", "Noite": "18:00–19:15",
    "Domicílio": "horário a combinar"
  },
  indicativo: "258",                 // indicativo de Moçambique (para WhatsApp)
  pagamento: { de: 20, ate: 30 },    // mensalidade paga entre o dia 20 e o dia 30 de cada mês
  // Formas de pagamento mostradas no portal dos pais. Atenção: estes números ficam visíveis a quem abrir o site.
  pagar: {
    mpesa:  { nome: "M-Pesa", numero: "843628210", ussd: "*150#" },
    emola:  { nome: "e-Mola", numero: "869970407", ussd: "*898#" },
    banco:  { nome: "Conta bancária", banco: "Millennium BIM (Visa)", conta: "1144301241" }
  },
  alunosPorTurno: 25,
  classeDomicilio: "Aulas domiciliares",
  inactividadeMin: 5,                // o portal dos pais fecha a sessão após estes minutos sem uso
  // Potes (percentagens). O Pote Funcionário calcula-se só sobre os turnos indicados.
  potes: { tu: 30, centro: 30, funcionario: 30, funcionarioBonus: 40, turnosFuncionario: ["Manhã 1", "Manhã 2"] },
  limiteTotal: 100,                  // máximo de alunos no centro (avisa ao passar)
  // Pré-inscrição: quando o aluno escolhe esta classe, tem de escolher duas disciplinas.
  classeAdmissao: "Preparação de exames de admissão",
  disciplinasAdmissao: ["Português", "Matemática", "Inglês", "Francês", "Ciências Naturais",
                        "Biologia", "Física", "Química", "História", "Geografia"],

  // Portal dos encarregados (notas, comportamento, avisos e recibos)
  notaMaxima: 20,
  notaPositiva: 10,                  // abaixo disto a nota aparece a vermelho
  periodos: ["1.º Trimestre", "2.º Trimestre", "3.º Trimestre"],
  tiposNota: ["Teste", "Trabalho", "Exame", "Participação"],
  disciplinas: ["Português", "Matemática", "Inglês", "Francês", "Ciências Naturais", "Biologia", "Física",
                "Química", "História", "Geografia", "Educação Visual", "Educação Física", "TIC"],
  tiposComportamento: ["Elogio", "Atenção", "Ocorrência"],
  tiposAviso: ["Reunião", "Aviso", "Evento"],
  // Cada classe tem a sua mensalidade (MT). Para mudar um preço, mude só o número.
  classes: [
    { nome: "Pré",        mensalidade: 450 },
    { nome: "1.ª classe", mensalidade: 450 },
    { nome: "2.ª classe", mensalidade: 450 },
    { nome: "3.ª classe", mensalidade: 450 },
    { nome: "4.ª classe", mensalidade: 450 },
    { nome: "5.ª classe", mensalidade: 450 },
    { nome: "6.ª classe", mensalidade: 450 },
    { nome: "7.ª classe", mensalidade: 450 },
    { nome: "8.ª classe",  mensalidade: 500 },
    { nome: "9.ª classe",  mensalidade: 500 },
    { nome: "10.ª classe", mensalidade: 500 },
    { nome: "11.ª classe", mensalidade: 500 },
    { nome: "12.ª classe", mensalidade: 500 },
    { nome: "Preparação de exames de admissão", mensalidade: 750 },   // duas disciplinas
    { nome: "Exames do ensino fundamental",     mensalidade: 400 },
    { nome: "Aulas domiciliares",               mensalidade: 1200 }   // + taxa de transporte conforme a distância
  ]
};

/* ---------- Funções comuns ---------- */
const MESES_ = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
export const rotuloTurno = t => CONFIG.horarios?.[t] ? `${t} (${CONFIG.horarios[t]})` : (t || "");
// Número de telefone → 9 dígitos (ex.: "+258 84 362 8210" → "843628210"); devolve "" se não parecer um número.
export function normTel(s){
  let d = String(s || "").replace(/\D/g, "");
  if(d.startsWith(CONFIG.indicativo) && d.length === 9 + CONFIG.indicativo.length) d = d.slice(CONFIG.indicativo.length);
  return /^[0-9]{9}$/.test(d) ? d : "";
}
export const telValido = s => normTel(s) !== "";
export const emailDeTel = s => normTel(s) + "@tel.centroxavier.app";      // conta interna para entrar com o telefone
export const ehEmailTel = e => /@tel\.centroxavier\.app$/.test(e || "");
export const verConta = e => ehEmailTel(e) ? "+" + CONFIG.indicativo + " " + String(e).split("@")[0] : (e || "");
export const linkWhatsApp = (tel, texto) => { const n = normTel(tel); return n ? `https://wa.me/${CONFIG.indicativo}${n}?text=${encodeURIComponent(texto)}` : ""; };
// Estado do prazo de pagamento (dia 20 a 30 de cada mês; antes do ano lectivo conta Janeiro).
export function estadoPrazo(h = new Date()){
  const { de, ate } = CONFIG.pagamento, A = CONFIG.anoLectivo;
  if(h.getFullYear() > A) return { fase:"fora", mes:null, texto:"" };
  const mes = h.getFullYear() < A ? 0 : h.getMonth();
  const d0 = new Date(h.getFullYear(), h.getMonth(), h.getDate());
  const ult = new Date(A, mes + 1, 0).getDate(), ini = new Date(A, mes, Math.min(de, ult)), fim = new Date(A, mes, Math.min(ate, ult));
  const n = (a, b) => Math.round((b - a) / 864e5), nome = MESES_[mes];
  if(d0 < ini){ const k = n(d0, ini);
    return { fase:"antes", mes, dias:k, texto:`Mensalidade de ${nome}: pague de ${de} a ${ate} de ${nome}. ${k === 1 ? "Falta 1 dia" : "Faltam " + k + " dias"} para abrir o prazo.` }; }
  if(d0 <= fim){ const k = n(d0, fim);
    return { fase:"dentro", mes, dias:k, texto:`Prazo aberto: mensalidade de ${nome} até ao dia ${ate}. ${k === 0 ? "Hoje é o último dia!" : k === 1 ? "Falta 1 dia." : "Faltam " + k + " dias."}` }; }
  return { fase:"fechou", mes, dias:0, texto:`O prazo da mensalidade de ${nome} terminou no dia ${ate}. Se ainda não pagou, regularize o mais depressa possível.` };
}
export const MESES_LISTA = MESES_;
// Situação financeira de um aluno no ano lectivo.
// inicio = data de inscrição (AAAA-MM-DD); pagos = lista de meses pagos ("AAAA-MM").
// Um mês só conta como dívida depois de terminar o prazo (dia 30, ou o último dia de Fevereiro).
export function situacao(inicio, pagos, h = new Date()){
  const { ate } = CONFIG.pagamento, A = CONFIG.anoLectivo, set = new Set(pagos);
  const m0 = String(inicio || "").startsWith(A + "-") ? Number(inicio.slice(5, 7)) - 1 : String(inicio || "") > String(A) ? 12 : 0;
  const d0 = new Date(h.getFullYear(), h.getMonth(), h.getDate());
  const meses = MESES_.map((nome, i) => {
    const k = A + "-" + String(i + 1).padStart(2, "0");
    const ult = new Date(A, i + 1, 0).getDate(), fim = new Date(A, i, Math.min(ate, ult)), abre = new Date(A, i, Math.min(CONFIG.pagamento.de, ult));
    const estado = set.has(k) ? "pago" : i < m0 ? "isento" : d0 > fim ? "divida" : d0 >= abre ? "aberto" : "futuro";
    return { i, k, nome, estado };
  });
  const dividas = meses.filter(x => x.estado === "divida"), aberto = meses.find(x => x.estado === "aberto") || null;
  const n = dividas.length, lista = dividas.map(x => x.nome).join(", ");
  const texto = n === 0 ? "Sem dívidas" + (aberto ? ` — ${aberto.nome} com prazo aberto` : "")
    : n === 1 ? `Não pago: mês de ${lista}` : `${n} meses em falta: ${lista}`;
  return { meses, dividas, aberto, n, texto };
}

// Ficheiro de calendário (.ics) com lembrete mensal do dia 20 ao dia 30, 12 meses.
export function icsLembrete(nomeAluno){
  const { de, ate } = CONFIG.pagamento, A = CONFIG.anoLectivo, p = n => String(n).padStart(2, "0");
  const fimEx = new Date(A, 0, ate + 1), fim = `${A}${p(fimEx.getMonth() + 1)}${p(fimEx.getDate())}`;
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Centro Xavier//Mensalidades//PT","BEGIN:VEVENT",
    `UID:mensalidade-${A}@centroxavier`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
    `DTSTART;VALUE=DATE:${A}01${p(de)}`, `DTEND;VALUE=DATE:${fim}`, "RRULE:FREQ=MONTHLY;COUNT=12",
    `SUMMARY:Pagar mensalidade${nomeAluno ? " – " + nomeAluno : ""} (${CONFIG.centro})`,
    `DESCRIPTION:Pague entre o dia ${de} e o dia ${ate} de cada mês.`,
    "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:Mensalidade do centro: prazo aberto","TRIGGER;RELATED=START:PT8H","END:VALARM",
    "END:VEVENT","END:VCALENDAR"].join("\r\n");
}

/* Ligação ao Firebase — não mexer */
export const FIREBASE = {
  apiKey: "AIzaSyBzzljWC8RYF3aNUTtr7VEMTXq6_AIV3vQ",
  authDomain: "centro-xavier.firebaseapp.com",
  projectId: "centro-xavier",
  storageBucket: "centro-xavier.firebasestorage.app",
  messagingSenderId: "162236136560",
  appId: "1:162236136560:web:b10c90cbea73373a4d08b5"
};
/* ===================================================== */
