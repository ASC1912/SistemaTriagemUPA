export type Prioridade = "Vermelha" | "Amarela" | "Verde" | "Azul";

// Trocamos "type" por "interface" e removemos o "=" para atender o requisito de Interfaces:
export interface Paciente {
  id: number;
  nome: string;
  cpf: string;
  idade: number;
  sintomas: string[];
  dataChegada: Date;
  prioridade: Prioridade;
  atendido: boolean;
}
