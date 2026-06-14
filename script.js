// ============================================
// GARDEN GAME - CONFIGURAÇÕES MUNDIAIS
// ============================================
// Edite estas configurações para controlar o jogo

const WORLD_SETTINGS = {
    dia: 1,
    estacao: "Verão",
    horaAtual: 12
};

// ============================================
// TABELA DE CLIMA - 24 HORAS DO DIA
// ============================================
// Para cada hora: temperatura, clima principal, evento secundário

const CLIMATE_TABLE = {
    0: { temp: 12, clima: "Nublado", evento: "Nenhum" },
    1: { temp: 11, clima: "Nublado", evento: "Geada" },
    2: { temp: 10, clima: "Garoa", evento: "Nenhum" },
    3: { temp: 9, clima: "Nublado", evento: "Geada Negra" },
    4: { temp: 8, clima: "Nublado", evento: "Geada" },
    5: { temp: 10, clima: "Parcialmente Nublado", evento: "Nenhum" },
    6: { temp: 14, clima: "Parcialmente Nublado", evento: "Nenhum" },
    7: { temp: 18, clima: "Parcialmente Ensolarado", evento: "Nenhum" },
    8: { temp: 22, clima: "Ensolarado", evento: "Nenhum" },
    9: { temp: 25, clima: "Ensolarado", evento: "Nenhum" },
    10: { temp: 28, clima: "Ensolarado", evento: "Nenhum" },
    11: { temp: 30, clima: "Ensolarado", evento: "Nenhum" },
    12: { temp: 31, clima: "Parcialmente Nublado", evento: "Nenhum" },
    13: { temp: 30, clima: "Parcialmente Ensolarado", evento: "Nenhum" },
    14: { temp: 29, clima: "Parcialmente Ensolarado", evento: "Raios" },
    15: { temp: 28, clima: "Chuva", evento: "Nenhum" },
    16: { temp: 25, clima: "Chuva Forte", evento: "Granizo" },
    17: { temp: 22, clima: "Chuva", evento: "Nenhum" },
    18: { temp: 20, clima: "Parcialmente Nublado", evento: "Nenhum" },
    19: { temp: 18, clima: "Parcialmente Nublado", evento: "Nenhum" },
    20: { temp: 15, clima: "Nublado", evento: "Nenhum" },
    21: { temp: 14, clima: "Nublado", evento: "Nenhum" },
    22: { temp: 13, clima: "Nublado", evento: "Nenhum" },
    23: { temp: 12, clima: "Nublado", evento: "Nenhum" }
};

// ============================================
// DADOS DO JOGO
// ============================================

