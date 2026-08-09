# Sistema de Triagem para UPA

## Descrição do Projeto

Sistema de Triagem UPA desenvolvido como projeto acadêmico. O objetivo é colocar em prática os fundamentos de TypeScript e da lógica de programação estruturada através da construção de um sistema de fila médica inspirado no Protocolo de Manchester, aplicando conceitos de tipagem, controle de fluxo e manipulação de arrays.

---

## Instruções de Execução

**Pré-requisitos:** É necessário ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

1. Clone o repositório e acesse a pasta do projeto:

```bash
git clone https://github.com/ASC1912/SistemaTriagemUPA.git
cd SistemaTriagemUPA
```

2. Instale as dependências do projeto (incluindo o `ts-pattern` e os tipos do Node):

```bash
npm install
```

3. Compile o código TypeScript para JavaScript:

```bash
npx tsc
```

4. Execute o sistema principal:

```bash
node dist/index.js
```

---

## Instruções para Execução dos Testes

O projeto utiliza o Test Runner nativo do Node.js (`node:test`). Para rodar a suíte de testes automatizados e validar as regras de negócio:

1. Certifique-se de ter compilado o projeto com o comando `npx tsc`.
2. Execute o comando de testes:

```bash
node --test dist/gerenciamento.test.js
```

---

## Exemplos de Uso do Sistema

O sistema roda via terminal oferecendo uma interface de menu interativo. Ao executar o index.js, o sistema irá inicialmente simular o carregamento de pacientes transferidos via API e, em seguida, apresentará o painel de controle.

**Exemplo de Saída no Terminal:**

```text
[API] Conectando ao sistema de regulação...
[API] Pacientes externos recebidos com sucesso!

Pressione ENTER para abrir o painel principal...

==================================
 SISTEMA DE TRIAGEM UPA
==================================
1. Cadastrar Paciente
2. Pesquisar Paciente
3. Exibir Fila de Triagem
4. Atender Próximo Paciente
5. Estatísticas da Fila
0. Encerrar Sistema
==================================
Digite o número da opção desejada:
```

---

## Detalhamento dos 10 Requisitos Contemplados

### R01 — Cadastro e gerenciamento de pacientes

Estruturação dos dados iniciais dos pacientes utilizando tipos primitivos (string, number, boolean, Date) e arrays na memória. A aplicação garante a consistência das informações desde o cadastro até a atualização, utilizando a tipagem estática do TypeScript para prevenir erros de atribuição de valores.

### R02 — Organização das funcionalidades do sistema

Modularização do código em arquivos distintos para separação de responsabilidades (type.ts, api.ts, gerenciamento.ts e index.ts). Utilização de exportações e importações (ES Modules), além da aplicação de parâmetros opcionais e valores padrão nas funções para tornar o sistema mais flexível.

### R03 — Classificação e gerenciamento da fila de atendimento

Implementação da lógica de reordenação de atendimento baseada na gravidade dos sintomas e na ordem de chegada. Utilização de estruturas de decisão e laços de repetição (while, for...of) para controle do fluxo interativo e de chamadas, baseando-se na avaliação de truthiness e falsiness dos dados.

### R04 — Consulta, busca e geração de estatísticas

Aplicação de métodos modernos de iteração de arrays para o processamento dos dados. Utilização de .find() para localizar pacientes específicos, .filter() para listagens por cor, .some() para validação de alertas de emergência, .map() para formatação em tela, e .reduce() para consolidação de estatísticas.

### R05 — Modelagem das entidades do sistema

Definição dos contratos de dados através de Interfaces e limitação de entradas de prioridade utilizando Union Types ("Vermelha" | "Amarela" | "Verde" | "Azul"). Refatoração das funções utilizando desestruturação (destructuring) e o spread operator (...) para manipulação limpa dos registros.

### R06 — Simulação de comunicação com uma API

Implementação de operações assíncronas (Promises e async/await) para simular a integração com sistemas de saúde externos (Data Seeding). O sistema realiza o recebimento e processamento seguro de dados no formato JSON (JSON.parse), convertendo os registros perfeitamente à estrutura tipada local antes de liberar o menu.

### R07 — Validação automatizada das funcionalidades

Implementação de testes automatizados utilizando o test runner nativo do Node.js (node:test) e o módulo de asserções (node:assert/strict). A cobertura garante a integridade do cadastro, a precisão matemática da ordenação do Protocolo de Manchester e a resolução das requisições assíncronas simuladas.

### RA01 — Validação de dados com Expressões Regulares

Para garantir a confiabilidade dos dados de entrada, foi implementada uma validação Regex. O sistema verifica obrigatoriamente se o formato do CPF cadastrado atende ao padrão (^\d{3}\.\d{3}\.\d{3}-\d{2}$) antes de autorizar a persistência do registro em memória.

### RA02 — Aperfeiçoamento da tipagem utilizando Utility Types

Aplicação de recursos avançados para garantir flexibilidade e segurança. O Utility Type Partial<T> foi aplicado na função de atualização, permitindo edições parciais. O tipo Record<K, V> foi utilizado nas estatísticas, tipando o retorno dinâmico da função de redução para aceitar apenas chaves textuais e valores numéricos.

### RA03 — Aplicação de recurso avançado do ecossistema TypeScript

Modernização das estruturas condicionais substituindo o switch/case por Pattern Matching através da biblioteca ts-pattern. O diferencial desta aplicação foi a utilização do método .exhaustive(), forçando o TypeScript a garantir que todas as variações literais do tipo Prioridade foram mapeadas de forma segura.
