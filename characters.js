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
    },
{
    name: "マルタ・グレン",
    rarity: 2,
    job: "熟成錬金師",
    image: "マルタグレン.webp",
    tarot: [
        { image: "Cups04.webp", reversed: false },
        { image: "Pentacles13.webp", reversed: false },
        { image: "14-Temperance.webp", reversed: true },
        { image: "Wands08.webp", reversed: false }
    ]
},
{
    name: "ヴァルディス・レガート",
    rarity: 2,
    job: "政略参謀",
    image: "ヴァルゼス.webp",
    tarot: [
        { image: "Swords01.webp", reversed: true },
        { image: "Swords07.webp", reversed: false },
        { image: "13-Death.webp", reversed: false },
        { image: "Swords14.webp", reversed: true }
    ]
},
{
    name: "パメラ・コルネット",
    rarity: 2,
    job: "旅芸人",
    image: "パメラ.webp",
    tarot: [
        { image: "19-TheSun.webp", reversed: false },
        { image: "Cups03.webp", reversed: false },
        { image: "Swords11.webp", reversed: true },
        { image: "Wands04.webp", reversed: true }
    ]
},
{
    name: "フィノ・ラッセル",
    rarity: 1,
    job: "魔導盗賊",
    image: "フィノラッセル.webp",
    tarot: [
        { image: "Wands11.webp", reversed: false },
        { image: "Cups09.webp", reversed: true },
        { image: "Cups02.webp", reversed: true }
    ]
},
{
    name: "ミュゼ・ファルネ",
    rarity: 1,
    job: "幻術師",
    image: "ミュゼファルネ.webp",
    tarot: [
        { image: "Cups13.webp", reversed: false },
        { image: "Cups07.webp", reversed: false },
        { image: "Cups02.webp", reversed: true }
    ]
},
{
    name: "ジル・パレット",
    rarity: 1,
    job: "戦場調停士",
    image: "ジルパレット.webp",
    tarot: [
        { image: "Wands12.webp", reversed: true },
        { image: "Wands05.webp", reversed: true },
        { image: "Cups11.webp", reversed: false }
    ]
},
{
    name: "バルド・グランツ",
    rarity: 1,
    job: "財宝守護士",
    image: "バルドグランツ.webp",
    tarot: [
        { image: "Cups05.webp", reversed: false },
        { image: "Wands09.webp", reversed: false },
        { image: "Pentacles14.webp", reversed: false }
    ]
},
{
    name: "ルルカ・メルゼ",
    rarity: 3,
    job: "魔獣育成師",
    image: "ルルカメルゼ.webp",
    tarot: [
        { image: "Cups12.webp", reversed: true },
        { image: "03-TheEmpress.webp", reversed: false },
        { image: "08-Strength.webp", reversed: false },
        { image: "Pentacles07.webp", reversed: false },
        { image: "Wands02.webp", reversed: false }
    ]
},
{
    name: "レイガ・ヴァルツ",
    rarity: 1,
    job: "拘束槍士",
    image: "レイガ.webp",
    tarot: [
        { image: "Cups03.webp", reversed: true },
        { image: "Swords08.webp", reversed: false },
        { image: "Wands07.webp", reversed: false }
    ]
},
{
    name: "バルド・クロイツ",
    rarity: 3,
    job: "司法執行官",
    image: "バルドクロイツ.webp",
    tarot: [
        { image: "Wands03.webp", reversed: true },
        { image: "18-TheMoon.webp", reversed: true },
        { image: "11-Justice.webp", reversed: false },
        { image: "Swords06.webp", reversed: true },
        { image: "Cups10.webp", reversed: false }
    ]
},
{
    name: "グリム・ポルド",
    rarity: 1,
    job: "魔力貯蔵技師",
    image: "グリムポルド.webp",
    tarot: [
        { image: "Cups08.webp", reversed: true },
        { image: "Pentacles09.webp", reversed: true },
        { image: "Cups01.webp", reversed: true }
    ]
},
{
    name: "ザフィラ・ヴォルク",
    rarity: 3,
    job: "魔導拳士",
    image: "ザフィラボルグ.webp",
    tarot: [
        { image: "07-TheChariot.webp", reversed: false },
        { image: "21-TheWorld.webp", reversed: false },
        { image: "Cups01.webp", reversed: true },
        { image: "Cups13.webp", reversed: false },
        { image: "Cups10.webp", reversed: true }
    ]
},
{
    name: "セレスティア・レーヴェ",
    rarity: 4,
    job: "戦陣指揮官",
    image: "セレスティア.webp",
    tarot: [
        { image: "02-TheHighPriestess.webp", reversed: false },
        { image: "Wands05.webp", reversed: false },
        { image: "06-TheLovers.webp", reversed: false },
        { image: "05-TheHierophant.webp", reversed: false },
        { image: "Wands06.webp", reversed: false }
    ]
},
{
    name: "オルフェ・リュミエール",
    rarity: 2,
    job: "蘇生術師",
    image: "オルフェ.webp",
    tarot: [
        { image: "Wands03.webp", reversed: true },
        { image: "Cups13.webp", reversed: false },
        { image: "20-Judgement.webp", reversed: false },
        { image: "Pentacles14.webp", reversed: true }
    ]
},
{
    name: "マルタ・グランベル",
    rarity: 3,
    job: "解放術師",
    image: "マルタグランベル.webp",
    tarot: [
        { image: "19-TheSun.webp", reversed: true },
        { image: "Wands03.webp", reversed: true },
        { image: "Cups02.webp", reversed: true },
        { image: "04-TheEmperor.webp", reversed: true },
        { image: "Cups10.webp", reversed: false }
    ]
}
,
{
    name: "ブルノ・ハーヴェル",
    rarity: 2,
    job: "負荷代行士",
    image: "ブルノ.webp",
    tarot: [
        { image: "Cups10.webp", reversed: false },
        { image: "01-TheMagician.webp", reversed: true },
        { image: "Pentacles09.webp", reversed: true },
        { image: "Wands10.webp", reversed: false }
    ]
},
{
    name: "バスティアン・モロー",
    rarity: 2,
    job: "葬送術師",
    image: "バスティアン.webp",
    tarot: [
        { image: "05-TheHierophant.webp", reversed: false },
        { image: "Swords10.webp", reversed: false },
        { image: "Swords02.webp", reversed: true },
        { image: "Pentacles01.webp", reversed: true }
    ]
},
{
    name: "イザドラ・ベル",
    rarity: 2,
    job: "契約審問官",
    image: "イザドラ.webp",
    tarot: [
        { image: "Pentacles11.webp", reversed: false },
        { image: "11-Justice.webp", reversed: false },
        { image: "Wands04.webp", reversed: true },
        { image: "Swords08.webp", reversed: true }
    ]
},
{
    name: "ハクレン",
    rarity: 2,
    job: "遺品保管師",
    image: "ハクレン.webp",
    tarot: [
        { image: "Pentacles06.webp", reversed: false },
        { image: "Cups05.webp", reversed: false },
        { image: "02-TheHighPriestess.webp", reversed: true },
        { image: "Pentacles04.webp", reversed: false }
    ]
},
{
    name: "ジャハーン・バスラ",
    rarity: 3,
    job: "魔導建築監督",
    image: "ジャハーン.webp",
    tarot: [
        { image: "21-TheWorld.webp", reversed: false },
        { image: "Wands01.webp", reversed: true },
        { image: "18-TheMoon.webp", reversed: true },
        { image: "Pentacles07.webp", reversed: true },
        { image: "Wands14.webp", reversed: false }
    ]
},
{
    name: "フェリクス・ロアン",
    rarity: 2,
    job: "救難案内人",
    image: "フェリクス.webp",
    tarot: [
        { image: "10-WheelOfFortune.webp", reversed: true },
        { image: "Wands10.webp", reversed: true },
        { image: "Swords02.webp", reversed: true },
        { image: "Cups12.webp", reversed: false }
    ]
},
{
    name: "パメラ・シュガー",
    rarity: 3,
    job: "娯楽興行師",
    image: "パメラシュガー.webp",
    tarot: [
        { image: "00-TheFool.webp", reversed: false },
        { image: "Wands13.webp", reversed: false },
        { image: "Cups09.webp", reversed: false },
        { image: "15-TheDevil.webp", reversed: false },
        { image: "Cups01.webp", reversed: false }
    ]
},
{
    name: "グリゼルダ・モーン",
    rarity: 3,
    job: "領域魔術師",
    image: "グリゼルダ.webp",
    tarot: [
        { image: "Wands08.webp", reversed: true },
        { image: "Pentacles13.webp", reversed: true },
        { image: "07-TheChariot.webp", reversed: true },
        { image: "09-TheHermit.webp", reversed: true },
        { image: "Wands03.webp", reversed: true }
    ]
},
{
    name: "ブリジット・ベル",
    rarity: 1,
    job: "護衛騎士",
    image: "ブリジット.webp",
    tarot: [
        { image: "Cups02.webp", reversed: false },
        { image: "Pentacles12.webp", reversed: false },
        { image: "Swords12.webp", reversed: false }
    ]
},
{
    name: "ヨミ",
    rarity: 5,
    job: "死霊術師",
    image: "ヨミ.webp",
    tarot: [
        { image: "19-TheSun.webp", reversed: true },
        { image: "13-Death.webp", reversed: false },
        { image: "20-Judgement.webp", reversed: false },
        { image: "12-TheHangedMan.webp", reversed: false },
        { image: "Swords01.webp", reversed: true }
    ]
},
{
    name: "バルナバ・ロッシ",
    rarity: 1,
    job: "夢療術師",
    image: "バルナバ.webp",
    tarot: [
        { image: "Wands06.webp", reversed: false },
        { image: "Swords09.webp", reversed: true },
        { image: "Swords04.webp", reversed: false }
    ]
},
{
    name: "朔（さく）",
    rarity: 1,
    job: "遺跡踏破士",
    image: "サク.webp",
    tarot: [
        { image: "Cups08.webp", reversed: false },
        { image: "Wands12.webp", reversed: false },
        { image: "Cups06.webp", reversed: true }
    ]
},
{
    name: "ニム・ポポ",
    rarity: 1,
    job: "鎮痛術師",
    image: "ニム.webp",
    tarot: [
        { image: "Pentacles05.webp", reversed: false },
        { image: "Cups11.webp", reversed: false },
        { image: "Swords03.webp", reversed: false }
    ]
},
{
    name: "ドッカ",
    rarity: 3,
    job: "豪拳闘士",
    image: "ドッカ.webp",
    tarot: [
        { image: "Pentacles03.webp", reversed: true },
        { image: "08-Strength.webp", reversed: false },
        { image: "Cups03.webp", reversed: false },
        { image: "16-TheTower.webp", reversed: false },
        { image: "Wands11.webp", reversed: true }
    ]
},
{
    name: "アシャ・イルミナ",
    rarity: 4,
    job: "解放導師",
    image: "アシャ.webp",
    tarot: [
        { image: "Swords06.webp", reversed: false },
        { image: "17-TheStar.webp", reversed: false },
        { image: "04-TheEmperor.webp", reversed: true },
        { image: "Wands05.webp", reversed: true },
        { image: "06-TheLovers.webp", reversed: true }
    ]
},
{
    name: "ミゼリカ",
    rarity: 1,
    job: "精神呪術師",
    image: "ミゼリカ.webp",
    tarot: [
        { image: "Cups07.webp", reversed: true },
        { image: "Cups14.webp", reversed: true },
        { image: "Cups13.webp", reversed: true }
    ]
},
{
    name: "ジャバル・ハキム",
    rarity: 1,
    job: "決闘士",
    image: "ジャバル.webp",
    tarot: [
        { image: "Cups04.webp", reversed: false },
        { image: "Swords05.webp", reversed: false },
        { image: "Swords14.webp", reversed: true }
    ]
},
{
    name: "繭葉（まゆは）",
    rarity: 2,
    job: "魔織人形師",
    image: "マユハ.webp",
    tarot: [
        { image: "Pentacles08.webp", reversed: false },
        { image: "03-TheEmpress.webp", reversed: false },
        { image: "Wands02.webp", reversed: true },
        { image: "Wands09.webp", reversed: true }
    ]
},
{
    name: "シュラ・ナーヴィ",
    rarity: 2,
    job: "契約解除師",
    image: "シュラナーヴィ.webp",
    tarot: [
        { image: "05-TheHierophant.webp", reversed: false },
        { image: "Swords07.webp", reversed: true },
        { image: "Cups02.webp", reversed: true },
        { image: "Cups01.webp", reversed: true }
    ]
},
{
    name: "オルソ",
    rarity: 1,
    job: "財産管理人",
    image: "オルソ.webp",
    tarot: [
        { image: "Wands07.webp", reversed: true },
        { image: "Pentacles14.webp", reversed: false },
        { image: "Pentacles10.webp", reversed: false }
    ]
},
{
    name: "イリス・ヴェルナー",
    rarity: 1,
    job: "魔導鑑定師",
    image: "イリスヴェルナー.webp",
    tarot: [
        { image: "Swords13.webp", reversed: true },
        { image: "Pentacles11.webp", reversed: false },
        { image: "Wands01.webp", reversed: true }
    ]
},
{
    name: "ガーネット・ロウ",
    rarity: 1,
    job: "魔導砲士",
    image: "ガーネットロウ.webp",
    tarot: [
        { image: "Wands08.webp", reversed: true },
        { image: "Wands13.webp", reversed: false },
        { image: "Cups06.webp", reversed: false }
    ]
},
{
    name: "オルディス・グランツ",
    rarity: 3,
    job: "魔導資産管理官",
    image: "オルディスグランツ.webp",
    tarot: [
        { image: "05-TheHierophant.webp", reversed: false },
        { image: "18-TheMoon.webp", reversed: false },
        { image: "Pentacles14.webp", reversed: false },
        { image: "Cups02.webp", reversed: true },
        { image: "Pentacles10.webp", reversed: false }
    ]
},
{
    name: "ボルド・ハーヴェン",
    rarity: 1,
    job: "宿屋主人",
    image: "ボルドハーヴェン.webp",
    tarot: [
        { image: "Pentacles06.webp", reversed: true },
        { image: "Swords04.webp", reversed: true },
        { image: "Wands04.webp", reversed: false }
    ]
},
{
    name: "アルシェ・セレスティア",
    rarity: 5,
    job: "禁術執行師",
    image: "アルシェセレスティア.webp",
    tarot: [
        { image: "17-TheStar.webp", reversed: false },
        { image: "02-TheHighPriestess.webp", reversed: false },
        { image: "12-TheHangedMan.webp", reversed: true },
        { image: "06-TheLovers.webp", reversed: true },
        { image: "Swords07.webp", reversed: false }
    ]
},
{
    name: "セルカ・ミラージュ",
    rarity: 2,
    job: "幻影斥候",
    image: "セルカミラージュ.webp",
    tarot: [
        { image: "16-TheTower.webp", reversed: true },
        { image: "Pentacles02.webp", reversed: false },
        { image: "Cups07.webp", reversed: false },
        { image: "Wands02.webp", reversed: true }
    ]
},
{
    name: "ジル・ヴァレット",
    rarity: 2,
    job: "魔導窃盗師",
    image: "ジルヴァレット.webp",
    tarot: [
        { image: "Pentacles07.webp", reversed: true },
        { image: "Swords11.webp", reversed: true },
        { image: "15-TheDevil.webp", reversed: true },
        { image: "Pentacles09.webp", reversed: true }
    ]
},
{
    name: "メイラ・シルケット",
    rarity: 1,
    job: "紛争調停師",
    image: "メイラシルケット.webp",
    tarot: [
        { image: "Wands07.webp", reversed: true },
        { image: "Swords05.webp", reversed: true },
        { image: "Cups01.webp", reversed: true }
    ]
},
{
    name: "グレン・バルフォード",
    rarity: 1,
    job: "建築施工師",
    image: "グレンバルフォード.webp",
    tarot: [
        { image: "Wands09.webp", reversed: false },
        { image: "Wands10.webp", reversed: true },
        { image: "Pentacles03.webp", reversed: false }
    ]
},
{
    name: "ルーク・フェルディ",
    rarity: 1,
    job: "救出専門冒険者",
    image: "ルークフェルディ.webp",
    tarot: [
        { image: "Wands12.webp", reversed: false },
        { image: "Cups12.webp", reversed: true },
        { image: "Pentacles05.webp", reversed: true }
    ]
},
{
    name: "ラグナ・ヴェスト",
    rarity: 2,
    job: "決闘士",
    image: "ラグナヴェスト.webp",
    tarot: [
        { image: "Wands05.webp", reversed: false },
        { image: "20-Judgement.webp", reversed: true },
        { image: "Swords10.webp", reversed: false },
        { image: "Swords01.webp", reversed: false }
    ]
},
{
    name: "ルシエル・ノクス",
    rarity: 4,
    job: "魔導実験士",
    image: "ルシエルノクス.webp",
    tarot: [
        { image: "Cups11.webp", reversed: false },
        { image: "21-TheWorld.webp", reversed: true },
        { image: "14-Temperance.webp", reversed: true },
        { image: "Swords03.webp", reversed: false },
        { image: "08-Strength.webp", reversed: true }
    ]
},
{
    name: "バルゼン・グロウ",
    rarity: 2,
    job: "重装制圧兵",
    image: "バルゼングロウ.webp",
    tarot: [
        { image: "Pentacles12.webp", reversed: true },
        { image: "Swords12.webp", reversed: true },
        { image: "04-TheEmperor.webp", reversed: false },
        { image: "Cups10.webp", reversed: true }
    ]
},
{
    name: "ザフィラ・メルディア",
    rarity: 4,
    job: "魔導育成師",
    image: "ザフィラメルディア.webp",
    tarot: [
        { image: "Cups04.webp", reversed: true },
        { image: "10-WheelOfFortune.webp", reversed: false },
        { image: "Pentacles13.webp", reversed: false },
        { image: "11-Justice.webp", reversed: false },
        { image: "00-TheFool.webp", reversed: true }
    ]
},
{
    name: "ガレス・ドラン",
    rarity: 1,
    job: "魔導牢獄師",
    image: "ガレスドラン.webp",
    tarot: [
        { image: "Wands14.webp", reversed: true },
        { image: "Swords08.webp", reversed: false },
        { image: "Pentacles08.webp", reversed: false }
    ]
},
{
    name: "ゼルヴィア・ノクス",
    rarity: 6,
    job: "魔剣闘士",
    image: "ゼルヴィアノクス.webp",
    tarot: [
        { image: "09-TheHermit.webp", reversed: true },
        { image: "03-TheEmpress.webp", reversed: true },
        { image: "07-TheChariot.webp", reversed: true },
        { image: "19-TheSun.webp", reversed: true },
        { image: "01-TheMagician.webp", reversed: true }
    ]
},
{
    name: "ドロテア・ブラム",
    rarity: 2,
    job: "魔導修復師",
    image: "ドロテアブラム.webp",
    tarot: [
        { image: "01-TheMagician.webp", reversed: false },
        { image: "Pentacles03.webp", reversed: false },
        { image: "Swords10.webp", reversed: true },
        { image: "Pentacles13.webp", reversed: true }
    ]
},
{
    name: "ニーナ・フェルド",
    rarity: 1,
    job: "魔導妨害士",
    image: "ニーナフェルド.webp",
    tarot: [
        { image: "Pentacles01.webp", reversed: true },
        { image: "Cups03.webp", reversed: true },
        { image: "Wands11.webp", reversed: true }
    ]
},
{
    name: "バルク・グラント",
    rarity: 1,
    job: "脱獄請負人",
    image: "バルクグラント.webp",
    tarot: [
        { image: "Pentacles09.webp", reversed: true },
        { image: "Swords08.webp", reversed: false },
        { image: "Swords10.webp", reversed: true }
    ]
},
{
    name: "フィン・ラドウェル",
    rarity: 1,
    job: "戦場旗手",
    image: "フィンラドウェル.webp",
    tarot: [
        { image: "Swords09.webp", reversed: false },
        { image: "Pentacles04.webp", reversed: true },
        { image: "Wands06.webp", reversed: false }
    ]
},
{
    name: "ガイアス・ドレイク",
    rarity: 1,
    job: "戦場の策士",
    image: "ガイアスドレイク.webp",
    tarot: [
        { image: "Swords06.webp", reversed: true },
        { image: "Cups14.webp", reversed: true },
        { image: "Cups05.webp", reversed: true }
    ]
},
{
    name: "エドガー・リント",
    rarity: 1,
    job: "契約解除師",
    image: "エドガーリント.webp",
    tarot: [
        { image: "Swords01.webp", reversed: false },
        { image: "Cups10.webp", reversed: true },
        { image: "Cups02.webp", reversed: true }
    ]
},
{
    name: "メルザ・クレイ",
    rarity: 2,
    job: "遺物回収屋",
    image: "メルザクレイ.webp",
    tarot: [
        { image: "13-Death.webp", reversed: true },
        { image: "Cups09.webp", reversed: true },
        { image: "Cups08.webp", reversed: true },
        { image: "Swords02.webp", reversed: true }
    ]
},
{
    name: "ザハル・ヴェスト",
    rarity: 1,
    job: "尋問官",
    image: "ザハルヴェスト.webp",
    tarot: [
        { image: "Wands03.webp", reversed: true },
        { image: "Swords14.webp", reversed: true },
        { image: "Cups13.webp", reversed: true }
    ]
}
];