const PLANTS = {
    bananeira: {
        nome: "Bananeira",
        emoji: "🍌",
        preco: 50,
        tempoGrowth: 300,
        valorVenda: 150,
        raridade: "comum",
        tempIdeal: [25, 35],
        estacaoIdeal: ["Verão", "Primavera"],
        climasFavoraveis: ["Ensolarado", "Parcialmente Ensolarado"],
        climasDesfavoraveis: ["Neve", "Geada Negra"],
        imagem: "🌴"
    },
    abacateiro: {
        nome: "Abacateiro",
        emoji: "🥑",
        preco: 75,
        tempoGrowth: 400,
        valorVenda: 250,
        raridade: "incomum",
        tempIdeal: [18, 28],
        estacaoIdeal: ["Primavera", "Verão"],
        climasFavoraveis: ["Parcialmente Nublado", "Parcialmente Ensolarado"],
        climasDesfavoraveis: ["Chuva Forte", "Tempestade"],
        imagem: "🌳"
    },
    melancia: {
        nome: "Melancia",
        emoji: "🍉",
        preco: 40,
        tempoGrowth: 250,
        valorVenda: 120,
        raridade: "comum",
        tempIdeal: [25, 40],
        estacaoIdeal: ["Verão"],
        climasFavoraveis: ["Ensolarado"],
        climasDesfavoraveis: ["Chuva Forte", "Geada"],
        imagem: "🍉"
    },
    morango: {
        nome: "Morango",
        emoji: "🍓",
        preco: 60,
        tempoGrowth: 200,
        valorVenda: 180,
        raridade: "incomum",
        tempIdeal: [15, 25],
        estacaoIdeal: ["Outono", "Inverno"],
        climasFavoraveis: ["Parcialmente Nublado", "Garoa"],
        climasDesfavoraveis: ["Chuva Forte", "Tempestade"],
        imagem: "🍓"
    },
    goiaba: {
        nome: "Goiaba",
        emoji: "🍌",
        preco: 45,
        tempoGrowth: 280,
        valorVenda: 140,
        raridade: "comum",
        tempIdeal: [20, 30],
        estacaoIdeal: ["Verão", "Outono"],
        climasFavoraveis: ["Ensolarado", "Parcialmente Ensolarado"],
        climasDesfavoraveis: ["Geada Negra"],
        imagem: "🌾"
    },
    manga: {
        nome: "Manga",
        emoji: "🥭",
        preco: 85,
        tempoGrowth: 350,
        valorVenda: 280,
        raridade: "rara",
        tempIdeal: [22, 38],
        estacaoIdeal: ["Verão", "Primavera"],
        climasFavoraveis: ["Ensolarado", "Parcialmente Ensolarado"],
        climasDesfavoraveis: ["Chuva Forte", "Geada"],
        imagem: "🥭"
    },
    caju: {
        nome: "Caju",
        emoji: "🍎",
        preco: 70,
        tempoGrowth: 320,
        valorVenda: 220,
        raridade: "incomum",
        tempIdeal: [24, 36],
        estacaoIdeal: ["Verão"],
        climasFavoraveis: ["Ensolarado"],
        climasDesfavoraveis: ["Geada", "Geada Negra"],
        imagem: "🍎"
    },
    laranja: {
        nome: "Laranja",
        emoji: "🍊",
        preco: 55,
        tempoGrowth: 300,
        valorVenda: 160,
        raridade: "incomum",
        tempIdeal: [18, 32],
        estacaoIdeal: ["Primavera", "Verão"],
        climasFavoraveis: ["Parcialmente Nublado", "Parcialmente Ensolarado"],
        climasDesfavoraveis: ["Geada Negra"],
        imagem: "🍊"
    },
    tomate: {
        nome: "Tomate",
        emoji: "🍅",
        preco: 35,
        tempoGrowth: 200,
        valorVenda: 100,
        raridade: "comum",
        tempIdeal: [20, 28],
        estacaoIdeal: ["Verão"],
        climasFavoraveis: ["Ensolarado", "Parcialmente Ensolarado"],
        climasDesfavoraveis: ["Chuva Forte"],
        imagem: "🍅"
    },
    milho: {
        nome: "Milho",
        emoji: "🌽",
        preco: 30,
        tempoGrowth: 250,
        valorVenda: 110,
        raridade: "comum",
        tempIdeal: [20, 30],
        estacaoIdeal: ["Verão"],
        climasFavoraveis: ["Ensolarado"],
        climasDesfavoraveis: ["Tempestade"],
        imagem: "🌽"
    }
};

const MUTATIONS = {
    gigante: {
        nome: "Gigante",
        multiplicador: 2.5,
        cor: "#ff9800",
        chance: 0.1
    },
    dourada: {
        nome: "Dourada",
        multiplicador: 2.0,
        cor: "#ffd700",
        chance: 0.08
    },
    cristalina: {
        nome: "Cristalina",
        multiplicador: 1.8,
        cor: "#00bcd4",
        chance: 0.07
    },
    arcoiris: {
        nome: "Arco-Íris",
        multiplicador: 3.0,
        cor: "#9c27b0",
        chance: 0.03
    },
    radioativa: {
        nome: "Radioativa",
        multiplicador: 2.2,
        cor: "#00ff00",
        chance: 0.05
    },
    congelada: {
        nome: "Congelada",
        multiplicador: 1.6,
        cor: "#e0f7fa",
        chance: 0.06
    }
};

