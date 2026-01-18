
const questions = [

  {
    "question": "Qual das alternativas representa uma variável qualitativa?",
    "options": [
      "Idade",
      "Peso",
      "Gênero",
      "Altura"
    ],
    "answer": "Gênero"
  },
  {
    "question": "Variáveis quantitativas podem ser classificadas em:",
    "options": [
      "Nominais e Ordinais",
      "Discretas e Contínuas",
      "Dependentes e Independentes",
      "Exploratórias e Confirmatórias"
    ],
    "answer": "Discretas e Contínuas"
  },
  {
    "question": "Qual das opções é um exemplo de variável discreta?",
    "options": [
      "Altura",
      "Temperatura",
      "Número de irmãos",
      "Peso"
    ],
    "answer": "Número de irmãos"
  },
  {
    "question": "Uma variável ordinal é caracterizada por:",
    "options": [
      "Ter valores numéricos exatos",
      "Indicar uma ordem entre as categorias",
      "Ter apenas dois valores possíveis",
      "Ser contínua e variável"
    ],
    "answer": "Indicar uma ordem entre as categorias"
  },
  {
    "question": "Qual das seguintes é uma variável nominal?",
    "options": [
      "Nível de escolaridade",
      "País de origem",
      "Idade",
      "Rendimento mensal"
    ],
    "answer": "País de origem"
  },
  {
    "question": "Uma variável dependente é aquela que:",
    "options": [
      "É manipulada pelo pesquisador",
      "É usada para controle",
      "É afetada pelas variáveis independentes",
      "É sempre constante"
    ],
    "answer": "É afetada pelas variáveis independentes"
  },
  {
    "question": "O que define uma variável contínua?",
    "options": [
      "Pode assumir qualquer valor dentro de um intervalo",
      "Tem um número fixo de categorias",
      "Pode ser agrupada em classes",
      "Só assume valores inteiros"
    ],
    "answer": "Pode assumir qualquer valor dentro de um intervalo"
  },
  {
    "question": "Qual tipo de variável é adequado para medir a satisfação do cliente (baixa, média, alta)?",
    "options": [
      "Nominal",
      "Ordinal",
      "Discreta",
      "Contínua"
    ],
    "answer": "Ordinal"
  },
  {
    "question": "Em um estudo de regressão, a variável que se deseja prever é chamada de:",
    "options": [
      "Independente",
      "Explicativa",
      "Resposta",
      "Nominal"
    ],
    "answer": "Resposta"
  },
  {
    "question": "Qual das opções é um exemplo de variável binária?",
    "options": [
      "Idade",
      "Sexo (masculino/feminino)",
      "País",
      "Renda"
    ],
    "answer": "Sexo (masculino/feminino)"
  },


{
    "question": "Qual das alternativas representa uma variável quantitativa contínua?",
    "options": ["Número de filhos", "Tipo de carro", "Altura", "Gênero"],
    "answer": "Altura"
  },
  {
    "question": "O que significa a sigla CSV no contexto de análise de dados?",
    "options": ["Central Statistical Value", "Comma-Separated Values", "Common Sorted Variable", "Control Sample Variable"],
    "answer": "Comma-Separated Values"
  },
  {
    "question": "O método .groupby() no pandas é utilizado para:",
    "options": ["Criar gráficos", "Ordenar linhas", "Agrupar dados com base em uma ou mais colunas", "Exibir as primeiras linhas do DataFrame"],
    "answer": "Agrupar dados com base em uma ou mais colunas"
  },
  {
    "question": "Em SQL, qual comando é usado para combinar dados de duas tabelas?",
    "options": ["MERGE", "COMBINE", "JOIN", "LINK"],
    "answer": "JOIN"
  },
  {
    "question": "Qual é a principal vantagem da análise exploratória de dados (EDA)?",
    "options": ["Executar modelos preditivos", "Validar resultados de pesquisas", "Entender padrões, anomalias e estruturas nos dados", "Executar scripts em Python"],
    "answer": "Entender padrões, anomalias e estruturas nos dados"
  },
  {
    "question": "Qual biblioteca Python é recomendada para análise estatística avançada?",
    "options": ["matplotlib", "scipy", "numpy", "dash"],
    "answer": "scipy"
  },
  {
    "question": "Na análise de dados, outliers são:",
    "options": ["Valores repetidos", "Valores ausentes", "Valores extremos que diferem significativamente dos outros", "Valores médios"],
    "answer": "Valores extremos que diferem significativamente dos outros"
  },
  {
    "question": "Um histograma é usado para visualizar:",
    "options": ["Distribuição de uma variável contínua", "Relação entre duas variáveis", "Comparação entre categorias", "Tabelas de dados brutos"],
    "answer": "Distribuição de uma variável contínua"
  },
  {
    "question": "Qual etapa precede a modelagem em um processo típico de ciência de dados?",
    "options": ["Criação de dashboards", "Limpeza e preparação dos dados", "Análise preditiva", "Deploy do modelo"],
    "answer": "Limpeza e preparação dos dados"
  },
  {
    "question": "O termo 'data pipeline' refere-se a:",
    "options": ["Fluxo de entrada de dados em um servidor", "Códigos de programação usados na análise", "Processo automatizado de coleta, transformação e carregamento de dados", "Ferramentas de visualização gráfica"],
    "answer": "Processo automatizado de coleta, transformação e carregamento de dados"
  },

  {
    "question": "Qual destas ferramentas é amplamente usada para visualização de dados interativa?",
    "options": [
      "Excel",
      "Power BI",
      "MySQL",
      "Python"
    ],
    "answer": "Power BI"
  },
  {
    "question": "Qual biblioteca Python é mais usada para análise de dados?",
    "options": [
      "Seaborn",
      "pandas",
      "matplotlib",
      "scikit-learn"
    ],
    "answer": "pandas"
  },
  {
    "question": "Tableau é uma ferramenta utilizada principalmente para:",
    "options": [
      "Armazenar grandes volumes de dados",
      "Criar algoritmos de machine learning",
      "Visualizar dados com dashboards",
      "Executar comandos SQL"
    ],
    "answer": "Visualizar dados com dashboards"
  },
  {
    "question": "O Jupyter Notebook é uma ferramenta utilizada para:",
    "options": [
      "Gerenciar bancos de dados",
      "Executar e documentar código interativamente",
      "Criar dashboards em tempo real",
      "Gerar relatórios automáticos com Excel"
    ],
    "answer": "Executar e documentar código interativamente"
  },
  {
    "question": "No Excel, qual recurso é mais usado para análise de dados?",
    "options": [
      "Tabela dinâmica",
      "Correio eletrônico",
      "PowerPoint",
      "Slides"
    ],
    "answer": "Tabela dinâmica"
  },
  {
    "question": "Qual destas ferramentas é mais associada a bancos de dados relacionais?",
    "options": [
      "Power BI",
      "Jupyter",
      "SQL Server",
      "Excel"
    ],
    "answer": "SQL Server"
  },
  {
    "question": "Qual comando SQL é usado para recuperar dados de uma tabela?",
    "options": [
      "UPDATE",
      "SELECT",
      "INSERT",
      "JOIN"
    ],
    "answer": "SELECT"
  },
  {
    "question": "A ferramenta Google Data Studio é usada para:",
    "options": [
      "Gerar relatórios e visualizações interativas",
      "Codificar páginas web",
      "Hospedar servidores",
      "Armazenar arquivos em nuvem"
    ],
    "answer": "Gerar relatórios e visualizações interativas"
  },
  {
    "question": "Qual biblioteca Python é mais usada para gráficos estáticos?",
    "options": [
      "pandas",
      "matplotlib",
      "scipy",
      "numpy"
    ],
    "answer": "matplotlib"
  },
  {
    "question": "O que é o Power Query no contexto do Excel e Power BI?",
    "options": [
      "Uma linguagem de programação",
      "Um banco de dados",
      "Uma ferramenta para transformar dados",
      "Um tipo de gráfico"
    ],
    "answer": "Uma ferramenta para transformar dados"
  },

  {
    "question": "O que representa a mediana em um conjunto de dados?",
    "options": [
      "O valor mais frequente do conjunto",
      "O valor central em uma sequência ordenada",
      "A soma de todos os valores",
      "A diferença entre o maior e o menor valor"
    ],
    "answer": "O valor central em uma sequência ordenada"
  },
  {
    "question": "Quando um conjunto de dados tem dois valores com maior frequência, diz-se que ele é:",
    "options": [
      "Simétrico",
      "Bimodal",
      "Assimétrico",
      "Normal"
    ],
    "answer": "Bimodal"
  },
  {
    "question": "O desvio padrão serve para:",
    "options": [
      "Indicar o valor central dos dados",
      "Mostrar a frequência absoluta",
      "Medir a dispersão dos dados",
      "Calcular a média"
    ],
    "answer": "Medir a dispersão dos dados"
  },
  {
    "question": "Qual é o objetivo da estatística inferencial?",
    "options": [
      "Resumir os dados com gráficos",
      "Analisar todas as observações disponíveis",
      "Inferir características de uma população com base em uma amostra",
      "Exibir tabelas de frequência"
    ],
    "answer": "Inferir características de uma população com base em uma amostra"
  },
  {
    "question": "Qual tipo de gráfico é mais adequado para comparar categorias distintas?",
    "options": [
      "Gráfico de linhas",
      "Gráfico de barras",
      "Gráfico de pizza",
      "Gráfico de dispersão"
    ],
    "answer": "Gráfico de barras"
  },
  {
    "question": "Um gráfico de dispersão é ideal para:",
    "options": [
      "Mostrar proporções",
      "Exibir tendência ao longo do tempo",
      "Analisar a relação entre duas variáveis numéricas",
      "Representar categorias"
    ],
    "answer": "Analisar a relação entre duas variáveis numéricas"
  },
  {
    "question": "Qual elemento melhora a leitura de um gráfico?",
    "options": [
      "Remover os rótulos",
      "Usar apenas uma cor",
      "Adicionar títulos e legendas",
      "Evitar escalas"
    ],
    "answer": "Adicionar títulos e legendas"
  },
  {
    "question": "O que é um 'dashboard'?",
    "options": [
      "Um banco de dados relacional",
      "Um painel interativo de visualizações",
      "Um tipo de gráfico",
      "Uma função do Excel"
    ],
    "answer": "Um painel interativo de visualizações"
  },
  {
    "question": "Qual comando é usado para exibir as primeiras linhas de um DataFrame no pandas?",
    "options": [
      "df.top()",
      "df.first()",
      "df.head()",
      "df.start()"
    ],
    "answer": "df.head()"
  },
  {
    "question": "Como selecionamos uma coluna chamada 'idade' em um DataFrame chamado df?",
    "options": [
      "df.get('idade')",
      "df.idade()",
      "df['idade']",
      "df-\u003Eidade"
    ],
    "answer": "df['idade']"
  },
  {
    "question": "Para calcular a média de uma coluna em pandas usamos:",
    "options": [
      "df.media()",
      "df.mean()",
      "df.avg()",
      "df.sum()/count()"
    ],
    "answer": "df.mean()"
  },
  {
    "question": "O método .describe() retorna:",
    "options": [
      "O resumo estatístico de colunas numéricas",
      "Os nomes das colunas",
      "As colunas nulas",
      "A lista de métodos disponíveis"
    ],
    "answer": "O resumo estatístico de colunas numéricas"
  },
  {
    "question": "A análise descritiva tem como objetivo:",
    "options": [
      "Prever eventos futuros",
      "Explicar causas de eventos passados",
      "Apoiar decisões com base em dados",
      "Resumir os dados disponíveis"
    ],
    "answer": "Resumir os dados disponíveis"
  },
  {
    "question": "A análise preditiva serve para:",
    "options": [
      "Estimar eventos futuros com base em padrões históricos",
      "Analisar tendências visuais",
      "Criar dashboards interativos",
      "Corrigir dados faltantes"
    ],
    "answer": "Estimar eventos futuros com base em padrões históricos"
  },
  {
    "question": "A análise diagnóstica é usada para:",
    "options": [
      "Visualizar dados com gráficos",
      "Entender por que algo aconteceu",
      "Executar tarefas automaticamente",
      "Criar dashboards"
    ],
    "answer": "Entender por que algo aconteceu"
  },
  {
    "question": "A análise prescritiva ajuda a:",
    "options": [
      "Visualizar dados",
      "Descrever o que aconteceu",
      "Sugerir ações com base em dados",
      "Limpar dados inválidos"
    ],
    "answer": "Sugerir ações com base em dados"
  },
  {
    "question": "O que é Business Intelligence (BI)?",
    "options": [
      "Um banco de dados",
      "Uma linguagem de programação",
      "Conjunto de ferramentas para apoiar decisões com base em dados",
      "Uma planilha interativa"
    ],
    "answer": "Conjunto de ferramentas para apoiar decisões com base em dados"
  },
  {
    "question": "Ferramentas de BI como Power BI ou Tableau são utilizadas para:",
    "options": [
      "Criar relatórios e dashboards",
      "Criar sites e aplicativos",
      "Controlar redes de computadores",
      "Desenvolver algoritmos de IA"
    ],
    "answer": "Criar relatórios e dashboards"
  },
  {
    "question": "Um KPI (Key Performance Indicator) é:",
    "options": [
      "Um gráfico",
      "Uma variável de controle",
      "Um indicador chave de desempenho",
      "Uma função estatística"
    ],
    "answer": "Um indicador chave de desempenho"
  },
  {
    "question": "No contexto de BI, ETL significa:",
    "options": [
      "Extração, Transformação e Leitura",
      "Edição, Teste e Lançamento",
      "Extração, Transformação e Carga",
      "Entrada Total de Linhas"
    ],
    "answer": "Extração, Transformação e Carga"
  },


{
    question: "A que camada pertence o protocolo Telnet?",
    options: ["Aplicação", "Transporte", "Sessão", "Rede"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo SMTP?",
    options: ["Aplicação", "Rede", "Sessão", "Enlace de Dados"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo IMAP?",
    options: ["Aplicação", "Sessão", "Transporte", "Rede"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo HTTPS?",
    options: ["Aplicação", "Transporte", "Apresentação", "Rede"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo RTP?",
    options: ["Transporte", "Aplicação", "Sessão", "Apresentação"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo LDAP?",
    options: ["Aplicação", "Sessão", "Apresentação", "Rede"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo SIP?",
    options: ["Aplicação", "Sessão", "Transporte", "Rede"],
    answer: "Sessão"
  },
  {
    question: "A que camada pertence o protocolo RPC?",
    options: ["Sessão", "Aplicação", "Transporte", "Rede"],
    answer: "Sessão"
  },
  {
    question: "A que camada pertence o protocolo TLS?",
    options: ["Apresentação", "Sessão", "Transporte", "Aplicação"],
    answer: "Apresentação"
  },
  {
    question: "A que camada pertence o protocolo SSL?",
    options: ["Apresentação", "Sessão", "Transporte", "Aplicação"],
    answer: "Apresentação"
  },
  {
    question: "A que camada pertence o protocolo IPv4?",
    options: ["Rede", "Transporte", "Aplicação", "Enlace de Dados"],
    answer: "Rede"
  },
  {
    question: "A que camada pertence o protocolo IPv6?",
    options: ["Rede", "Transporte", "Aplicação", "Sessão"],
    answer: "Rede"
  },
  {
    question: "A que camada pertence o protocolo IGMP?",
    options: ["Rede", "Transporte", "Aplicação", "Enlace de Dados"],
    answer: "Rede"
  },
  {
    question: "A que camada pertence o protocolo EIGRP?",
    options: ["Rede", "Sessão", "Aplicação", "Transporte"],
    answer: "Rede"
  },
  {
    question: "A que camada pertence o protocolo OSPF?",
    options: ["Rede", "Sessão", "Aplicação", "Transporte"],
    answer: "Rede"
  },
  {
    question: "A que camada pertence o protocolo BGP?",
    options: ["Rede", "Aplicação", "Transporte", "Sessão"],
    answer: "Rede"
  },
  {
    question: "A que camada pertence o protocolo HDLC?",
    options: ["Enlace de Dados", "Física", "Rede", "Transporte"],
    answer: "Enlace de Dados"
  },
  {
    question: "A que camada pertence o protocolo Frame Relay?",
    options: ["Enlace de Dados", "Física", "Transporte", "Rede"],
    answer: "Enlace de Dados"
  },
  {
    question: "A que camada pertence o protocolo Ethernet?",
    options: ["Enlace de Dados", "Física", "Rede", "Aplicação"],
    answer: "Enlace de Dados"
  },
  {
    question: "A que camada pertence o protocolo ATM?",
    options: ["Enlace de Dados", "Física", "Transporte", "Rede"],
    answer: "Enlace de Dados"
  },
  {
    question: "A que camada pertence a tecnologia Wi-Fi?",
    options: ["Física", "Rede", "Enlace de Dados", "Sessão"],
    answer: "Física"
  },
  {
    question: "A que camada pertence a tecnologia Bluetooth?",
    options: ["Física", "Aplicação", "Enlace de Dados", "Transporte"],
    answer: "Física"
  },
  {
    question: "A que camada pertence o protocolo PPPoE?",
    options: ["Enlace de Dados", "Rede", "Transporte", "Sessão"],
    answer: "Enlace de Dados"
  },
  {
    question: "A que camada pertence o protocolo MPLS?",
    options: ["Rede", "Enlace de Dados", "Sessão", "Transporte"],
    answer: "Rede"
  },



{
    question: "A que camada pertence o protocolo HTTP?",
    options: ["Transporte", "Aplicação", "Rede", "Sessão"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo TCP?",
    options: ["Rede", "Enlace de Dados", "Transporte", "Física"],
    answer: "Transporte"
  },
  {
    question: "A que camada pertence o protocolo IP?",
    options: ["Aplicação", "Transporte", "Rede", "Sessão"],
    answer: "Rede"
  },
  {
    question: "A que camada pertence o protocolo ARP?",
    options: ["Rede", "Física", "Enlace de Dados", "Aplicação"],
    answer: "Enlace de Dados"
  },
  {
    question: "A que camada pertence o protocolo DNS?",
    options: ["Aplicação", "Sessão", "Transporte", "Enlace de Dados"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo FTP?",
    options: ["Transporte", "Aplicação", "Sessão", "Rede"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo ICMP?",
    options: ["Rede", "Transporte", "Sessão", "Aplicação"],
    answer: "Rede"
  },
  {
    question: "A que camada pertence o protocolo UDP?",
    options: ["Transporte", "Aplicação", "Rede", "Sessão"],
    answer: "Transporte"
  },
  {
    question: "A que camada pertence o protocolo POP3?",
    options: ["Aplicação", "Rede", "Sessão", "Enlace de Dados"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo PPP?",
    options: ["Enlace de Dados", "Rede", "Transporte", "Aplicação"],
    answer: "Enlace de Dados"
  },
  {
    question: "A que camada pertence o protocolo SNMP?",
    options: ["Sessão", "Aplicação", "Enlace de Dados", "Rede"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo SSH?",
    options: ["Aplicação", "Transporte", "Rede", "Sessão"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo NetBIOS?",
    options: ["Sessão", "Transporte", "Aplicação", "Rede"],
    answer: "Sessão"
  },
  {
    question: "A que camada pertence o protocolo NTP?",
    options: ["Aplicação", "Sessão", "Rede", "Transporte"],
    answer: "Aplicação"
  },
  {
    question: "A que camada pertence o protocolo TLS?",
    options: ["Apresentação", "Aplicação", "Transporte", "Rede"],
    answer: "Apresentação"
  },


{
    question: "Qual protocolo é responsável por traduzir nomes de domínio em endereços IP?",
    options: ["TCP", "ARP", "DNS", "SNMP"],
    answer: "DNS"
  },
  {
    question: "Qual protocolo é utilizado para envio de e-mails entre servidores?",
    options: ["FTP", "SMTP", "HTTP", "DNS"],
    answer: "SMTP"
  },
  {
    question: "Qual protocolo garante a entrega confiável de dados entre dois dispositivos?",
    options: ["IP", "TCP", "UDP", "ICMP"],
    answer: "TCP"
  },
  {
    question: "Qual protocolo é mais utilizado para transmissão de vídeo em tempo real?",
    options: ["TCP", "UDP", "FTP", "SMTP"],
    answer: "UDP"
  },
  {
    question: "Qual protocolo permite a transferência de arquivos entre computadores?",
    options: ["SMTP", "HTTP", "FTP", "SNMP"],
    answer: "FTP"
  },
  {
    question: "Qual protocolo é usado para monitorar e gerenciar dispositivos de rede?",
    options: ["ICMP", "SNMP", "SMTP", "POP3"],
    answer: "SNMP"
  },
  {
    question: "Qual protocolo realiza o mapeamento de IP para endereços MAC?",
    options: ["DNS", "ARP", "ICMP", "UDP"],
    answer: "ARP"
  },
  {
    question: "Qual protocolo é usado para acessar remotamente um computador de forma segura?",
    options: ["Telnet", "SSH", "FTP", "DNS"],
    answer: "SSH"
  },
  {
    question: "Qual protocolo é usado para sincronizar o relógio de dispositivos em rede?",
    options: ["SNMP", "NTP", "HTTP", "SMTP"],
    answer: "NTP"
  },
  {
    question: "Qual protocolo permite navegação na web de forma segura com criptografia?",
    options: ["HTTP", "HTTPS", "FTP", "TCP"],
    answer: "HTTPS"
  },
  {
    question: "Qual protocolo é usado para receber e-mails de um servidor?",
    options: ["SMTP", "IMAP", "DNS", "ARP"],
    answer: "IMAP"
  },
  {
    question: "Qual protocolo é utilizado para transferir páginas da web?",
    options: ["HTTP", "SSH", "NTP", "FTP"],
    answer: "HTTP"
  },
  {
    question: "Qual protocolo permite o envio de mensagens instantâneas entre usuários?",
    options: ["IRC", "SNMP", "POP3", "SSH"],
    answer: "IRC"
  },
  {
    question: "Qual protocolo permite o download de mensagens de correio eletrônico?",
    options: ["POP3", "FTP", "SMTP", "DNS"],
    answer: "POP3"
  },
  {
    question: "Qual protocolo controla o acesso ao meio em redes Ethernet?",
    options: ["CSMA/CD", "TCP", "UDP", "ICMP"],
    answer: "CSMA/CD"
  },
  {
    question: "Qual tecnologia é usada para detectar colisões em redes cabeadas?",
    options: ["CSMA/CD", "CSMA/CA", "PPP", "HDLC"],
    answer: "CSMA/CD"
  },
  {
    question: "Qual protocolo é comumente usado para conexões ponto-a-ponto?",
    options: ["PPP", "SMTP", "IP", "FTP"],
    answer: "PPP"
  },
  {
    question: "Qual protocolo é utilizado em conexões seriais e suporta autenticação?",
    options: ["PPP", "ARP", "DNS", "ICMP"],
    answer: "PPP"
  },
  {
    question: "Qual protocolo permite comunicação entre aplicações distribuídas?",
    options: ["NetBIOS", "SMTP", "SNMP", "ICMP"],
    answer: "NetBIOS"
  },
  {
    question: "Qual serviço é usado para sincronização e gerenciamento de sessões?",
    options: ["RPC", "FTP", "UDP", "HTTP"],
    answer: "RPC"
  },


  {
    question: "Qual protocolo é usado para transferir páginas da web?",
    options: ["FTP", "HTTP", "SMTP", "TCP"],
    answer: "HTTP"
  },
  {
    question: "Qual protocolo traduz nomes de domínio para endereços IP?",
    options: ["SMTP", "FTP", "DNS", "IP"],
    answer: "DNS"
  },
  {
    question: "Qual protocolo oferece entrega confiável e ordenada?",
    options: ["UDP", "HTTP", "TCP", "IP"],
    answer: "TCP"
  },
  {
    question: "O protocolo usado para envio de e-mails é:",
    options: ["HTTP", "SMTP", "DNS", "POP3"],
    answer: "SMTP"
  },
  {
    question: "Qual protocolo é usado para comunicação rápida sem garantir entrega?",
    options: ["TCP", "UDP", "FTP", "ICMP"],
    answer: "UDP"
  },
{
    question: "Qual protocolo é utilizado para envio de e-mails entre servidores?",
    options: ["FTP", "SMTP", "HTTP", "DNS"],
    answer: "SMTP"
  },
  {
    question: "Qual protocolo é responsável por traduzir nomes de domínio em endereços IP?",
    options: ["TCP", "ARP", "DNS", "SNMP"],
    answer: "DNS"
  },
  {
    question: "Qual protocolo é usado para garantir a entrega confiável de dados entre dois dispositivos?",
    options: ["IP", "TCP", "UDP", "ICMP"],
    answer: "TCP"
  },
  {
    question: "Qual protocolo é orientado à conexão e oferece controle de fluxo e verificação de erros?",
    options: ["UDP", "HTTP", "TCP", "FTP"],
    answer: "TCP"
  },
  {
    question: "Qual protocolo é usado para acesso remoto a outros computadores via linha de comando?",
    options: ["SSH", "SMTP", "HTTP", "POP3"],
    answer: "SSH"
  },
  {
    question: "Qual protocolo permite o envio de mensagens de controle e erro na rede?",
    options: ["ICMP", "FTP", "SNMP", "DNS"],
    answer: "ICMP"
  },
  {
    question: "Qual protocolo é utilizado para transferência de arquivos entre computadores?",
    options: ["SMTP", "FTP", "DHCP", "TCP"],
    answer: "FTP"
  },
  {
    question: "Qual protocolo permite que dispositivos obtenham endereços IP automaticamente?",
    options: ["DNS", "DHCP", "FTP", "ARP"],
    answer: "DHCP"
  },
  {
    question: "Qual tecnologia utiliza endereços físicos para enviar dados entre dispositivos em uma LAN?",
    options: ["PPP", "DNS", "Ethernet", "SNMP"],
    answer: "Ethernet"
  },
  {
    question: "Qual protocolo permite monitoramento e gerenciamento de dispositivos de rede?",
    options: ["FTP", "SNMP", "ICMP", "HTTP"],
    answer: "SNMP"
  },
  {
    question: "Qual protocolo é usado para navegação na web, carregando páginas HTML?",
    options: ["FTP", "HTTP", "SMTP", "SSH"],
    answer: "HTTP"
  },
  {
    question: "Qual é o principal protocolo sem conexão usado para transmissões rápidas sem verificação de erro?",
    options: ["TCP", "ICMP", "UDP", "FTP"],
    answer: "UDP"
  },
  {
    question: "Qual protocolo fornece encapsulamento de dados em links seriais ponto a ponto?",
    options: ["HDLC", "PPP", "IP", "SMTP"],
    answer: "PPP"
  },
  {
    question: "Qual técnica é usada para detectar colisões em redes Ethernet antigas?",
    options: ["ARP", "CRC", "CSMA/CD", "FCS"],
    answer: "CSMA/CD"
  },
  {
    question: "Qual protocolo realiza resolução de endereços lógicos para endereços físicos em uma rede local?",
    options: ["DNS", "ARP", "SMTP", "HTTP"],
    answer: "ARP"
  }

];

let currentQuestion = 0;
let score = 0;

function showQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").textContent = q.question;
  const optionsDiv = document.getElementById("options");
  const feedback = document.getElementById("feedback");
  const nextBtn = document.getElementById("nextBtn");

  optionsDiv.innerHTML = "";
  feedback.textContent = "";
  nextBtn.style.display = "none";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(option, q.answer);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selected, correct) {
  const feedback = document.getElementById("feedback");
  const nextBtn = document.getElementById("nextBtn");

  if (selected === correct) {
    feedback.textContent = "✅ Correto!";
    feedback.style.color = "green";
    score++;
  } else {
    feedback.textContent = `❌ Errado. Resposta correta: ${correct}`;
    feedback.style.color = "red";
  }

  document.querySelectorAll(".options button").forEach(btn => btn.disabled = true);
  nextBtn.style.display = "inline-block";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    document.getElementById("question").textContent = `Fim do quiz! Você acertou ${score} de ${questions.length}.`;
    document.getElementById("options").innerHTML = "";
    document.getElementById("feedback").textContent = "";
    document.getElementById("nextBtn").style.display = "none";
  }
}

showQuestion();
