let playerName = localStorage.getItem("playerName") || "";

function updatePlayerName() {
    document.getElementById("playerName").textContent =
        "召喚士：" + (playerName || "未登録");
}

function changePlayerName() {
    const newName = prompt(
        "召喚士の名前を入力してください",
        playerName
    );

    if (newName === null || newName.trim() === "") {
        return;
    }

    playerName = newName.trim();
    localStorage.setItem("playerName", playerName);
    updatePlayerName();
}

if (!playerName) {
    changePlayerName();
}

updatePlayerName();


let bgmVolume = Number(localStorage.getItem("bgmVolume") ?? 30);
let seVolume = Number(localStorage.getItem("seVolume") ?? 50);
let audioContext, bgmGain, seGain, bgmSource;
let audioStarted = false;
const audioBuffers = new Map();
const soundFiles = ["bgm", "card", "extra", "page", "summon", "nunu_summon"];

function loadSound(name) {
    if (!audioBuffers.has(name)) {
        const promise = new Promise((resolve, reject) => {
            // XHR also supports local files in browsers that permit local access.
            const request = new XMLHttpRequest();
            request.open("GET", "sounds/" + name + ".mp3");
            request.responseType = "arraybuffer";
            request.onload = () => {
                if ((request.status >= 200 && request.status < 300) || request.status === 0) {
                    audioContext.decodeAudioData(request.response, resolve, reject);
                } else reject(new Error("Audio HTTP " + request.status));
            };
            request.onerror = () => reject(new Error("Audio load failed: " + name));
            request.send();
        }).catch(error => { audioBuffers.delete(name); console.warn(error); return null; });
        audioBuffers.set(name, promise);
    }
    return audioBuffers.get(name);
}

function startAudio() {
    try {
        if (!audioContext) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            audioContext = new AudioContextClass();
            bgmGain = audioContext.createGain();
            seGain = audioContext.createGain();
            bgmGain.gain.value = bgmVolume / 100;
            seGain.gain.value = seVolume / 100;
            bgmGain.connect(audioContext.destination);
            seGain.connect(audioContext.destination);
        }
        audioStarted = true;
        audioContext.resume().catch(console.warn);
        soundFiles.forEach(loadSound);
        if (!bgmSource) {
            loadSound("bgm").then(buffer => {
                if (!buffer || bgmSource) return;
                bgmSource = audioContext.createBufferSource();
                bgmSource.buffer = buffer;
                bgmSource.loop = true;
                bgmSource.connect(bgmGain);
                bgmSource.start();
            }).catch(console.warn);
        }
    } catch (error) { console.warn(error); }
}

function playSound(name, loop = false) {
    let source, stopped = false;
    if (audioContext && !document.hidden) {
        loadSound(name).then(buffer => {
            if (!buffer || stopped || document.hidden) return;
            source = audioContext.createBufferSource();
            source.buffer = buffer;
            source.loop = loop;
            source.connect(seGain);
            source.onended = () => source.disconnect();
            source.start();
        }).catch(console.warn);
    }
    return { stop() { stopped = true; if (source) { try { source.stop(); } catch {} } } };
}

function pauseGameAudio() {
    if (audioContext) audioContext.suspend().catch(console.warn);
}
function resumeGameAudio() {
    if (audioStarted && audioContext && !document.hidden) audioContext.resume().catch(console.warn);
}
document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseGameAudio();
    else resumeGameAudio();
});
window.addEventListener("pagehide", pauseGameAudio);
window.addEventListener("pageshow", resumeGameAudio);
document.addEventListener("pointerdown", resumeGameAudio);

function changeBgmVolume(value) {
    bgmVolume = Number(value);
    if (bgmGain) bgmGain.gain.value = bgmVolume / 100;
    localStorage.setItem("bgmVolume", bgmVolume);
}
function changeSeVolume(value) {
    seVolume = Number(value);
    if (seGain) seGain.gain.value = seVolume / 100;
    localStorage.setItem("seVolume", seVolume);
}

