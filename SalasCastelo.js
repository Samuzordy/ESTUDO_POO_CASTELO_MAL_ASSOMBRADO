import { validate } from "bycontract";
import { Sala, Engine, Ferramenta, Objeto } from "./Basicas.js";
import { Lanterna, ChavePequena, Salgueiro, CristalLunar, ColacaoMagica, ChaveMestra, VelaAssombrada, Engrenagem } from "./FerramentasCastelo.js";
import { PortaFerro, Fantasma, LivroFechado, BauFerro, Pedestal, Amuleto, EspelhoQuebrado, PassagemSecreta, RelogioAntigo } from "./ObjetosCastelo.js";

// ---------------------------------------------
export class GrandHall extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Grand Hall", engine);
        
        let lanterna = new Lanterna();
        this.ferramentas.set(lanterna.nome, lanterna);
        
        let vela = new VelaAssombrada();
        this.ferramentas.set(vela.nome, vela);
        
        let portaFerro = new PortaFerro();
        this.objetos.set(portaFerro.nome, portaFerro);
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String","String"]);
        
        if (!this.engine.mochila.tem(ferramenta)){
            return false;
        }
        if (!this.objetos.has(objeto)){
            return false;
        }
        
        let obj = this.objetos.get(objeto);
        return obj.usar(this.engine.mochila.pega(ferramenta));
    }
}

// ---------------------------------------------
export class Biblioteca extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Biblioteca", engine);
        
        let chavePequena = new ChavePequena();
        this.ferramentas.set(chavePequena.nome, chavePequena);
        
        let colacao = new ColacaoMagica();
        this.ferramentas.set(colacao.nome, colacao);
        
        let livroFechado = new LivroFechado();
        this.objetos.set(livroFechado.nome, livroFechado);
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String","String"]);
        
        if (!this.engine.mochila.tem(ferramenta)){
            return false;
        }
        if (!this.objetos.has(objeto)){
            return false;
        }
        
        let obj = this.objetos.get(objeto);
        return obj.usar(this.engine.mochila.pega(ferramenta));
    }
}

// ---------------------------------------------
export class Calabouco extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Calabouco", engine);
        
        let salgueiro = new Salgueiro();
        this.ferramentas.set(salgueiro.nome, salgueiro);
        
        let engrenagem = new Engrenagem();
        this.ferramentas.set(engrenagem.nome, engrenagem);
        
        let fantasma = new Fantasma();
        this.objetos.set(fantasma.nome, fantasma);
        
        let bauFerro = new BauFerro();
        this.objetos.set(bauFerro.nome, bauFerro);
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String","String"]);
        
        if (!this.engine.mochila.tem(ferramenta)){
            return false;
        }
        if (!this.objetos.has(objeto)){
            return false;
        }
        
        let obj = this.objetos.get(objeto);
        let resultado = obj.usar(this.engine.mochila.pega(ferramenta));
        
        if (objeto === "bau_ferro" && resultado && obj.acaoOk) {
            let cristal = new CristalLunar();
            this.ferramentas.set(cristal.nome, cristal);
        }
        
        return resultado;
    }
}

// ---------------------------------------------
export class SalaTrono extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Sala do Trono", engine);
        
        let chaveMestra = new ChaveMestra();
        this.ferramentas.set(chaveMestra.nome, chaveMestra);
        
        let pedestal = new Pedestal();
        this.objetos.set(pedestal.nome, pedestal);
        
        let amuleto = new Amuleto();
        this.objetos.set(amuleto.nome, amuleto);
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String","String"]);
        
        if (objeto === "amuleto" && this.objetos.get("pedestal").acaoOk) {
            console.log("🎉 PARABÉNS! Você quebrou a maldição do castelo!");
            console.log("🏆 O Amuleto da Lua Prateada está salvo!");
            this.engine.indicaFimDeJogo();
            return true;
        }
        
        if (!this.engine.mochila.tem(ferramenta)){
            return false;
        }
        if (!this.objetos.has(objeto)){
            return false;
        }
        
        let obj = this.objetos.get(objeto);
        let resultado = obj.usar(this.engine.mochila.pega(ferramenta));
        
        if (objeto === "pedestal" && resultado && obj.acaoOk) {
            let amuletoObj = this.objetos.get("amuleto");
            amuletoObj.acaoOk = true;
            console.log("✨ O pedestal brilha intensamente! O amuleto agora pode ser pego!");
        }
        
        return resultado;
    }
}

// ---------------------------------------------
export class SalaEspelhos extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Sala dos Espelhos", engine);
        
        let espelhoQuebrado = new EspelhoQuebrado();
        this.objetos.set(espelhoQuebrado.nome, espelhoQuebrado);
        
        let passagemSecreta = new PassagemSecreta();
        this.objetos.set(passagemSecreta.nome, passagemSecreta);
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String","String"]);
        
        if (!this.engine.mochila.tem(ferramenta)){
            return false;
        }
        if (!this.objetos.has(objeto)){
            return false;
        }
        
        let obj = this.objetos.get(objeto);
        let resultado = obj.usar(this.engine.mochila.pega(ferramenta));
        
        if (objeto === "espelho_quebrado" && resultado && obj.acaoOk) {
            let passagem = this.objetos.get("passagem_secreta");
            passagem.acaoOk = true;
        }
        
        return resultado;
    }
}

// ---------------------------------------------
export class TorreObservatorio extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Torre Observatorio", engine);
        
        let relogioAntigo = new RelogioAntigo();
        this.objetos.set(relogioAntigo.nome, relogioAntigo);
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String","String"]);
        
        if (!this.engine.mochila.tem(ferramenta)){
            return false;
        }
        if (!this.objetos.has(objeto)){
            return false;
        }
        
        let obj = this.objetos.get(objeto);
        let resultado = obj.usar(this.engine.mochila.pega(ferramenta));
        
        if (objeto === "relogio_antigo" && resultado && obj.acaoOk) {
            console.log("⏰ VOCÊ PAROU O RELÓGIO! A maldição do tempo foi quebrada!");
            this.engine.relogioParado = true;
        }
        
        return resultado;
    }
}