const PETS = {
    cachorro: {
        nome: "Cachorro",
        emoji: "🐶",
        preco: 500,
        raridade: "comum",
        bono: "crescimento",
        valor: 1.15
    },
    gato: {
        nome: "Gato",
        emoji: "🐱",
        preco: 600,
        raridade: "incomum",
        bono: "dinheiro",
        valor: 1.1
    },
    coelho: {
        nome: "Coelho",
        emoji: "🐰",
        preco: 700,
        raridade: "rara",
        bono: "mutacoes",
        valor: 1.3
    },
    passaro: {
        nome: "Pássaro",
        emoji: "🦜",
        preco: 800,
        raridade: "rara",
        bono: "producao",
        valor: 1.2
    },
    tartaruga: {
        nome: "Tartaruga",
        emoji: "🐢",
        preco: 1000,
        raridade: "epica",
        bono: "protecao",
        valor: 0.9
    },
    abelha: {
        nome: "Abelha",
        emoji: "🐝",
        preco: 900,
        raridade: "epica",
        bono: "polinizacao",
        valor: 1.25
    }
};

const GEARS = {
    regador_basico: {
        nome: "Regador Básico",
        emoji: "💧",
        preco: 100,
        raridade: "comum",
        bono: "crescimento",
        valor: 1.05
    },
    regador_avancado: {
        nome: "Regador Avançado",
        emoji: "🚿",
        preco: 300,
        raridade: "incomum",
        bono: "crescimento",
        valor: 1.15
    },
    fertilizante: {
        nome: "Fertilizante",
        emoji: "🧪",
        preco: 200,
        raridade: "comum",
        bono: "crescimento",
        valor: 1.1
    },
    sensor_climatico: {
        nome: "Sensor Climático",
        emoji: "📡",
        preco: 500,
        raridade: "rara",
        bono: "clima",
        valor: 1.2
    }
};

// ============================================
// ESTADO DO JOGO
// ============================================

class GameState {
    constructor() {
        this.money = 1000;
        this.level = 1;
        this.exp = 0;
        this.plants = new Array(9).fill(null);
        this.inventory = {};
        this.pets = [];
        this.gears = [];
        this.shopRestockTime = 0;
        this.lastSaveTime = Date.now();
    }

    save() {
        const data = JSON.stringify({
            money: this.money,
            level: this.level,
            exp: this.exp,
            plants: this.plants,
            inventory: this.inventory,
            pets: this.pets,
            gears: this.gears
        });
        localStorage.setItem('gardenGameSave', data);
        console.log('✅ Jogo salvo!');
    }

    load() {
        const data = localStorage.getItem('gardenGameSave');
        if (data) {
            const save = JSON.parse(data);
            this.money = save.money || 1000;
            this.level = save.level || 1;
            this.exp = save.exp || 0;
            this.plants = save.plants || new Array(9).fill(null);
            this.inventory = save.inventory || {};
            this.pets = save.pets || [];
            this.gears = save.gears || [];
            console.log('✅ Jogo carregado!');
        }
    }
}

// ============================================
// CLASSE DA PLANTA
// ============================================

class Plant {
    constructor(type) {
        const plantData = PLANTS[type];
        Object.assign(this, plantData);
        this.type = type;
        this.idade = 0;
        this.mutacao = null;
        this.plantedTime = Date.now();
        this.saude = 100;
        this.umidade = 50;
        this.estagio = 0; // 0-6
    }

    getEstagio() {
        const progresso = this.idade / this.tempoGrowth;
        if (progresso < 0.15) return 0; // Solo
        if (progresso < 0.3) return 1; // Semente
        if (progresso < 0.45) return 2; // Broto
        if (progresso < 0.6) return 3; // Planta jovem
        if (progresso < 0.75) return 4; // Planta média
        if (progresso < 0.9) return 5; // Planta adulta
        return 6; // Produção
    }

    getNomeEstagio() {
        const estagios = ["Solo", "Semente", "Broto", "Jovem", "Média", "Adulta", "Produção"];
        return estagios[this.getEstagio()];
    }

    getProgress() {
        return Math.min(100, (this.idade / this.tempoGrowth) * 100);
    }

