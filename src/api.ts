// src/api.ts

import { type Prioridade } from "./type";

export interface PacienteDaAPI {
  nome: string;
  cpf: string;
  idade: number;
  sintomas: string[];
  prioridade: Prioridade;
}

const respostaServidorJSON = `[
  { "nome": "Fernanda Lima", "cpf": "111.222.333-44", "idade": 28, "sintomas": ["Alergia severa crônica"], "prioridade": "Amarela" },
  { "nome": "João Silva", "cpf": "222.333.444-55", "idade": 45, "sintomas": ["Dor leve no cotovelo"], "prioridade": "Verde" },
  { "nome": "Lucia Mendonça", "cpf": "333.444.555-66", "idade": 72, "sintomas": ["Parada cardiorrespiratória", "Desmaio"], "prioridade": "Vermelha" }
]`;

export const carregarPacientesTransferidos = (): Promise<PacienteDaAPI[]> => {
  return new Promise((resolve, reject) => {
    console.log("[API] Conectando ao sistema de regulação...");

    // Simula a latência natural da rede (2.5 segundos)
    setTimeout(() => {
      try {
        const pacientesConvertidos: PacienteDaAPI[] =
          JSON.parse(respostaServidorJSON);

        console.log("[API] Pacientes externos recebidos com sucesso!\n");
        resolve(pacientesConvertidos);
      } catch (erro) {
        reject("[API] Falha ao processar o formato JSON do servidor.");
      }
    }, 2500);
  });
};