document.getElementById("bgmVolume").value = bgmVolume;
document.getElementById("seVolume").value = seVolume;
document.getElementById("bgmValue").textContent = bgmVolume + "%";
document.getElementById("seValue").textContent = seVolume + "%";
function summon() {
    startAudio();

         const rates = [
        { rarity: 1, rate: 39.9 },
        { rarity: 2, rate: 32 },
        { rarity: 3, rate: 19 },
        { rarity: 4, rate: 6 },
        { rarity: 5, rate: 1.7 },
        { rarity: 6, rate: 1.3 },
        { rarity: 7, rate: 0.1 }
    ];

    const availableRates = rates.filter(r =>
        characters.some(c => c.rarity === r.rarity)
    );


    const total = availableRates.reduce((sum, r) => sum + r.rate, 0);

    let random = Math.random() * total;
    let selectedRarity = availableRates[0].rarity;

    for (const r of availableRates) {
        random -= r.rate;

        if (random < 0) {
            selectedRarity = r.rarity;
            break;
        }
    }

    const candidates = characters.filter(c =>
        c.rarity === selectedRarity
    );

    const number = Math.floor(Math.random() * candidates.length);
    const character = candidates[number];

    const cards = document.getElementById("cards");
    const result = document.getElementById("result");
    const image = document.getElementById("characterImage");
    const button = document.getElementById("summonButton");

    button.disabled = true;
    result.textContent = "召喚中...";
    image.hidden = true;
    document.getElementById("imageHint").hidden = true;
    cards.innerHTML = "";

    const tarot = character.tarot || [];

   function addCard() {
    const wrapper = document.createElement("div");
    wrapper.style.display = "inline-flex";
    wrapper.style.flexDirection = "column";
    wrapper.style.alignItems = "center";
    wrapper.style.verticalAlign = "top";
    wrapper.style.width = "100px";
    wrapper.style.marginRight = "5px";

    const card = document.createElement("img");
    card.src = "images/タロット裏側.png";
    card.style.width = "100%";
    card.style.height = "150px";

    const label = document.createElement("div");
    label.className = "tarot-label";
    label.style.fontSize = "12px";
    label.style.color = "#e8ca83";
    label.style.textAlign = "center";
    label.style.marginTop = "8px";

    wrapper.appendChild(card);
    wrapper.appendChild(label);
    cards.appendChild(wrapper);
}

    for (let i = 0; i < 3; i++) {
        addCard();
    }

    tarot.forEach((data, index) => {
        setTimeout(() => {
         const wrapper = cards.children[index];
const card = wrapper.querySelector("img");
const label = wrapper.querySelector(".tarot-label");
            card.style.transition = "transform 0.25s ease-in";
            card.style.transform = "rotateY(90deg)";

            setTimeout(() => {
                card.src = "tarot/" + data.image;
            const info = getTarotInfo(data);

label.style.whiteSpace = "pre-line";
label.textContent =
    info.name + "\n" +
    info.position + "\n" +
    info.meaning;
                playSound("card");
                card.style.border = "2px solid #c9a45c";
                card.style.borderRadius = "5px";
                card.style.boxSizing = "border-box";
                if (/^\d{2}-/.test(data.image)) {
                    card.style.boxShadow = "0 0 15px gold, 0 0 30px gold";
                    card.style.border = "2px solid gold";
                }

                card.style.transition = "transform 0.25s ease-out";
                card.style.transform = data.reversed
                    ? "rotateY(0deg) rotate(180deg)"
                    : "rotateY(0deg)";
            }, 250);

            if (/^\d{2}-/.test(data.image) &&
                cards.children.length < tarot.length &&
                cards.children.length < 5) {
                addCard();
                playSound("extra");

                result.textContent = "✦ 追加召喚！ ✦";
                result.style.color = "gold";
                result.style.textShadow = "0 0 15px gold";

                const newCard = cards.lastElementChild;

                newCard.animate(
                    [
                        {
                            opacity: 0,
                            transform: "scale(0.3)",
                            boxShadow: "0 0 50px gold"
                        },
                        {
                            opacity: 1,
                            transform: "scale(1)",
                            boxShadow: "0 0 0px gold"
                        }
                    ],
                    {
                        duration: 600,
                        easing: "ease-out"
                    }
                );
            }
        }, (index + 1) * 1000);
    });

    setTimeout(async () => {
        await playGrimoire(character.rarity);
  cards.innerHTML = "";
  cards.style.minHeight = "";
 result.textContent = "";

        image.src = "images/" + character.image;
        image.hidden = false;
        document.getElementById("imageHint").hidden = false;
if (character.rarity === 7) {
    playSound("nunu_summon");
}
        const rarityColors = {
            1: "#c0c0c0",
            2: "#55dd77",
            3: "#4488ff",
            4: "#bb66ff",
            5: "#ffcc33",
            6: "#ff7799",
            7: "#ffffff"
        };

        const color = rarityColors[character.rarity];

        image.style.border = "3px solid " + color;
        image.style.boxShadow = "0 0 20px " + color + ", 0 0 40px " + color;

        result.style.color = color;
        result.style.textShadow = "0 0 10px " + color;

        if (character.rarity === 6) {
            image.style.boxShadow =
                "0 0 20px red, 0 0 40px gold, 0 0 60px cyan, 0 0 80px violet";
        }

        if (character.rarity === 7) {
            image.style.boxShadow =
                "0 0 30px white, 0 0 50px gold, 0 0 70px cyan, 0 0 90px violet, 0 0 120px magenta";

            result.style.textShadow =
                "0 0 10px white, 0 0 20px gold, 0 0 30px violet";
        }

        image.animate(
            [
                { opacity: 0, transform: "scale(0.85)" },
                { opacity: 1, transform: "scale(1)" }
            ],
            {
                duration: 1000,
                easing: "ease-out"
            }
        );
        const collection = JSON.parse(localStorage.getItem("collection") || "{}");
if (!collection[character.name]) {
    const newLabel = document.createElement("span");
    newLabel.textContent = " ✦ NEW！";
    newLabel.style.color = "gold";
    newLabel.style.textShadow = "0 0 10px gold";
    result.appendChild(newLabel);
} else {
    result.textContent = "累計獲得数：" + (collection[character.name] + 1) + "体";
}
        collection[character.name] = (collection[character.name] || 0) + 1;

  localStorage.setItem("collection", JSON.stringify(collection));
updateSummonProgress();
const sameRarity = characters.filter(
    c => c.rarity === character.rarity
);

if (
    character.rarity !== 7 &&
    collection[character.name] === 1 &&
    sameRarity.every(c => collection[c.name] > 0)
) {
    result.textContent =
        "★" + character.rarity + " コンプリート！";

    result.style.color = "gold";
    result.style.textShadow = "0 0 15px gold";

    result.animate(
        [
            { transform: "scale(0.8)", opacity: 0 },
            { transform: "scale(1.15)", opacity: 1 },
            { transform: "scale(1)", opacity: 1 }
        ],
        { duration: 1000, easing: "ease-out" }
    );
}
button.disabled = false;
    }, (Math.max(3, tarot.length) + 1) * 1000);
}
function openBook() {
    const collection = JSON.parse(
        localStorage.getItem("collection") || "{}"
    );

    let message = "【魔導書】\n\n";

    for (const name in collection) {
        message += name + " × " + collection[name] + "\n";
    }

    if (Object.keys(collection).length === 0) {
        message += "まだ召喚されたキャラクターはいません";
    }

    alert(message);
}
async function playGrimoire(rarity) {
    async function showMagicCircles(rarity) {
    const cards = document.getElementById("cards");

    const colors = [
        "#c0c0c0",
        "#55dd77",
        "#4488ff",
        "#bb66ff",
        "#ffcc33",
        "#ff7799",
        "#ffffff"
    ];

    const height = cards.getBoundingClientRect().height;
    cards.style.minHeight = height + "px";
    cards.innerHTML = "";

    const area = document.createElement("div");
    area.className = "magic-circle-area";

    if (rarity === 7) {
        area.classList.add("secret");
    }

    cards.appendChild(area);

    for (let i = 0; i < rarity; i++) {
        const layer = document.createElement("div");
        layer.className = "magic-circle-layer";

        layer.style.setProperty("--magic-color", colors[i]);
        layer.style.setProperty(
            "--layer-offset",
            ((rarity - 1) * 10 - i * 20) + "px"
        );

        layer.innerHTML = `
            <svg viewBox="0 0 300 300"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.5">

                <circle cx="150" cy="150" r="140"/>
                <circle cx="150" cy="150" r="132"/>
                <circle cx="150" cy="150" r="110"/>
                <circle cx="150" cy="150" r="55"/>

                <polygon points="150,40 245,205 55,205"/>
                <polygon points="150,260 245,95 55,95"/>

                <rect x="72" y="72"
                      width="156" height="156"/>

                <rect x="72" y="72"
                      width="156" height="156"
                      transform="rotate(45 150 150)"/>

                ${Array.from({ length: 12 }, (_, n) => `
                    <g transform="rotate(${n * 30} 150 150)">
                        <path d="M150 20 L155 27 L150 34 L145 27 Z"/>
                        <path d="M144 40 L156 40"/>
                    </g>
                `).join("")}

                <circle cx="150" cy="150" r="15"/>
                <path d="M150 125 V175 M125 150 H175"/>

            </svg>
        `;

        area.appendChild(layer);

        await new Promise(resolve =>
            setTimeout(resolve, 400)
        );
    }
}

    async function absorbTarotCards() {

    const cards = document.getElementById("cards");
    const book = document.getElementById("grimoireImage");
    const wrappers = Array.from(cards.children);

    try {
        for (const wrapper of wrappers) {
            const card = wrapper.querySelector("img");
            const cardRect = card.getBoundingClientRect();
            const bookRect = book.getBoundingClientRect();

            const x = bookRect.left + bookRect.width / 2
                - cardRect.left - cardRect.width / 2;

            const y = bookRect.top + bookRect.height / 2
                - cardRect.top - cardRect.height / 2;

            await wrapper.animate(
                [
                    {
                        transform: "translate(0, 0) scale(1)",
                        filter: "brightness(1)",
                        opacity: 1
                    },
                    {
                        transform: "translate(0, 0) scale(1.08)",
                        filter: "brightness(2) drop-shadow(0 0 15px gold)",
                        opacity: 1,
                        offset: 0.25
                    },
                    {
                        transform: `translate(${x}px, ${y}px) scale(0.08)`,
                        filter: "brightness(3)",
                        opacity: 0
                    }
                ],
                {
                    duration: 500,
                    easing: "ease-in",
                    fill: "forwards"
                }
            ).finished;

            wrapper.style.visibility = "hidden";
            wrapper.getAnimations().forEach(a => a.cancel());
        }
    } finally {
        wrappers.forEach(wrapper => {
            wrapper.getAnimations().forEach(a => a.cancel());
        });
    }
}


    const grimoire = document.getElementById("grimoire");
    const book = document.getElementById("grimoireImage");
    const result = document.getElementById("result");
      const rarityColors = {
        1: "#c0c0c0",
        2: "#55dd77",
        3: "#4488ff",
        4: "#bb66ff",
        5: "#ffcc33",
        6: "#ff7799",
        7: "#ffffff"
    };

    const color = rarityColors[rarity] || "#c0c0c0";
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

    const frames = [
        "images/魔導書.png",
        "images/魔導書開きかけ.png",
        "images/開いた魔導書.png",
        "images/魔導書のページめくり.png",
        "images/魔導書発光.png"
    ];

    let pageSound;
    try {
        await Promise.all(frames.map(src => {
            const img = new Image();
            img.src = src;
            return img.decode();
        }));

        book.src = frames[0];
        grimoire.hidden = false;

        result.textContent = "魔導書を解放中...";
        result.style.color = "#e5c47e";
        result.style.textShadow = "0 0 15px gold";

        await book.animate(
            [
                { opacity: 0, transform: "scale(0.8)" },
                { opacity: 1, transform: "scale(1)" }
            ],
            { duration: 600, easing: "ease-out" }
        ).finished;

    result.textContent = "タロットの力を吸収中...";

await absorbTarotCards();

result.textContent = "召喚魔法陣を展開中...";

await showMagicCircles(rarity);
await wait(400);

result.textContent = "魔導書を解放中...";

book.src = frames[1];
        await wait(400);

        book.src = frames[2];
        await wait(400);

        result.textContent = "運命のページを探索中...";

        book.src = frames[3];
        pageSound = playSound("page", true);

        await book.animate(
            [
                { transform: "scale(1)" },
                { transform: "scale(1.025)" },
                { transform: "scale(1)" }
            ],
            { duration: 250, iterations: 6 }
        ).finished;
pageSound.stop();
        book.src = frames[2];
        await wait(300);

        result.textContent = "召喚開始...";
        result.style.color = color;
        result.style.textShadow = "0 0 20px " + color;

        book.src = frames[4];
        playSound("summon");

               const glow = rarity === 7
            ? "0 0 40px white, 0 0 70px gold, 0 0 100px cyan, 0 0 130px violet, 0 0 160px magenta"
            : rarity === 6
            ? "0 0 30px red, 0 0 60px gold, 0 0 90px cyan, 0 0 120px violet"
            : "0 0 30px " + color + ", 0 0 80px " + color;

        if (rarity >= 4) {
            await book.animate(
                [
                    { transform: "translateX(0)" },
                    { transform: "translateX(-5px)" },
                    { transform: "translateX(5px)" },
                    { transform: "translateX(0)" }
                ],
                { duration: 250, iterations: 4 }
            ).finished;
        }

        await book.animate(
            [
                {
                    filter: "brightness(1)",
                    transform: "scale(1)",
                    boxShadow: "0 0 10px " + color
                },
                {
                    filter: "brightness(1.6)",
                    transform: "scale(1.03)",
                    boxShadow: glow
                },
                {
                    filter: "brightness(2.5)",
                    transform: "scale(1.06)",
                    boxShadow: glow,
                    opacity: 0
                }
            ],
            {
                               duration: rarity === 7 ? 3000 : rarity >= 5 ? 1800 : 1000,
                easing: "ease-in",
                fill: "forwards"
            }
        ).finished;

        book.getAnimations().forEach(animation => animation.cancel());

    } catch (error) {
        console.error("魔導書演出エラー", error);
    } finally {
        if (pageSound) pageSound.stop();
        grimoire.hidden = true;
    }
}
const characterImage = document.getElementById("characterImage");

