let kitoblar = [
  { id: 1, sarlavha: "JavaScript boshlang'ich", sahifa: 1000, janr: "programming", reyting: 4.5 },
  { id: 2, sarlavha: "Uzuklar hukmdori", sahifa: 1200, janr: "fantasy", reyting: 4.9 },
  { id: 3, sarlavha: "CSS chuqur o'rganish", sahifa: 700, janr: "programming", reyting: 4.3 },
  { id: 4, sarlavha: "Garri Potter", sahifa: 800, janr: "fantasy", reyting: 4.8 },
  { id: 5, sarlavha: "JavaScript algoritmlari", sahifa: 600, janr: "programming", reyting: 4.7 }
];

let natijaKitoblar = kitoblar
  .filter(kitob => kitob.janr === "programming")
  .sort((a, b) => a.sahifa - b.sahifa)
  .map(kitob => {
    return {
      id: `Id - ${kitob.id}`,
      info: `Kitob ${kitob.sarlavha} ${kitob.sahifa} sahifa va reytingi ${kitob.reyting}`
    };
  });

console.log(natijaKitoblar);
  

let kiyimlar = [
  { id: 1, nomi: "Futbolka", narx: 20, olcham: "M", rang: "white" },
  { id: 2, nomi: "Kurtka", narx: 150, olcham: "L", rang: "black" },
  { id: 3, nomi: "Shtanlar", narx: 60, olcham: "S", rang: "gray" },
  { id: 4, nomi: "Krossovka", narx: 120, olcham: "M", rang: "white" },
  { id: 5, nomi: "Shapka", narx: 15, olcham: "S", rang: "black" }
];

let natijaKiyimlar = kiyimlar
  .filter(kiyim => kiyim.rang === "white")
  .sort((a, b) => b.narx - a.narx)
  .map(kiyim => {
    return {
      id: kiyim.id,
      description: `Mahsulot: '${kiyim.nomi}', Narxi: $${kiyim.narx}`,
      short: `${kiyim.rang}-${kiyim.olcham}`
    };
  });

console.log(natijaKiyimlar);


let talabalar = [
  { id: 1, ism: "Ali", guruh: "A", ballar: [80, 75, 90], faol: true },
  { id: 2, ism: "Vali", guruh: "B", ballar: [60, 65, 70], faol: false },
  { id: 3, ism: "Sami", guruh: "A", ballar: [90, 95, 100], faol: true },
  { id: 4, ism: "Lola", guruh: "B", ballar: [85, 80, 75], faol: true },
  { id: 5, ism: "Nodir", guruh: "C", ballar: [40, 55, 60], faol: false }
];

let natijaTalabalar = talabalar.map(talaba => {
  let yigindi = talaba.ballar.reduce((jami, ball) => jami + ball, 0);
  let ortacha = yigindi / talaba.ballar.length;

  return {
    ism: talaba.ism,
    ortacha: Number(ortacha.toFixed(1))
  };
});

console.log(natijaTalabalar);
