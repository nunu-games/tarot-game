    const characters = [
        {
            name: "ガルド・ヴェイン",
            rarity: 2,
            job: "解呪剣士",
            image: "ガルド.jpg",
            tarot: [
                { image: "Wands02.webp", reversed: true },
                { image: "Wands05.webp", reversed: true },
                { image: "15-TheDevil.webp", reversed: true },
                { image: "Pentacles05.webp", reversed: false }
            ]
        },
        {
            name: "ラウラ・フェルツ",
            rarity: 1,
            job: "突撃槍士",
            image: "ラウラ.webp",
            tarot: [
                { image: "Cups08.webp", reversed: false },
                { image: "Pentacles02.webp", reversed: true },
                { image: "Wands12.webp", reversed: false }
            ]
        },
        {
            name: "ヴァルガ・ドレイク",
            rarity: 4,
            job: "戦術指揮官",
            image: "ヴァルガ.webp",
            tarot: [
                { image: "14-Temperance.webp", reversed: true },
                { image: "Swords02.webp", reversed: true },
                { image: "19-TheSun.webp", reversed: true },
                { image: "01-TheMagician.webp", reversed: true },
                { image: "Cups03.webp", reversed: false }
            ]
        },
        {
            name: "シエラ・ノルディス",
            rarity: 1,
            job: "遊撃弓士",
            image: "シエラ.webp",
            tarot: [
                { image: "Cups13.webp", reversed: true },
                { image: "Cups08.webp", reversed: false },
                { image: "Wands08.webp", reversed: false }
            ]
        },
        {
            name: "ドルガン・バルク",
            rarity: 3,
            job: "重盾騎士",
            image: "ドルガン.webp",
            tarot: [
                { image: "Wands09.webp", reversed: true },
                { image: "08-Strength.webp", reversed: false },
                { image: "14-Temperance.webp", reversed: false },
                { image: "Swords06.webp", reversed: true },
                { image: "Pentacles11.webp", reversed: true }
            ]
        },
        {
            name: "ミレーナ・ロゼット",
            rarity: 2,
            job: "精神治療師",
            image: "ミレーナ.webp",
            tarot: [
                { image: "06-TheLovers.webp", reversed: false },
                { image: "Cups05.webp", reversed: true },
                { image: "Cups14.webp", reversed: true },
                { image: "Swords04.webp", reversed: true }
            ]
        },
        {
            name: "ネロ・ヴァイス",
            rarity: 2,

            job: "魔道具破戒師",
            image: "ネロ.webp",
            tarot: [
                { image: "Cups01.webp", reversed: true },
                { image: "Pentacles08.webp", reversed: true },
                { image: "04-TheEmperor.webp", reversed: true },
                { image: "Swords08.webp", reversed: true }
            ]
        },
        {
            name: "ソレイユ・ルーチェ",
            rarity: 3,
            job: "開拓騎士",
            image: "ソレイユ.webp",
            tarot: [
                { image: "Cups02.webp", reversed: false },
                { image: "Cups05.webp", reversed: true },
                { image: "19-TheSun.webp", reversed: false },
                { image: "00-TheFool.webp", reversed: false },
                { image: "Wands03.webp", reversed: false }
            ]
        },
        {
            name: "テトラ・ラグーン",
            rarity: 2,
            job: "運び屋",
            image: "テトラ.webp",
            tarot: [
                { image: "10-WheelOfFortune.webp", reversed: true },
                { image: "Swords06.webp", reversed: false },
                { image: "Pentacles09.webp", reversed: true },
                { image: "Pentacles02.webp", reversed: false }
            ]
        },
        {
            name: "バルド・グレイス",
            rarity: 1,
            job: "傭兵",
            image: "バルド.webp",
            tarot: [
                { image: "Pentacles06.webp", reversed: false },
                { image: "Cups03.webp", reversed: true },
                { image: "Wands08.webp", reversed: true }
            ]
        },
        {
            name: "フィオナ・ベルク",
            rarity: 1,
            job: "結界騎士",
            image: "フィオナ.webp",
            tarot: [
                { image: "Wands01.webp", reversed: false },
                { image: "Swords08.webp", reversed: true },
                { image: "Cups10.webp", reversed: false }
            ]
        },
        {
            name: "ポルカ・ミネット",
            rarity: 1,
            job: "魔法人形師",
            image: "ポルカ.webp",
            tarot: [
                { image: "Pentacles13.webp", reversed: false },
                { image: "Cups11.webp", reversed: false },
                { image: "Pentacles08.webp", reversed: false }
            ]
        },
        {
            name: "モルガナ・グリード",
            rarity: 2,
            job: "遺品商",
            image: "モルガナ.webp",
            tarot: [
                { image: "15-TheDevil.webp", reversed: false },
                { image: "Swords06.webp", reversed: true },
                { image: "Pentacles01.webp", reversed: false },
                { image: "Cups05.webp", reversed: false }
            ]
        },
        {
            name: "モルク・ダレット",
            rarity: 1,
            job: "解体屋",
            image: "モルク.webp",
            tarot: [
                { image: "Cups04.webp", reversed: false },
                { image: "Pentacles12.webp", reversed: true },
                { image: "Pentacles04.webp", reversed: true }
            ]
        },
        {
            name: "ラミア・ベルノート",
            rarity: 2,
            job: "魔術封印師",
            image: "ラミア.webp",
            tarot: [
                { image: "Cups01.webp", reversed: false },
                { image: "Pentacles03.webp", reversed: false },
                { image: "17-TheStar.webp", reversed: true },
                { image: "Swords06.webp", reversed: true }
            ]
        },
        {
            name: "イグナス・クロード",
            rarity: 1,
            job: "内政官",
            image: "イグナス.webp",
            tarot: [
                { image: "Swords14.webp", reversed: false },
                { image: "Swords04.webp", reversed: true },
                { image: "Cups09.webp", reversed: false }
            ]
        },
        {
            name: "ヴィオラ・クレメント",
            rarity: 2,
            job: "再生事業家",
            image: "ヴィオラ.webp",
            tarot: [
                { image: "Swords09.webp", reversed: true },
                { image: "10-WheelOfFortune.webp", reversed: true },
                { image: "Pentacles07.webp", reversed: true },
                { image: "Pentacles14.webp", reversed: false }
            ]
        },
        {
            name: "エルネ・メルヴィス",
            rarity: 2,
            job: "結界術師",
            image: "エルネ.webp",
            tarot: [
                { image: "Swords08.webp", reversed: false },
                { image: "17-TheStar.webp", reversed: true },
                { image: "Wands09.webp", reversed: false },
                { image: "Cups06.webp", reversed: false }
            ]
        },
        {
            name: "ザガン・バッシュ",
            rarity: 2,
            job: "闘技士",
            image: "ザガン.webp",
            tarot: [
                { image: "00-TheFool.webp", reversed: true },
                { image: "Wands06.webp", reversed: false },
                { image: "Swords04.webp", reversed: true },
                { image: "Pentacles03.webp", reversed: true }
            ]
    },
   {
    name: "レグナス・アルケイン",
    rarity: 5,
    job: "生命錬金術師",
    image: "レグナス.webp",
    tarot: [
        { image: "01-TheMagician.webp", reversed: true },
        { image: "06-TheLovers.webp", reversed: false },
        { image: "21-TheWorld.webp", reversed: true },
        { image: "13-Death.webp", reversed: false },
        { image: "Wands06.webp", reversed: false }
    ]
},
{
    name: "ヴェルザ・ノクティス",
    rarity: 6,
    job: "終焉術師",
    image: "ヴェルザ.webp",
    tarot: [
        { image: "11-Justice.webp", reversed: true },
        { image: "09-TheHermit.webp", reversed: false },
        { image: "13-Death.webp", reversed: false },
        { image: "03-TheEmpress.webp", reversed: true },
        { image: "00-TheFool.webp", reversed: true }
    ]
}, {
        name: "愚者ぬぬ",
        rarity: 7,
        job: "運命の創造者",
        image: "シークレットぬぬ.webp",
        tarot: [
            { image: "00-TheFool.webp", reversed: false },
            { image: "17-TheStar.webp", reversed: false },
            { image: "21-TheWorld.webp", reversed: false },
            { image: "18-TheMoon.webp", reversed: false },
            { image: "01-TheMagician.webp", reversed: false }
        ]
    }
];