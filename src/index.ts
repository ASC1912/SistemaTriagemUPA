// src/index.ts

import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import {
  exibirRelatorioTriagem,
  cadastrarPaciente,
  consultarPaciente,
  atenderProximoPaciente,
  gerarEstatisticasFila,
  atualizarPaciente,
} from "./gerenciamento";
import type { Prioridade, Paciente } from "./type";
import { carregarPacientesTransferidos } from "./api";

const rl = readline.createInterface({ input, output });

const iniciarSistema = async () => {
  try {
    const pacientesDaApi = await carregarPacientesTransferidos();

    for (const p of pacientesDaApi) {
      cadastrarPaciente(p.nome, p.cpf, p.idade, p.sintomas, p.prioridade);
    }

    await rl.question("\nPressione ENTER para abrir o painel principal...");
  } catch (erro) {
    console.error(erro);
  }

  let rodando = true;

  while (rodando) {
    console.log("\n==================================");
    console.log(" SISTEMA DE TRIAGEM UPA");
    console.log("==================================");
    console.log("1. Cadastrar Paciente");
    console.log("2. Pesquisar Paciente");
    console.log("3. Exibir Fila de Triagem");
    console.log("4. Atender Próximo Paciente");
    console.log("5. Estatísticas da Fila");
    console.log("6. Atualizar Paciente");
    console.log("0. Encerrar Sistema");
    console.log("==================================");

    const opcao = await rl.question("Digite o número da opção desejada: ");

    switch (opcao) {
      case "1":
        console.log("\n--- NOVO CADASTRO ---");

        const nome = await rl.question("Nome do paciente: ");
        const cpf = await rl.question("CPF (formato XXX.XXX.XXX-XX): ");
        const idadeStr = await rl.question("Idade: ");
        const sintomasStr = await rl.question(
          "Sintomas (separados por vírgula): ",
        );

        console.log("\nOpções de Prioridade: Vermelha, Amarela, Verde, Azul");
        const prioridadeDigitada = await rl.question("Prioridade: ");

        const idade = parseInt(idadeStr, 10);
        const sintomas = sintomasStr.split(",").map((s) => s.trim());

        const prioridadeFormatada =
          prioridadeDigitada.charAt(0).toUpperCase() +
          prioridadeDigitada.slice(1).toLowerCase();

        const prioridadesValidas = ["Vermelha", "Amarela", "Verde", "Azul"];
        if (!prioridadesValidas.includes(prioridadeFormatada)) {
          console.log(
            `\nErro: A prioridade '${prioridadeDigitada}' não existe no Protocolo de Manchester.`,
          );
          await rl.question(
            "Pressione ENTER para voltar ao menu e tentar novamente...",
          );
          break;
        }

        const prioridade = prioridadeFormatada as Prioridade;

        console.log("\nProcessando cadastro...");
        cadastrarPaciente(nome, cpf, idade, sintomas, prioridade);

        await rl.question("\nPressione ENTER para voltar ao menu...");
        break;

      case "2":
        console.log("\n--- PESQUISA DE PACIENTE ---");
        const idBuscaStr = await rl.question("Digite o ID do paciente: ");
        const idBusca = parseInt(idBuscaStr, 10);

        const pacienteEncontrado = consultarPaciente(idBusca);

        if (pacienteEncontrado) {
          console.log("\nPaciente Encontrado!");
          console.log(`ID: ${pacienteEncontrado.id}`);
          console.log(`Nome: ${pacienteEncontrado.nome}`);
          console.log(`CPF: ${pacienteEncontrado.cpf}`);
          console.log(`Idade: ${pacienteEncontrado.idade} anos`);
          console.log(`Prioridade: ${pacienteEncontrado.prioridade}`);
          console.log(`Sintomas: ${pacienteEncontrado.sintomas.join(", ")}`);
          console.log(
            `Status: ${pacienteEncontrado.atendido ? "Já Atendido" : "Aguardando na Fila"}`,
          );
        } else {
          console.log(`\nNenhum paciente encontrado com o ID ${idBusca}.`);
        }

        await rl.question("\nPressione ENTER para voltar ao menu...");
        break;

      case "3":
        exibirRelatorioTriagem();
        await rl.question("\nPressione ENTER para voltar ao menu...");
        break;

      case "4":
        console.log("\n--- CHAMANDO PACIENTE ---");
        atenderProximoPaciente();
        await rl.question("\nPressione ENTER para voltar ao menu...");
        break;

      case "5":
        console.log("\n--- ESTATÍSTICAS DA FILA ---");

        const estatisticas = gerarEstatisticasFila();
        const coresNaFila = Object.keys(estatisticas);

        if (coresNaFila.length === 0) {
          console.log("Nenhum paciente aguardando no momento.");
        } else {
          for (const cor of coresNaFila) {
            console.log(
              `Prioridade ${cor}: ${estatisticas[cor]} paciente(s) aguardando.`,
            );
          }
        }

        await rl.question("\nPressione ENTER para voltar ao menu...");
        break;

      case "6":
        console.log("\n--- ATUALIZAR PACIENTE ---");
        const idAtualizarStr = await rl.question("Digite o ID do paciente: ");
        const idAtualizar = parseInt(idAtualizarStr, 10);

        const pacienteParaAtualizar = consultarPaciente(idAtualizar);

        if (pacienteParaAtualizar) {
          console.log(`\nAtualizando paciente: ${pacienteParaAtualizar.nome}`);
          console.log(
            "(DICA: Deixe em branco e pressione ENTER para manter o valor atual)",
          );

          const novoNome = await rl.question(
            `Nome atual (${pacienteParaAtualizar.nome}): `,
          );
          const novaIdadeStr = await rl.question(
            `Idade atual (${pacienteParaAtualizar.idade}): `,
          );
          const novosSintomasStr = await rl.question(
            `Sintomas atuais (${pacienteParaAtualizar.sintomas.join(", ")}): `,
          );
          const novaPrioridade = await rl.question(
            `Prioridade atual (${pacienteParaAtualizar.prioridade}): `,
          );

          const dadosAtualizados: Partial<Paciente> = {};

          if (novoNome.trim() !== "") {
            dadosAtualizados.nome = novoNome.trim();
          }

          if (novaIdadeStr.trim() !== "") {
            dadosAtualizados.idade = parseInt(novaIdadeStr, 10);
          }

          if (novosSintomasStr.trim() !== "") {
            dadosAtualizados.sintomas = novosSintomasStr
              .split(",")
              .map((s) => s.trim());
          }

          if (novaPrioridade.trim() !== "") {
            const prioridadeFormatada =
              novaPrioridade.charAt(0).toUpperCase() +
              novaPrioridade.slice(1).toLowerCase();

            const prioridadesValidas = ["Vermelha", "Amarela", "Verde", "Azul"];
            if (prioridadesValidas.includes(prioridadeFormatada)) {
              dadosAtualizados.prioridade = prioridadeFormatada as Prioridade;
            } else {
              console.log(
                `\nAviso: A prioridade '${novaPrioridade}' é inválida e não será alterada.`,
              );
            }
          }

          atualizarPaciente(idAtualizar, dadosAtualizados);
        } else {
          console.log(`\nNenhum paciente encontrado com o ID ${idAtualizar}.`);
        }

        await rl.question("\nPressione ENTER para voltar ao menu...");
        break;

      case "0":
        console.log("\nEncerrando o sistema. Bom turno!");
        rodando = false;
        break;

      default:
        console.log("\nOpção inválida! Por favor, escolha um número do menu.");
        await rl.question("\nPressione ENTER para tentar novamente...");
    }
  }

  rl.close();
};

iniciarSistema();
