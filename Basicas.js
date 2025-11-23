import {validate} from "bycontract";
import promptsync from 'prompt-sync';
const prompt = promptsync({sigint: true});

// ---------------------------------------------
export class Ferramenta {
	#nome;

	constructor(nome) {
        validate(nome,"String");
		this.#nome = nome;
	}

	get nome() {
		return this.#nome;
	}
	
	usar() {
		return true;
	}
}

// ---------------------------------------------
export class Mochila{
	#ferramentas;
	#capacidade;

	constructor(capacidade = 5){
		this.#ferramentas = [];
		this.#capacidade = capacidade;
	}

	guarda(ferramenta){
		validate(ferramenta,Ferramenta);
		
		if (this.#ferramentas.length >= this.#capacidade) {
			throw new Error(`Mochila cheia! Capacidade: ${this.#capacidade}`);
		}
		
		this.#ferramentas.push(ferramenta);
	}

	pega(nomeFerramenta){
		validate(arguments,["String"]);
		let ferramenta = this.#ferramentas.find(f => f.nome === nomeFerramenta);
		return ferramenta;
	}

	tem(nomeFerramenta){
		validate(arguments,["String"]);
		return this.#ferramentas.some(f => f.nome === nomeFerramenta);
	}

	inventario(){
		return this.#ferramentas.map(obj => obj.nome).join(", ");
	}

	get capacidade() {
		return this.#capacidade;
	}

	get espacoLivre() {
		return this.#capacidade - this.#ferramentas.length;
	}

	get cheia() {
		return this.#ferramentas.length >= this.#capacidade;
	}

	remove(nomeFerramenta) {
		validate(nomeFerramenta, "String");
		const index = this.#ferramentas.findIndex(f => f.nome === nomeFerramenta);
		if (index !== -1) {
			return this.#ferramentas.splice(index, 1)[0];
		}
		return null;
	}
}

// ---------------------------------------------
export class Objeto {
	#nome;
    #descricaoAntesAcao;
    #descricaoDepoisAcao;
    #acaoOk;
    	
	constructor(nome,descricaoAntesAcao, descricaoDepoisAcao) {
		validate(arguments,["String","String","String"]);
		this.#nome = nome;
		this.#descricaoAntesAcao = descricaoAntesAcao;
		this.#descricaoDepoisAcao = descricaoDepoisAcao;
		this.#acaoOk = false;
	}
	
	get nome(){
		return this.#nome;
	}

	get acaoOk() {
		return this.#acaoOk;
	}

	set acaoOk(acaoOk) {
		validate(acaoOk,"Boolean");
		this.#acaoOk = acaoOk;
	}

	get descricao() {
		if (!this.acaoOk) {
			return this.#descricaoAntesAcao;
		}else {
			return this.#descricaoDepoisAcao;
		}
	}

	usa(ferramenta){
		return false;
	}
}

// ---------------------------------------------
export class Sala {
	#nome;
	#objetos;
	#ferramentas;
	#portas;
	#engine;
	
	constructor(nome,engine) {
		validate(arguments,["String",Engine]);
		this.#nome = nome;
		this.#objetos = new Map();
		this.#ferramentas = new Map();
		this.#portas = new Map();
		this.#engine = engine;
	}

	get nome() {
		return this.#nome;
	}
	
	get objetos() {
		return this.#objetos;
	}

	get ferramentas() {
		return this.#ferramentas;
	}
	
	get portas(){
		return this.#portas;
	}

	get engine(){
		return this.#engine;
	}
	
	objetosDisponiveis(){
		let arrObjs = [...this.#objetos.values()];
    	return arrObjs.map(obj=>obj.nome+":"+obj.descricao);
	}

	ferramentasDisponiveis(){
		let arrFer = [...this.#ferramentas.values()];
    	return arrFer.map(f=>f.nome);		
	}
	
	portasDisponiveis(){
		let arrPortas = [...this.#portas.values()];
    	return arrPortas.map(sala=>sala.nome);
	}
	
	pega(nomeFerramenta) {
		validate(nomeFerramenta,"String");
		let ferramenta = this.#ferramentas.get(nomeFerramenta);
		if (ferramenta != null) {
			if (this.#engine.mochila.cheia) {
				console.log(`🎒 Mochila cheia! Capacidade: ${this.#engine.mochila.capacidade}`);
				return false;
			}
			
			try {
				this.#engine.mochila.guarda(ferramenta);
				this.#ferramentas.delete(nomeFerramenta);
				return true;
			} catch (error) {
				console.log("❌ " + error.message);
				return false;
			}
		}else {
			return false;
		}
	}

	sai(porta) {
		validate(porta,"String");
		return this.#portas.get(porta);
	}

	textoDescricao() {
		let descricao = "Você está no "+this.nome+"\n";
        if (this.objetos.size == 0){
            descricao += "Não há objetos na sala\n";
        }else{
            descricao += "Objetos: "+this.objetosDisponiveis()+"\n";
        }
        if (this.ferramentas.size == 0){
            descricao += "Não há ferramentas na sala\n";
        }else{
            descricao += "Ferramentas: "+this.ferramentasDisponiveis()+"\n";
        }
        descricao += "Portas: "+this.portasDisponiveis()+"\n";
        descricao += `🎒 Mochila: ${this.#engine.mochila.espacoLivre}/${this.#engine.mochila.capacidade} espaços livres\n`;
        
		return descricao;
	}

	usa(ferramenta,objeto){
		return false;
	}
}

// ---------------------------------------------
export class Engine{
	#mochila;
	#salaCorrente;
	#fim;

	constructor(){
		this.#mochila = new Mochila(6); 
		this.#salaCorrente = null;
		this.#fim = false;
		this.criaCenario();
	}

	get mochila(){
		return this.#mochila;
	}

	get salaCorrente(){
		return this.#salaCorrente;
	}

	set salaCorrente(sala){
		validate(sala,Sala);
		this.#salaCorrente = sala;
	}

	get fim() {
		return this.#fim;
	}

	indicaFimDeJogo(){
		this.#fim = true;
	}

	verificaDerrota() {
		return false;
	}

	criaCenario(){}

	joga() {
		let novaSala = null;
		let acao = "";
		let tokens = null;
		while (!this.#fim) {
			console.log("-------------------------");
			console.log(this.salaCorrente.textoDescricao());
			acao = prompt("O que voce deseja fazer? ");
			tokens = acao.split(" ");
			
		
			if (this.verificaDerrota()) {
				break;
			}
			
			switch (tokens[0]) {
			case "fim":
				this.#fim = true;
				break;
			case "pega":
				if (this.salaCorrente.pega(tokens[1])) {
					console.log("Ok! " + tokens[1] + " guardado!");
				} else {
					console.log("Objeto " + tokens[1] + " não encontrado.");
				}
				break;
			case "inventario":
				console.log("Ferramentas disponiveis para serem usadas: " + this.#mochila.inventario());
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
					if (this.salaCorrente.usa(ferramenta,objeto)) {
						console.log("Feito !!");
						if (this.#fim == true){
							console.log("Parabens, voce venceu!");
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
					this.#salaCorrente = novaSala;
				}
				break;
			default:
				console.log("Comando desconhecido: " + tokens[0]);
				break;
			}

		}
		console.log("Jogo encerrado!");
	}
}