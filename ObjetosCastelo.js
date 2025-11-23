import { validate } from "bycontract";
import { Objeto, Ferramenta } from "./Basicas.js";
import { Lanterna, ChavePequena, Salgueiro, CristalLunar, ColacaoMagica } from "./FerramentasCastelo.js";

// ---------------------------------------------
export class PortaFerro extends Objeto {
    constructor() {
        super("porta_ferro", 
            "Uma porta maciça de ferro trancada com cadeado antigo",
            "A porta está aberta, revelando escadas para o calabouço");
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta.nome === "chave_pequena" && ferramenta.usar()) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

// ---------------------------------------------
export class Fantasma extends Objeto {
    constructor() {
        super("fantasma",
            "O espectro do guarda bloqueia a passagem com olhos vazios",
            "O fantasma desapareceu, revelando um baú antigo");
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta.nome === "salgueiro" && ferramenta.usar()) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

// ---------------------------------------------
export class LivroFechado extends Objeto {
    constructor() {
        super("livro_fechado",
            "Um livro encadernado em couro com fecho de prata",
            "O livro está aberto, mostrando um feitiço contra fantasmas");
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta.nome === "lanterna" && ferramenta.usar()) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

// ---------------------------------------------
export class BauFerro extends Objeto {
    constructor() {
        super("bau_ferro",
            "Um baú reforçado com fechadura complexa",
            "O baú está aberto. Dentro há um cristal lunar brilhante!");
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta.nome === "chave_pequena" && ferramenta.usar()) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

// ---------------------------------------------
export class Pedestal extends Objeto {
    constructor() {
        super("pedestal",
            "Um pedestal de mármore com o Amuleto da Lua Prateada, envolto em energia azul",
            "A barreira mágica desapareceu! O Amuleto da Lua Prateada está ao seu alcance!");
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta.nome === "cristal_lunar") {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

// ---------------------------------------------
export class Amuleto extends Objeto {
    constructor() {
        super("amuleto",
            "O Amuleto da Lua Prateada brilha intensamente",
            "Você pegou o amuleto! A maldição foi quebrada!");
    }

    usar(ferramenta) {
        this.acaoOk = true;
        return true;
    }
}

// ---------------------------------------------
export class EspelhoQuebrado extends Objeto {
    constructor() {
        super("espelho_quebrado",
            "Um espelho antigo quebrado em vários pedaços. Os cristais estão espalhados pelo chão",
            "O espelho foi reparado! Ele reflete uma passagem secreta na parede!");
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta.nome === "colacao_magica" && ferramenta.usar()) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

// ---------------------------------------------
export class PassagemSecreta extends Objeto {
    constructor() {
        super("passagem_secreta",
            "Uma passagem secreta revelada pelo espelho reparado. Está trancada por uma energia sombria",
            "A passagem está aberta, levando à Torre Observatório!");
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta.nome === "cristal_lunar") {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

// ---------------------------------------------
export class RelogioAntigo extends Objeto {
    constructor() {
        super("relogio_antigo",
            "Um relógio de pêndulo antigo marcando 23:55. Falta pouco para a meia-noite!",
            "O relógio parou! Você quebrou a maldição do tempo!");
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta.nome === "engrenagem" && ferramenta.usar()) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}