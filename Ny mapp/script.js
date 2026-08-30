let carrots = 0;
let perSecond = 0;

let farmCost = 50;
let machineCost = 250;

// Ladda sparat spel
let savedGame = localStorage.getItem("morotsclicker");

if (savedGame) {
    let game = JSON.parse(savedGame);

    carrots = game.carrots;
    perSecond = game.perSecond;
    farmCost = game.farmCost;
    machineCost = game.machineCost;
}

// Klicka på moroten
document.getElementById("carrot").onclick = function() {
    carrots++;
    update();
};

// Köp morotsodling
function buyFarm() {
    if (carrots >= farmCost) {
        carrots -= farmCost;
        perSecond += 1;
        farmCost = Math.floor(farmCost * 1.5);
        update();
    }
}

// Köp morotsmaskin
function buyMachine() {
    if (carrots >= machineCost) {
        carrots -= machineCost;
        perSecond += 5;
        machineCost = Math.floor(machineCost * 1.5);
        update();
    }
}

// Uppdatera sidan
function update() {
    document.getElementById("count").textContent = carrots;
    document.getElementById("perSecond").textContent = perSecond;

    document.getElementById("farmButton").textContent =
        "🌱 Morotsodling – " + farmCost + " morötter";

    document.getElementById("machineButton").textContent =
        "⚙️ Morotsmaskin – " + machineCost + " morötter";
}

// Spara spelet
function saveGame() {
    let game = {
        carrots: carrots,
        perSecond: perSecond,
        farmCost: farmCost,
        machineCost: machineCost
    };

    localStorage.setItem("morotsclicker", JSON.stringify(game));
}

// Morötter varje sekund
setInterval(function() {
    carrots += perSecond;
    update();
}, 1000);

// Spara automatiskt var 5:e sekund
setInterval(function() {
    saveGame();
}, 5000);

update();
