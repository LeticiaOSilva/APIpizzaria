//Importando linha do seu projeto. Carrega as variáveis de ambiente antes de qualquer outro código
import 'dotenv/config';

//Sintaxe de importação para todas as dependências.
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

// --- CONFIGURAÇÃO ---
// remete ao caminho para chegar até nosso conteúdo
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const corsOptions = {
    origin: ['http://localhost:3333', 'https://meudominio.com'],
    methods: 'GET, POST, PUT, PATCH, DELETE',
    credentials: true
};

//atualizar o index.js

//1. Importa a ferramenta Express
import express from 'express'

//2. Cria a nossa aplicação (nosso servidor)
const app = express();
// --- MIDDLEWARES ---
app.use(helmet());
app.use(cors(corsOptions));
app.use(morgan('dev'));
app.use(express.json()); // HABILITA O EXPRESS PARA ENTENDER O FORMATO JSON NO CORPO DAS REQUISIÇÕES. avisa o express que o json será meu padrão, tudo que chegar do usuário será convertido em arquivo json
//servindo pasta 'public' para arquivos (CSS, JS imagens).
app.use(express.static(path.join(__dirname, '..', 'public')));
 
//--- ROTAS ---
// rota principal que serve a página HTML.
app.get('/', (request, response) => {
    //req = REQUISIÇÃO (DADOS DO PEDIDO DO CLIENTE)
    //res = RESPOSTA (O QUE VAMOS ENVIAR DE VOLTA)
    response.sendFile(path.join(__dirname, '..', 'pages', 'home.html'));
});
 
// --- TRATAMENTO DE ERROS ---
// um middleware de erro centralizado.
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('algo deu errado no servidor!');
});
// Habilita o Express para entender o formato JSON no corpo das requisições
app.use(express.json());

//3. Define a porta em que o servidor vai "escutar" os pedidos
const PORTA = 3333;

//4. Manda o servidor ficar "escutando" na porta definida
app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}. Acesse http:localhost:${PORTA}`)
})

// Seus dados mockados (simulando o banco de dados)
const listaDeClientes = [
    {id: 1, nome: "João Silva", email: "joao.silva@example.com"},
    {id: 2, nome: "Maria Santos", email: "maria.santos@example.com"},
    {id: 3, nome:"Pedro Almeida", email: "pedro.almeida@example.com"}
];

// Rota para listar TODOS os clientes (seu código original) 
app.get('/clientes', (req, res) => {
  res.json(listaDeClientes);
});

// NOVA ROTA: Rota para buscar M cliente pelo ID
app.get('/cliente/:id', (req,res) => {
    //1. Captura o ID da URL e converte para número
    const idDoCliente = parseInt(req.params.id);
    //2. Procura o cliente no array usando o método find()
    const cliente = listaDeClientes.find(c => c.id === idDoCliente);
    // 3. Verifica se o cliente foi encontrado
    if (cliente) {
       // Se encontrou, retorna o cliente com status 200 (OK) 
       res.json(cliente);
    } else {
     // Se não encontrou, retorna um erro 404 (Not Found)   
     res.status(404).json({mensagem: "Cliente não encontrado"});
    }
})
// Rota para criar um novo cliente 
app.post('/clientes', (req,res) => {
// O middleware express.json() pega o corpo da requisição e o coloca em req.body
 const novoCliente = req.body;

 console.log("Recebemos um novo cliente:", novoCliente);

 res.json({message: `Cliente ${novoCliente.nome} cadastrado com sucesso!`, data: novoCliente});
});
