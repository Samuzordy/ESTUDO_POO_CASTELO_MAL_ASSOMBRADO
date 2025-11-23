import {Ferramenta} from "./Basicas.js";
import {validate} from "bycontract";

// ---------------------------------------------
export class Lanterna extends Ferramenta {
    #bateria;
    
    constructor() {
        super("lanterna");
        this.#bateria = 3;
    }
    
    usar() {
        if (this.#bateria > 0) {
            this.#bateria--;
            console.log(`🔦 Lanterna usada. Bateria: ${this.#bateria}/3`);
            return true;
        }
        console.log("🔦 Lanterna sem bateria!");
        return false;
    }

    get bateria() {
        return this.#bateria;
    }
}

// ---------------------------------------------
export class ChavePequena extends Ferramenta {
    #usos;
    
    constructor() {
        super("chave_pequena");
        this.#usos = 2;
    }
    
    usar() {
        if (this.#usos > 0) {
            this.#usos--;
            console.log(`🔑 Chave usada. Usos restantes: ${this.#usos}/2`);
            return true;
        }
        console.log("🔑 Chave gasta! Não pode mais ser usada.");
        return false;
    }

    get usos() {
        return this.#usos;
    }
}

// ---------------------------------------------
export class Salgueiro extends Ferramenta {
    #usado;
    
    constructor() {
        super("salgueiro");
        this.#usado = false;
    }
    
    usar() {
        if (!this.#usado) {
            this.#usado = true;
            console.log("🌿 Salgueiro usado! Ele se desfez em energia mágica.");
            return true;
        }
        console.log("🌿 Salgueiro já foi usado e não funciona mais.");
        return false;
    }

    get usado() {
        return this.#usado;
    }
}

// ---------------------------------------------
export class CristalLunar extends Ferramenta {
    #carga;
    
    constructor() {
        super("cristal_lunar");
        this.#carga = 5;
    }
    
    usar() {
        if (this.#carga > 0) {
            this.#carga--;
            console.log(`💎 Cristal Lunar usado. Carga: ${this.#carga}/5`);
            return true;
        }
        console.log("💎 Cristal Lunar sem energia!");
        return false;
    }

    get carga() {
        return this.#carga;
    }
}

// ---------------------------------------------
export class ColacaoMagica extends Ferramenta {
    #usos;
    
    constructor() {
        super("colacao_magica");
        this.#usos = 1;
    }
    
    usar() {
        if (this.#usos > 0) {
            this.#usos--;
            console.log("✨ Colação Mágica usada! Ela se esgotou.");
            return true;
        }
        console.log("✨ Colação Mágica já foi usada!");
        return false;
    }

    get usos() {
        return this.#usos;
    }
}

// ---------------------------------------------
export class ChaveMestra extends Ferramenta {
    #energia;
    
    constructor() {
        super("chave_mestra");
        this.#energia = 10;
    }
    
    usar() {
        if (this.#energia > 0) {
            this.#energia--;
            console.log(`🗝️ Chave Mestra usada. Energia: ${this.#energia}/10`);
            return true;
        }
        console.log("🗝️ Chave Mestra sem energia!");
        return false;
    }

    get energia() {
        return this.#energia;
    }
}

// ---------------------------------------------
export class VelaAssombrada extends Ferramenta {
    #tempo;
    
    constructor() {
        super("vela_assombrada");
        this.#tempo = 6;
    }
    
    usar() {
        if (this.#tempo > 0) {
            this.#tempo--;
            console.log(`🕯️ Vela usada. Tempo restante: ${this.#tempo}/6`);
            if (this.#tempo === 0) {
                console.log("🕯️ A vela apagou! A escuridão consome tudo...");
            }
            return true;
        }
        console.log("🕯️ Vela já apagou completamente!");
        return false;
    }

    get tempo() {
        return this.#tempo;
    }
}

// ---------------------------------------------
export class Engrenagem extends Ferramenta {
    constructor() {
        super("engrenagem");
    }
    
    usar() {
        console.log("⚙️ Engrenagem usada para reparar mecanismos!");
        return true;
    }
}