characterImage.style.cursor = "pointer";

characterImage.addEventListener("click", () => {
    const overlay = document.createElement("div");

    overlay.style.cssText = `
        position: fixed;
        inset: 0;
        background: #000;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
    `;

    const largeImage = document.createElement("img");

    largeImage.src = characterImage.src;

largeImage.style.cssText = `
    width: 100%;
    height: 100%;
    object-fit: contain;
`;

largeImage.classList.add("fullscreen-character");


    overlay.appendChild(largeImage);
    document.body.appendChild(overlay);

    overlay.onclick = () => overlay.remove();
});

function updateSummonProgress() {
    const saved = JSON.parse(localStorage.getItem("collection") || "{}");

    const total = characters.length;
    const owned = characters.filter(c => saved[c.name] > 0).length;
    const rate = total ? (owned / total * 100).toFixed(1) : "0.0";

    document.getElementById("summonCollectionRate").textContent =
        `収集数：${owned} / ${total}体　収集率：${rate}%`;

    document.getElementById("summonProgressBar").value = Number(rate);
}

updateSummonProgress();
const tutorialOverlay = document.getElementById("tutorialOverlay");
const tutorialClose = document.getElementById("tutorialClose");

if (!localStorage.getItem("tutorialCompleted")) {
    tutorialOverlay.hidden = false;
}

tutorialClose.addEventListener("click", () => {
    localStorage.setItem("tutorialCompleted", "true");
    tutorialOverlay.hidden = true;
});