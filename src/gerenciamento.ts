// src/gerenciamento.ts

import { type Paciente, type Prioridade } from "./type";
import { match } from "ts-pattern";

export const validarCpfRegex = (cpf: string): boolean => {
  const regexCPF = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
  return regexCPF.test(cpf);
};

// ============================================================================
// 1. ESTADO DA APLICAÇÃO (Dados na Memória)
// ============================================================================
let filaDePacientes: Paciente[] = [];
let contadorId: number = 1;

const obterFila = (): Paciente[] => {
  return [...filaDePacientes];
};

export default obterFila;

// ============================================================================
// 2. OPERAÇÕES DE REPOSITÓRIO (CRUD de Pacientes)
// ============================================================================

export const cadastrarPaciente = (
  nome: string,
  cpf: string,
  idade: number,
  sintomas: string[],
  prioridade: Prioridade = "Azul",
): void => {
  if (!validarCpfRegex(cpf)) {
    console.log(`Erro: O CPF '${cpf}' do paciente ${nome} é inválido.`);
    return;
  }

  const novoPaciente: Paciente = {
    id: contadorId++,
    nome,
    cpf,
    idade,
    sintomas: [...sintomas],
    dataChegada: new Date(),
    prioridade,
    atendido: false,
  };

  filaDePacientes.push(novoPaciente);
  console.log(
    `Sucesso: Paciente ${nome} cadastrado com id ${novoPaciente.id}!`,
  );
};

export const consultarPaciente = (id: number): Paciente | undefined => {
  return filaDePacientes.find((paciente) => paciente.id === id);
};

export const atualizarPaciente = (
  id: number,
  dadosAtualizados: Partial<Paciente>,
): boolean => {
  const paciente = consultarPaciente(id);

  if (paciente !== undefined) {
    const { nome, idade, sintomas, prioridade, atendido } = dadosAtualizados;

    if (nome !== undefined) paciente.nome = nome;
    if (idade !== undefined) paciente.idade = idade;
    if (sintomas !== undefined) paciente.sintomas = [...sintomas];
    if (prioridade !== undefined) paciente.prioridade = prioridade;
    if (atendido !== undefined) paciente.atendido = atendido;

    console.log(`Sucesso: Paciente com id ${id} atualizado!`);
    return true;
  }

  console.log(`Erro: Paciente com id ${id} não encontrado!`);
  return false;
};

// ============================================================================
// 3. REGRAS DE NEGÓCIO E ATENDIMENTO (Serviços Clínicos)
// ============================================================================

const obterPesoPrioridade = (prioridade: Prioridade): number => {
  return match(prioridade)
    .with("Vermelha", () => 4)
    .with("Amarela", () => 3)
    .with("Verde", () => 2)
    .with("Azul", () => 1)
    .exhaustive();
};

export const ordenarFilaPorPrioridade = (): void => {
  filaDePacientes.sort((a, b) => {
    const pesoA = obterPesoPrioridade(a.prioridade);
    const pesoB = obterPesoPrioridade(b.prioridade);

    return pesoA === pesoB ? a.id - b.id : pesoB - pesoA;
  });

  console.log("Fila reorganizada por gravidade (Protocolo de Manchester)!");
};

export const atenderProximoPaciente = (): void => {
  while (filaDePacientes.length) {
    ordenarFilaPorPrioridade();

    const pacienteAtual = filaDePacientes.shift();

    if (pacienteAtual) {
      pacienteAtual.atendido = true;

      const statusUrgencia =
        obterPesoPrioridade(pacienteAtual.prioridade) >= 3
          ? "URGÊNCIA CLÍNICA"
          : "ATENDIMENTO REGULAR";

      console.log(
        `\nChamando paciente: ${pacienteAtual.nome} | Prioridade: ${pacienteAtual.prioridade} [${statusUrgencia}]`,
      );
      return;
    }
  }

  console.log("Nenhum paciente aguardando na fila no momento!");
};

// ============================================================================
// 4. CONSULTAS ANALÍTICAS E RELATÓRIOS (Queries)
// ============================================================================

export const exibirRelatorioTriagem = (): void => {
  console.log("\n--- RELATÓRIO DE TRIAGEM ATUAL ---");

  ordenarFilaPorPrioridade();

  if (!filaDePacientes.length) {
    console.log("A fila está vazia no momento.");
    return;
  }

  for (const [i, paciente] of filaDePacientes.entries()) {
    let tempoEstimado: string;
    if (paciente.prioridade.toLowerCase() === "vermelha") {
      tempoEstimado = "Atendimento Imediato";
    } else if (paciente.prioridade.toLowerCase() === "amarela") {
      tempoEstimado = "Até 60 minutos";
    } else {
      tempoEstimado = "Até 240 minutos";
    }

    console.log(
      `[Posição ${i + 1}] ${paciente.nome} | Prioridade: ${paciente.prioridade} | Previsão: ${tempoEstimado}`,
    );
  }
};

export const listarPacientesPorPrioridade = (
  prioridade: string,
): Paciente[] => {
  return filaDePacientes.filter(
    (paciente) =>
      paciente.prioridade.toLowerCase() === prioridade.toLowerCase(),
  );
};

export const verificarAlertaEmergencia = (): boolean => {
  return filaDePacientes.some(
    (paciente) => paciente.prioridade.toLowerCase() === "vermelha",
  );
};

export const exibirPainelSintomas = (): string[] => {
  return filaDePacientes.map(({ nome, sintomas }) => {
    const sintomasTexto = sintomas.join(", ");
    return `${nome} | Sintomas: [${sintomasTexto}]`;
  });
};

export const gerarEstatisticasFila = (): Record<string, number> => {
  return filaDePacientes.reduce(
    (acumulador, paciente) => {
      const cor = paciente.prioridade;
      acumulador[cor] = (acumulador[cor] || 0) + 1;
      return acumulador;
    },
    {} as Record<string, number>,
  );
};
