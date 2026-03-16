# API de Contatos

## Objetivo do Projeto
Esta API permite gerenciar contatos pessoais, oferecendo operações CRUD (Criar, Ler, Atualizar, Deletar) para contatos com nome, telefone, email e status de favorito.

## Arquitetura e Stack
- **Arquitetura**: Seguindo o padrão MVC (Model-View-Controller), com separação em camadas:
  - **Models**: Definem a estrutura dos dados (ex.: criação de contato).
  - **Controllers**: Lidam com as requisições HTTP e respostas.
  - **Routes**: Definem os endpoints da API.
  - **Services**: Contêm a lógica de negócio.
  - **Middlewares**: Validações, logs e tratamento de erros.
  - **Utils**: Esquemas Joi e validações customizadas.
- **Stack Tecnológica**:
  - Node.js
  - Express.js (framework web)
  - Joi (validação de dados)
  - UUID (geração de IDs únicos)

## Acesso e Execução do Código
1. **Pré-requisitos**: Node.js instalado.
2. **Instalação**: Execute `npm install` na raiz do projeto para instalar as dependências.
3. **Execução**: Rode `node src/server.js` para iniciar o servidor na porta 3000.
4. **Teste**: Use ferramentas como Postman ou curl para testar os endpoints (ex.: GET http://localhost:3000/contacts).

### Endpoints Disponíveis
- **GET /contacts**: Lista todos os contatos (ordenados por nome).
- **GET /contacts/:id**: Busca um contato por ID.
- **POST /contacts**: Cria um novo contato (envie JSON com `name`, `phoneNumber`, `email`, `favorite`).
- **PUT /contacts/:id**: Atualiza um contato existente.
- **DELETE /contacts/:id**: Deleta um contato por ID.

## Validações
- **Nome**: Obrigatório, string, mínimo 2 caracteres.
- **Telefone**: Obrigatório, string numérica, 10 ou 11 dígitos.
- **Email**: Obrigatório, formato válido de email.
- **Favorito**: Opcional, booleano (padrão: false).
- **ID**: Gerado automaticamente (UUID), não deve ser enviado nas requisições.
- Limite de 10 contatos no total.
- Telefones devem ser únicos.