Backend & API: Node.js + Express (Criação de uma API RESTful).

Base de Dados: MongoDB (A correr num container Docker. Gratuito e perfeito para documentos flexíveis).

Comunicação em Tempo Real: Socket.io (Biblioteca gratuita para WebSockets).

Frontend: React.js ou Vue.js (Recomendo React com Vite, é muito valorizado no mercado e excelente para interações dinâmicas).

Gráficos: Chart.js (Biblioteca open-source fantástica para visualização de dados).

Segurança/Auth: jsonwebtoken (para o JWT) e bcryptjs (para encriptar as passwords antes de as guardar no MongoDB).

Infraestrutura: Docker + Docker Compose (Para criar o ambiente de desenvolvimento isolado e gratuito).

🚀 Funcionalidades do Projeto (Para colocar no CV)
1. Autenticação e Gestão de Utilizadores (JWT)

Registo e Login seguros (passwords encriptadas).

Cada utilizador tem um perfil e só consegue ver os grupos e despesas onde está inserido.

2. CRUD de Grupos e Despesas (A Lógica Core)

Grupos: O utilizador pode criar grupos (ex: "Casa", "Férias no Algarve") e adicionar amigos.

Despesas: O utilizador adiciona uma conta (ex: "Jantar de Sexta - 50€"). O sistema regista quem pagou e divide o valor pelos membros do grupo.

Liquidações: Possibilidade de registar um pagamento (ex: "O João pagou os 25€ que devia à Maria").

3. Atualização em Tempo Real (Socket.io)

Se estiveres com a aplicação aberta e o teu colega de casa registar a conta da luz no telemóvel dele, o teu ecrã atualiza instantaneamente.

O saldo de "A Receber" ou "A Pagar" ajusta-se automaticamente sem precisares de fazer refresh (F5) à página. Aparece também uma notificação pop-up a dizer "Nova despesa adicionada por [Nome]".

4. Dashboard Financeiro (Chart.js)

Gráfico Circular (Pie Chart): Mostra as despesas do grupo por categoria (ex: 40% Supermercado, 30% Rendas, 30% Lazer).

Gráfico de Barras (Bar Chart): Mostra os gastos totais ao longo dos meses ou quem gastou mais dinheiro dentro do grupo.

5. Containerização e Persistência (Docker)

Um ficheiro docker-compose.yml que sobe o backend, o frontend e o MongoDB com apenas um comando (docker compose up).

Utilização de Docker Volumes no MongoDB: Isto é crucial para que, quando desligares o PC ou o container, as despesas e os utilizadores não se apaguem.