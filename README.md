# 🏰 Mistério do Castelo Assombrado

## 🎮 Sobre o Jogo
**Mistério do Castelo Assombrado** é um jogo de aventura textual desenvolvido em JavaScript como projeto da disciplina de Programação Orientada a Objetos. O jogador explora um castelo assombrado resolvendo enigmas e coletando objetos para quebrar uma maldição ancestral.

**🎯 Fase 2 Completa**: Sistema expandido com 6 salas, sistema de derrota e recursos limitados.

## 📋 Objetivo
Encontrar o **Amuleto da Lua Prateada** para quebrar a maldição do castelo antes que o relógio toque a meia-noite!

## 🗺️ Mapa do Castelo

    [TORRE OBSERVATÓRIO] 
            ↑
    [SALA DOS ESPELHOS]
            ↑
    [GRAND HALL] ←→ [BIBLIOTECA]
            ↑
    [CALABOUÇO] ←→ [SALA DO TRONO]

## 🎯 Comandos Disponíveis

### Comandos Básicos:
- `pega [ferramenta]` - Guarda ferramenta na mochila
- `usa [ferramenta] [objeto]` - Usa ferramenta em objeto
- `sai [nome da sala]` - Move-se para outra sala
- `inventario` - Mostra ferramentas e status
- `descarta [ferramenta]` - Remove ferramenta da mochila 🆕
- `fim` - Encerra o jogo

### Comandos com Espaços:
- `sai "Sala dos Espelhos"` - Para salas com nomes compostos
- `usa chave_pequena porta ferro` - Para objetos com nomes compostos

## 🛠️ Requisitos do Sistema
- **Node.js** versão 16 ou superior
- **NPM** (Node Package Manager)

## ⚡ Instalação e Execução

### 1. Instalar Dependências:
npm install

### 2. Executar o Jogo:
node indexCastelo.js

🏰 Salas do Castelo
1. Grand Hall (Sala Inicial)
Ferramentas: Lanterna, Vela Assombrada
Objetos: Porta de Ferro
Conexões: Biblioteca, Calabouço, Sala dos Espelhos

2. Biblioteca
Ferramentas: Chave Pequena, Colação Mágica
Objetos: Livro Fechado
Conexões: Grand Hall

3. Calabouço
Ferramentas: Salgueiro, Engrenagem 🆕
Objetos: Fantasma, Baú de Ferro
Conexões: Grand Hall, Sala do Trono

4. Sala do Trono
Ferramentas: Chave Mestra
Objetos: Pedestal, Amuleto da Lua Prateada
Conexões: Calabouço

5. Sala dos Espelhos 🆕
Ferramentas: Nenhuma
Objetos: Espelho Quebrado, Passagem Secreta
Conexões: Grand Hall, Torre Observatório

6. Torre Observatório 🆕
Ferramentas: Nenhuma
Objetos: Relógio Antigo
Conexões: Sala dos Espelhos

🔮 Sequência para Vitória
FASE 1 - PREPARAÇÃO (8 turnos)
    1: pega lanterna
    2: pega vela_assombrada
    3: sai Biblioteca
    4: pega chave_pequena
    5: pega colacao_magica
    6: usa lanterna livro_fechado
    7: sai Grand Hall
    8: usa chave_pequena porta_ferro

FASE 2 - CALABOUÇO (7 turnos)
    9: sai Calabouco
    10: pega salgueiro
    11: pega engrenagem
    12: usa salgueiro fantasma
    13: descarta salgueiro
    14: usa chave_pequena bau_ferro
    15: pega cristal_lunar

FASE 3 - QUEBRA-CABEÇA (6 turnos)
    16: sai Grand Hall
    17: sai Sala dos Espelhos
    18: usa colacao_magica espelho_quebrado
    19: usa cristal_lunar passagem_secreta
    20: sai Torre Observatorio
    21: usa engrenagem relogio_antigo

FASE 4 - VITÓRIA (7 turnos)
    22: descarta engrenagem
    23: sai Sala dos Espelhos
    24: sai Grand Hall
    25: sai Calabouco
    26: sai Sala do Trono
    27: usa cristal_lunar pedestal
    28: usa amuleto 🏆 VITÓRIA!

⚠️ Condições de Derrota
⏰ Derrota por Tempo:
30 turnos sem parar o relógio da Torre Observatório
Aviso no turno 25: "Faltam apenas 5 turnos!"

🕯️ Derrota por Escuridão:
Vela apagar (6 usos) em salas escuras
Salas escuras: Calabouço, Sala dos Espelhos

🎒 Gestão de Recursos:
Mochila com capacidade 6 - Espaço limitado
Ferramentas com usos limitados - Planeje estrategicamente

🔧 Recursos Limitados
🛠️ Ferramentas e Seus Limites:
🔦 Lanterna: 3 usos de bateria
🔑 Chave Pequena: 2 usos
🌿 Salgueiro: 1 uso (descartável)
💎 Cristal Lunar: 5 cargas
🗝️ Chave Mestra: 10 de energia
🕯️ Vela Assombrada: 6 usos (evita derrota no escuro)
✨ Colação Mágica: 1 uso (descartável)
⚙️ Engrenagem: Uso único no relógio

📁 Estrutura de Arquivos

    📁 projeto-castelo/
    ├── 📄 Basicas.js              # Classes base do professor
    ├── 📄 JogoCastelo.js          # Classe principal do jogo
    ├── 📄 SalasCastelo.js         # Todas as 6 salas do castelo
    ├── 📄 FerramentasCastelo.js   # 8 ferramentas com recursos limitados
    ├── 📄 ObjetosCastelo.js       # 9 objetos interativos
    ├── 📄 indexCastelo.js         # Arquivo de inicialização
    ├── 📄 package.json            # Configurações e dependências
    └── 📄 README.md               # Este arquivo

🎓 Conceitos de POO Aplicados
✅ Herança:
JogoCastelo extends Engine
Todas as salas herdam de Sala
Todas as ferramentas herdam de Ferramenta
Todos os objetos herdam de Objeto

✅ Encapsulamento:
Atributos privados (#turnos, #bateria, #usos)
Getters e setters para controle de acesso

✅ Polimorfismo:
Método usar() sobrescrito em todas as ferramentas
Método usa() sobrescrito em todos os objetos

✅ Composição e Agregação:
Engine compõe Mochila
Sala agrega Objeto e Ferramenta
Mochila agrega Ferramenta

👤 Desenvolvido por
Samuel D S Faria - Disciplina de Programação Orientada a Objetos - PUCRS