    update(climateData) {
        const tempoPassado = (Date.now() - this.plantedTime) / 1000; // segundos
        this.idade = tempoPassado;

        // Afeta saúde baseado no clima
        this.aplicarClimatico(climateData);

        // Verifica mutação
        if (this.getEstagio() === 6 && !this.mutacao) {
            this.verificarMutacao();
        }
    }

    aplicarClimatico(climateData) {
        const { temp, clima, evento } = climateData;
        const [tempMin, tempMax] = this.tempIdeal;

        // Temperatura ideal
        if (temp < tempMin || temp > tempMax) {
            this.saude -= 5;
        } else {
            this.saude = Math.min(100, this.saude + 2);
        }

        // Clima favorável
        if (this.climasFavoraveis.includes(clima)) {
            this.saude = Math.min(100, this.saude + 1);
        }

        if (this.climasDesfavoraveis.includes(clima)) {
            this.saude -= 3;
        }

        // Eventos
        if (evento === "Geada") this.saude -= 10;
        if (evento === "Geada Negra") this.saude -= 25;
        if (evento === "Granizo") this.saude -= 15;
        if (evento === "Raios") {
            this.saude -= 20;
            if (Math.random() < 0.3) this.verificarMutacao();
        }

        // Chuva aumenta umidade
        if (clima.includes("Chuva")) {
            this.umidade = Math.min(100, this.umidade + 20);
        }

        this.saude = Math.max(0, this.saude);
    }

    verificarMutacao() {
        for (const [key, mut] of Object.entries(MUTATIONS)) {
            if (Math.random() < mut.chance) {
                this.mutacao = key;
                this.saude = Math.min(100, this.saude + 20);
                console.log(`🧬 Mutação detectada: ${mut.nome}!`);
                return;
            }
        }
    }

    getValorVenda() {
        let valor = this.valorVenda;
        
        // Bonus por saúde
        valor *= (this.saude / 100);

        // Bonus por mutação
        if (this.mutacao) {
            valor *= MUTATIONS[this.mutacao].multiplicador;
        }

        // Bonus por estagio de produção
        if (this.getEstagio() === 6) {
            valor *= 1.5;
        }

        return Math.floor(valor);
    }
}

// ============================================
// SISTEMA PRINCIPAL DO JOGO
// ============================================

class GameEngine {
    constructor() {
        this.gameState = new GameState();
        this.gameState.load();
        this.init();
        this.gameLoop();
    }

    init() {
        this.renderPlantingGrid();
        this.renderShops();
        this.renderPets();
        this.updateHUD();
        this.setupEventListeners();
    }

    gameLoop() {
        this.updateClimate();
        this.updatePlants();
        this.updateHUD();
        setTimeout(() => this.gameLoop(), 1000);
    }

    updateClimate() {
        const climateData = CLIMATE_TABLE[WORLD_SETTINGS.horaAtual];
        document.getElementById('time').textContent = `${String(WORLD_SETTINGS.horaAtual).padStart(2, '0')}:00`;
        document.getElementById('day').textContent = WORLD_SETTINGS.dia;
        document.getElementById('season').textContent = WORLD_SETTINGS.estacao;
        document.getElementById('temp').textContent = `${climateData.temp}°C`;
        document.getElementById('weather').textContent = climateData.clima;
        document.getElementById('event').textContent = climateData.evento;
    }

    updatePlants() {
        this.gameState.plants.forEach((plant, index) => {
            if (plant) {
                const climateData = CLIMATE_TABLE[WORLD_SETTINGS.horaAtual];
                plant.update(climateData);
            }
        });
        this.renderPlantingGrid();
    }

    updateHUD() {
        document.getElementById('money').textContent = this.gameState.money.toLocaleString('pt-BR');
        document.getElementById('level').textContent = this.gameState.level;
    }

