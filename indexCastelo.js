import { JogoCastelo } from "./JogoCastelo.js";

// Mensagem de boas-vindas já estilizada 

console.log("================================================");
console.log("🏰  MISTÉRIO DO CASTELO ASSOMBRADO  🏰");
console.log("================================================");
console.log("");
console.log("📖 HISTÓRIA:");
console.log("  Um castelo antigo foi amaldiçoado há séculos.");
console.log("  Encontre o Amuleto da Lua Prateada antes da");
console.log("  meia-noite para quebrar a maldição!");
console.log("");
console.log("🎮 COMANDOS:");
console.log("  pega [ferramenta]    - Guarda ferramenta na mochila");
console.log("  usa [ferramenta] [objeto] - Usa ferramenta em objeto");
console.log("  sai [nome da sala]   - Move para outra sala");
console.log("  inventario           - Mostra ferramentas e status");
console.log("  fim                  - Encerra o jogo");
console.log("");
console.log("⚡ RECURSOS LIMITADOS:");
console.log("  🔦 Lanterna: 3 usos de bateria");
console.log("  🔑 Chave Pequena: 2 usos");
console.log("  🌿 Salgueiro: 1 uso (descartável)");
console.log("  💎 Cristal Lunar: 5 cargas");
console.log("  🗝️ Chave Mestra: 10 de energia");
console.log("  🕯️ Vela Assombrada: 6 usos (evita derrota no escuro)");
console.log("  ✨ Colação Mágica: 1 uso (descartável)");
console.log("");
console.log("⏰ CONDICÕES DE DERROTA:");
console.log("  - 20 turnos sem parar o relógio");
console.log("  - Vela apagar em sala escura");
console.log("");
console.log("🗺️  MAPA DO CASTELO:");
console.log("      [Torre Observatório]");
console.log("             ↑");
console.log("   [Sala dos Espelhos]");
console.log("             ↑");
console.log("[Grand Hall] ←→ [Biblioteca]");
console.log("             ↑");
console.log("      [Calabouço] ←→ [Sala do Trono]");
console.log("");
console.log("🔮 BOA SORTE, AVENTUREIRO! BUA HA HA HA");
console.log("================================================");
console.log("");

// Inicializa + inicia o jogo
try {
    let jogo = new JogoCastelo();
    jogo.joga();
} catch (error) {
    console.log("❌ Erro ao iniciar o jogo:", error.message);
    console.log("💡 Verifique se todas as dependências estão instaladas:");
    console.log("   npm install bycontract prompt-sync");
}