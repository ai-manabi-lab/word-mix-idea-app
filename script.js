const words = [
  { text: "水族館", icon: "水", hint: "静かな展示室" },
  { text: "ドラゴン", icon: "竜", hint: "大きな羽" },
  { text: "図書館", icon: "本", hint: "知識の棚" },
  { text: "宇宙船", icon: "宙", hint: "遠くへ進む乗り物" },
  { text: "朝ごはん", icon: "朝", hint: "一日の始まり" },
  { text: "ロボット", icon: "機", hint: "作業を手伝う相棒" },
  { text: "森", icon: "森", hint: "深く息をする場所" },
  { text: "時計", icon: "時", hint: "時間を見える形にする道具" },
  { text: "雲", icon: "雲", hint: "形を変えるもの" },
  { text: "ノート", icon: "記", hint: "考えを置いておく場所" },
  { text: "橋", icon: "橋", hint: "離れたものをつなぐもの" },
  { text: "ランプ", icon: "光", hint: "小さく照らす道具" }
];

const ideaTemplates = [
  "{one}の中に、{two}のための小さな部屋がある。",
  "{one}と{two}を組み合わせたら、どんな仕事道具になるだろう。",
  "{one}の仕組みを借りて、{two}をもっと使いやすくする。",
  "{two}が{one}を案内してくれるサービスを考える。",
  "{one}の静けさと{two}の力を合わせた、新しい発想の入口。"
];

const wordOne = document.querySelector("#word-one");
const wordTwo = document.querySelector("#word-two");
const iconOne = document.querySelector("#icon-one");
const iconTwo = document.querySelector("#icon-two");
const ideaLine = document.querySelector("#idea-line");
const mixButton = document.querySelector("#mix-button");
const resetButton = document.querySelector("#reset-button");

function pickRandomWord(exceptIndex = -1) {
  let index = Math.floor(Math.random() * words.length);
  while (index === exceptIndex) {
    index = Math.floor(Math.random() * words.length);
  }
  return { word: words[index], index };
}

function buildIdea(one, two) {
  const template = ideaTemplates[Math.floor(Math.random() * ideaTemplates.length)];
  return template
    .replace("{one}", one.text)
    .replace("{two}", two.text);
}

function renderPair(one, two) {
  wordOne.textContent = one.text;
  wordTwo.textContent = two.text;
  iconOne.textContent = one.icon;
  iconTwo.textContent = two.icon;
  ideaLine.textContent = buildIdea(one, two);
}

function mixWords() {
  const first = pickRandomWord();
  const second = pickRandomWord(first.index);
  renderPair(first.word, second.word);
}

function resetDragonAquarium() {
  renderPair(words[0], words[1]);
}

mixButton.addEventListener("click", mixWords);
resetButton.addEventListener("click", resetDragonAquarium);
