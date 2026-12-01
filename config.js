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
  turnos: ["Manhã 1", "Manhã 2", "Tarde 1", "Tarde 2", "Noite"],
  renomearTurnos: { "Manhã": "Manhã 1" },   // alunos antigos do turno "Manhã" passam a aparecer em "Manhã 1"
  alunosPorTurno: 25,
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
    { nome: "Exames do ensino fundamental",     mensalidade: 400 }
  ]
};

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
