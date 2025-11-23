import {Engine} from "./Basicas.js"
import { GrandHall, Biblioteca, Calabouco, SalaTrono, SalaEspelhos, TorreObservatorio } from "./SalasCastelo.js";
import promptsync from 'prompt-sync';
const prompt = promptsync({sigint: true});

export class JogoCastelo extends Engine{
    #turnos;
    #relogioParado;
    
    constructor(){
        super();
        this.#turnos = 0;
        this.#relogioParado = false;
    }

    get turnos() {
        return this.#turnos;
    }

    get relogioParado() {
        return this.#relogioParado;
    }

    set relogioParado(valor) {
        this.#relogioParado = valor;
    }

    verificaDerrota() {
        if (this.#turnos >= 30 && !this.#relogioParado) {
            console.log("⏰ MEIA-NOITE! O relógio tocou e a maldição se completou!");
            console.log("💀 Você ficou preso no castelo para sempre...");
            this.indicaFimDeJogo();
            return true;
        }
        
        let vela = this.mochila.pega("vela_assombrada");
        if (vela && vela.tempo === 0) {
            let salasEscuras = ["Calabouco", "Sala dos Espelhos"];
            if (salasEscuras.includes(this.salaCorrente.nome)) {
                console.log("🕯️ A VELA APAGOU! A escuridão consumiu sua alma...");
                this.indicaFimDeJogo();
                return true;
            }
        }

        if (this.#turnos === 25 && !this.#relogioParado) {
            console.log("⚠️  Faltam apenas 5 turnos para a meia-noite! Apresse-se!");
        }
        
        return false;
    }

    incrementaTurno() {
        this.#turnos++;
    }

    joga() {
        let novaSala = null;
        let acao = "";
        let tokens = null;
        
        console.log("🏰 BEM-VINDO AO CASTELO ASSOMBRADO! 🏰");
        console.log("⏰ Você tem até 30 turnos para encontrar o Amuleto da Lua Prateada!");
        console.log("🕯️ Cuidado com a escuridão... a vela pode apagar!");
        
        while (!this.fim) {
            console.log("-------------------------");
            console.log(`⏱️  Turno: ${this.#turnos}/30 ${this.#relogioParado ? '(Relógio Parado)' : ''}`);
            console.log(this.salaCorrente.textoDescricao());
            
            acao = prompt("O que voce deseja fazer? ");
            tokens = acao.split(" ");
            
            this.incrementaTurno();
            
            if (this.verificaDerrota()) {
                break;
            }
            
            switch (tokens[0]) {
            case "fim":
                this.indicaFimDeJogo();
                break;
            case "pega":
                if (this.salaCorrente.pega(tokens[1])) {
                    console.log("Ok! " + tokens[1] + " guardado!");
                } else {
                    console.log("Objeto " + tokens[1] + " não encontrado.");
                }
                break;
            case "inventario":
                console.log("🎒 Mochila: " + this.mochila.inventario());
                let ferramentas = this.mochila.inventario().split(", ");
                ferramentas.forEach(nome => {
                    let ferramenta = this.mochila.pega(nome);
                    if (ferramenta) {
                        if (ferramenta.bateria !== undefined) {
                            console.log("   🔦 Lanterna - Bateria: " + ferramenta.bateria + "/3");
                        } else if (ferramenta.usos !== undefined) {
                            console.log("   🔑 Chave Pequena - Usos: " + ferramenta.usos + "/2");
                        } else if (ferramenta.carga !== undefined) {
                            console.log("   💎 Cristal Lunar - Carga: " + ferramenta.carga + "/5");
                        } else if (ferramenta.energia !== undefined) {
                            console.log("   🗝️ Chave Mestra - Energia: " + ferramenta.energia + "/10");
                        } else if (ferramenta.tempo !== undefined) {
                            console.log("   🕯️ Vela Assombrada - Tempo: " + ferramenta.tempo + "/6");
                        } else if (ferramenta.usado !== undefined) {
                            console.log("   🌿 Salgueiro - " + (ferramenta.usado ? "USADO" : "Disponível"));
                        } else if (ferramenta.usos !== undefined && ferramenta.nome === "colacao_magica") {
                            console.log("   ✨ Colação Mágica - " + (ferramenta.usos > 0 ? "Disponível" : "USADA"));
                        }
                    }
                });
                console.log(`🎒 Espaço livre: ${this.mochila.espacoLivre}/${this.mochila.capacidade}`);
                break;
            case "descarta":
                let ferramentaDescarta = tokens[1];
                let removida = this.mochila.remove(ferramentaDescarta);
                if (removida) {
                    console.log("🗑️  " + ferramentaDescarta + " descartado da mochila!");
                } else {
                    console.log("❌ Ferramenta " + ferramentaDescarta + " não encontrada na mochila.");
                }
                break;
            case "usa":
                let ferramenta = tokens[1];
                let objeto = tokens.slice(2).join(" ");
                if (this.salaCorrente.usa(ferramenta, objeto)) {
                    console.log("Feito !!");
                    if (this.fim){
                        console.log("🎉 PARABÉNS! Você quebrou a maldição do castelo!");
                        console.log("🏆 O Amuleto da Lua Prateada está salvo!");
                    }
                } else {
                    console.log("Não é possível usar " + ferramenta + " sobre " + objeto + " nesta sala");
                }
                break;
            case "sai":
                let nomeSala = tokens.slice(1).join(" ");
                novaSala = this.salaCorrente.sai(nomeSala);
                if (novaSala == null) {
                    console.log("Sala desconhecida ...");
                } else {
                    this.salaCorrente = novaSala;
                }
                break;
            default:
                console.log("Comando desconhecido: " + tokens[0]);
                break;
            }
        }
        console.log("Jogo encerrado!");
    }

    criaCenario(){
        let grandHall = new GrandHall(this);
        let biblioteca = new Biblioteca(this);
        let calabouco = new Calabouco(this);
        let salaTrono = new SalaTrono(this);
        let salaEspelhos = new SalaEspelhos(this);
        let torreObservatorio = new TorreObservatorio(this);

        grandHall.portas.set("Biblioteca", biblioteca);
        grandHall.portas.set("Calabouco", calabouco);
        grandHall.portas.set("Sala dos Espelhos", salaEspelhos);
        
        biblioteca.portas.set("Grand Hall", grandHall);
        
        calabouco.portas.set("Grand Hall", grandHall);
        calabouco.portas.set("Sala do Trono", salaTrono);
        
        salaTrono.portas.set("Calabouco", calabouco);
        
        salaEspelhos.portas.set("Grand Hall", grandHall);

        salaEspelhos.portas.set("Torre Observatorio", torreObservatorio);
        
        torreObservatorio.portas.set("Sala dos Espelhos", salaEspelhos);

        this.salaCorrente = grandHall;
    }
}