    renderPlantingGrid() {
        const grid = document.getElementById('plantingGrid');
        grid.innerHTML = '';

        this.gameState.plants.forEach((plant, index) => {
            const slot = document.createElement('div');
            slot.className = `plant-slot ${plant ? 'occupied' : 'empty'}`;
            slot.onclick = () => this.handlePlantSlotClick(index);

            if (plant) {
                slot.innerHTML = `
                    <div class="plant-content">
                        <div style="font-size: 40px;">${plant.imagem}</div>
                        <div class="plant-info">
                            <strong>${plant.nome}</strong>
                            <div style="font-size: 10px;">${plant.getNomeEstagio()}</div>
                        </div>
                        <div class="plant-progress">
                            <div class="plant-progress-bar" style="width: ${plant.getProgress()}%"></div>
                        </div>
                        <div class="plant-info">❤️ ${Math.floor(plant.saude)}%</div>
                    </div>
                `;
            }

            grid.appendChild(slot);
        });
    }

    handlePlantSlotClick(index) {
        if (this.gameState.plants[index]) {
            this.showPlantDetail(index);
        } else {
            this.showPlantingMenu(index);
        }
    }

    showPlantingMenu(index) {
        const menu = document.createElement('div');
        menu.className = 'modal active';
        menu.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Plantar em posição ${index + 1}</h2>
                    <button class="close-btn" onclick="this.parentElement.parentElement.remove()">&times;</button>
                </div>
                <div class="modal-body" id="plantMenuBody">
                    <div class="shop-grid" id="plantSelection"></div>
                </div>
            </div>
        `;

        document.body.appendChild(menu);
        const plantSelection = document.getElementById('plantSelection');

        Object.entries(PLANTS).forEach(([key, plant]) => {
            const item = document.createElement('div');
            item.className = 'shop-item';
            item.innerHTML = `
                <span style="font-size: 30px;">${plant.emoji}</span>
                <div class="shop-item-name">${plant.nome}</div>
                <div class="shop-item-price">💰 ${plant.preco}</div>
                <div class="shop-item-rarity rarity-${plant.raridade}">${plant.raridade}</div>
            `;
            item.onclick = () => this.plantSeed(key, index, menu);
            plantSelection.appendChild(item);
        });
    }

    plantSeed(plantType, index, modal) {
        const plant = new Plant(plantType);
        const cost = PLANTS[plantType].preco;

        if (this.gameState.money >= cost) {
            this.gameState.money -= cost;
            this.gameState.plants[index] = plant;
            modal.remove();
            this.renderPlantingGrid();
            this.updateHUD();
            this.gameState.save();
            console.log(`🌱 ${plant.nome} plantada na posição ${index + 1}!`);
        } else {
            alert('💸 Dinheiro insuficiente!');
        }
    }

    showPlantDetail(index) {
        const plant = this.gameState.plants[index];
        const modal = document.getElementById('plantDetailModal');
        const body = document.getElementById('plantDetailBody');
        const nameEl = document.getElementById('plantName');

        nameEl.textContent = plant.nome + (plant.mutacao ? ` (${MUTATIONS[plant.mutacao].nome})` : '');

        body.innerHTML = `
            <div style="text-align: center;">
                <div style="font-size: 80px;">${plant.imagem}</div>
                <h3>${plant.getNomeEstagio()}</h3>
                <div style="margin: 20px 0;">
                    <p><strong>Progresso:</strong> ${Math.floor(plant.getProgress())}%</p>
                    <div class="plant-progress" style="height: 20px;">
                        <div class="plant-progress-bar" style="width: ${plant.getProgress()}%"></div>
                    </div>
                    <p style="margin-top: 10px;"><strong>❤️ Saúde:</strong> ${Math.floor(plant.saude)}%</p>
                    <p><strong>💧 Umidade:</strong> ${Math.floor(plant.umidade)}%</p>
                </div>
                <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 15px 0;">
                    <p><strong>Temp Ideal:</strong> ${plant.tempIdeal[0]}°C - ${plant.tempIdeal[1]}°C</p>
                    <p><strong>Estação Ideal:</strong> ${plant.estacaoIdeal.join(', ')}</p>
                    <p><strong>Valor de Venda:</strong> 💰 ${plant.getValorVenda()}</p>
                </div>
                ${plant.getEstagio() === 6 ? `
                    <button onclick="game.harvestPlant(${index})" class="sell-btn" style="background: #4caf50;">Colher Agora</button>
                ` : ''}
                <button onclick="closePlantDetail()" class="sell-btn" style="background: #f44336; margin-top: 10px;">Remover Planta</button>
            </div>
        `;

        modal.classList.add('active');
    }

    harvestPlant(index) {
        const plant = this.gameState.plants[index];
        const valor = plant.getValorVenda();
        this.gameState.money += valor;
        this.gameState.plants[index] = null;
        this.renderPlantingGrid();
        this.updateHUD();
        this.gameState.save();
        closePlantDetail();
        console.log(`🌾 Colhida! Ganhou 💰 ${valor}!`);
        alert(`Colhida com sucesso! Ganhou 💰 ${valor}!`);
    }

    renderShops() {
        // Seed Shop
        const seedShop = document.getElementById('seedShop');
        seedShop.innerHTML = '';
        Object.entries(PLANTS).slice(0, 5).forEach(([key, plant]) => {
            const item = document.createElement('div');
            item.className = 'shop-item';
            item.innerHTML = `
                <span style="font-size: 24px;">${plant.emoji}</span>
                <div class="shop-item-name">${plant.nome}</div>
                <div class="shop-item-price">💰 ${plant.preco}</div>
                <div class="shop-item-rarity rarity-${plant.raridade}">${plant.raridade}</div>
            `;
            item.onclick = () => this.buySeed(key);
            seedShop.appendChild(item);
        });

        // Gear Shop
        const gearShop = document.getElementById('gearShop');
        gearShop.innerHTML = '';
        Object.entries(GEARS).forEach(([key, gear]) => {
            const item = document.createElement('div');
            item.className = 'shop-item';
            item.innerHTML = `
                <span style="font-size: 24px;">${gear.emoji}</span>
                <div class="shop-item-name">${gear.nome}</div>
                <div class="shop-item-price">💰 ${gear.preco}</div>
                <div class="shop-item-rarity rarity-${gear.raridade}">${gear.raridade}</div>
            `;
            item.onclick = () => this.buyGear(key);
            gearShop.appendChild(item);
        });

        // Egg Shop
        const eggShop = document.getElementById('eggShop');
        eggShop.innerHTML = '';
        Object.entries(PETS).forEach(([key, pet]) => {
            const item = document.createElement('div');
            item.className = 'shop-item';
            item.innerHTML = `
                <span style="font-size: 24px;">${pet.emoji}</span>
                <div class="shop-item-name">${pet.nome}</div>
                <div class="shop-item-price">💰 ${pet.preco}</div>
                <div class="shop-item-rarity rarity-${pet.raridade}">${pet.raridade}</div>
            `;
            item.onclick = () => this.buyPet(key);
            eggShop.appendChild(item);
        });
    }

    buySeed(plantType) {
        const cost = PLANTS[plantType].preco;
        if (this.gameState.money >= cost) {
            this.gameState.money -= cost;
            if (!this.gameState.inventory[plantType]) {
                this.gameState.inventory[plantType] = 0;
            }
            this.gameState.inventory[plantType]++;
            this.updateHUD();
            this.gameState.save();
            console.log(`🌱 ${PLANTS[plantType].nome} adicionada ao inventário!`);
        } else {
            alert('💸 Dinheiro insuficiente!');
        }
    }

    buyGear(gearType) {
        const cost = GEARS[gearType].preco;
        if (this.gameState.money >= cost) {
            this.gameState.money -= cost;
            this.gameState.gears.push(gearType);
            this.updateHUD();
            this.gameState.save();
            console.log(`⚙️ ${GEARS[gearType].nome} comprado!`);
        } else {
            alert('💸 Dinheiro insuficiente!');
        }
    }

    buyPet(petType) {
        const cost = PETS[petType].preco;
        if (this.gameState.money >= cost) {
            this.gameState.money -= cost;
            this.gameState.pets.push(petType);
            this.updateHUD();
            this.renderPets();
            this.gameState.save();
            console.log(`🐶 ${PETS[petType].nome} adquirido!`);
        } else {
            alert('💸 Dinheiro insuficiente!');
        }
    }

    renderPets() {
        const petsDisplay = document.getElementById('petsDisplay');
        petsDisplay.innerHTML = '';

        if (this.gameState.pets.length === 0) {
            petsDisplay.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">Nenhum pet ainda</p>';
            return;
        }

        this.gameState.pets.forEach((petType, index) => {
            const pet = PETS[petType];
            const card = document.createElement('div');
            card.className = 'pet-card';
            card.innerHTML = `
                <div class="pet-emoji">${pet.emoji}</div>
                <div class="pet-name">${pet.nome}</div>
                <div class="pet-bonus">+${Math.floor((pet.valor - 1) * 100)}% ${pet.bono}</div>
            `;
            petsDisplay.appendChild(card);
        });
    }

    setupEventListeners() {
        document.getElementById('toggleInventory').onclick = () => {
            const modal = document.getElementById('inventoryModal');
            const body = document.getElementById('inventoryBody');
            body.innerHTML = '';

            if (Object.keys(this.gameState.inventory).length === 0) {
                body.innerHTML = '<p style="text-align: center; color: #999;">Inventário vazio</p>';
            } else {
                Object.entries(this.gameState.inventory).forEach(([key, quantity]) => {
                    const plant = PLANTS[key];
                    const item = document.createElement('div');
                    item.className = 'inventory-item';
                    item.innerHTML = `
                        <div class="inventory-item-info">
                            <h4>${plant.nome}</h4>
                            <p>Valor: 💰 ${plant.valorVenda}</p>
                        </div>
                        <div class="inventory-item-quantity">${quantity}x</div>
                    `;
                    body.appendChild(item);
                });
            }

            modal.classList.add('active');
        };

        document.getElementById('toggleShop').onclick = () => {
            document.getElementById('shopModal').classList.add('active');
        };

        document.getElementById('saveGame').onclick = () => {
            this.gameState.save();
            alert('✅ Jogo salvo com sucesso!');
        };

        document.getElementById('sellAll').onclick = () => {
            let totalValue = 0;
            Object.entries(this.gameState.inventory).forEach(([key, quantity]) => {
                const plant = PLANTS[key];
                totalValue += plant.valorVenda * quantity;
            });

            if (totalValue > 0) {
                this.gameState.money += totalValue;
                this.gameState.inventory = {};
                this.updateHUD();
                this.gameState.save();
                alert(`✅ Vendido! Ganhou 💰 ${totalValue}!`);
                const sellingInfo = document.getElementById('sellingInfo');
                sellingInfo.innerHTML = '<p style="text-align: center; color: #4caf50; font-weight: bold;">Nada para vender</p>';
            } else {
                alert('Nada para vender!');
            }
        };
    }
}

// ============================================
// FUNÇÕES AUXILIARES
// ============================================

function closeInventory() {
    document.getElementById('inventoryModal').classList.remove('active');
}

function closeShop() {
    document.getElementById('shopModal').classList.remove('active');
}

function closePlantDetail() {
    document.getElementById('plantDetailModal').classList.remove('active');
}

function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));

    if (tabName === 'seeds') {
        document.getElementById('seedsTab').classList.add('active');
        document.querySelectorAll('.tab-btn')[0].classList.add('active');
    } else if (tabName === 'gear') {
        document.getElementById('gearTab').classList.add('active');
        document.querySelectorAll('.tab-btn')[1].classList.add('active');
    } else if (tabName === 'eggs') {
        document.getElementById('eggsTab').classList.add('active');
        document.querySelectorAll('.tab-btn')[2].classList.add('active');
    }
}

// ============================================
// INICIALIZAR O JOGO
// ============================================

let game;
window.addEventListener('DOMContentLoaded', () => {
    game = new GameEngine();
    console.log('🎮 Garden Game iniciado!');
    console.log('⚙️ EDITE WORLD_SETTINGS para alterar dia, estação e hora!');
});
