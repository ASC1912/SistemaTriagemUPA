// src/gerenciamento.test.ts

import test from "node:test";
import assert from "node:assert/strict";
import obterFila, {
  cadastrarPaciente,
  consultarPaciente,
  ordenarFilaPorPrioridade,
  listarPacientesPorPrioridade,
} from "./gerenciamento";
import { carregarPacientesTransferidos } from "./api";

test("1. Validação de Cadastro e Estado da Fila", () => {
  cadastrarPaciente("João Teste", "999.888.777-66", 30, ["Dor leve"], "Azul");

  const fila = obterFila();

  assert.strictEqual(
    fila.length,
    1,
    "A fila deve ter exatamente 1 paciente cadastrado.",
  );

  assert.strictEqual(
    fila[0]!.nome,
    "João Teste",
    "O nome do paciente deve coincidir com o cadastro.",
  );
});

test("2. Validação da Classificação de Prioridade (Protocolo de Manchester)", () => {
  cadastrarPaciente(
    "Maria Urgência",
    "111.000.222-33",
    60,
    ["Parada cardíaca"],
    "Vermelha",
  );

  ordenarFilaPorPrioridade();
  const fila = obterFila();

  assert.strictEqual(
    fila[0]!.prioridade,
    "Vermelha",
    "Pacientes com prioridade Vermelha devem ir para a primeira posição.",
  );
  assert.strictEqual(
    fila[0]!.nome,
    "Maria Urgência",
    "Maria deve ser a primeira da fila.",
  );
});

test("3. Validação de Consultas e Buscas", () => {
  const paciente = consultarPaciente(1);
  assert.ok(paciente, "O paciente com ID 1 deve ser encontrado.");

  const pacientesAzuis = listarPacientesPorPrioridade("Azul");
  assert.strictEqual(
    pacientesAzuis.length,
    1,
    "Deve encontrar exatamente 1 paciente com prioridade Azul.",
  );
});

test("4. Validação de Operações Assíncronas (API)", async () => {
  const pacientesDaAPI = await carregarPacientesTransferidos();

  assert.strictEqual(
    pacientesDaAPI.length,
    3,
    "A API deve retornar exatamente 3 pacientes.",
  );
  assert.strictEqual(
    pacientesDaAPI[0]!.nome,
    "Fernanda Lima",
    "O primeiro paciente da API deve ser a Fernanda Lima.",
  );
});
