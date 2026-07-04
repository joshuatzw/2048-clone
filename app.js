// 儿童成语 · Children's Chengyu
// A small collection of classic, kid-friendly Chinese idioms (成语),
// each with pinyin (汉语拼音), meaning, and its origin story (来历).

const CHENGYU = [
  {
    hanzi: "画蛇添足",
    pinyin: "huà shé tiān zú",
    emoji: "🐍",
    literal: "Draw a snake and add feet",
    meaning: "To ruin something by adding what is not needed.",
    meaningZh: "多此一举，反而把事情弄坏。",
    story:
      "很久以前，几个人比赛画蛇，谁画得最快就能喝一壶酒。有一个人很快就画好了。他看别人还没画完，就得意地说：“我还能给蛇添上脚呢！”于是他一边画脚一边等别人。没想到，另一个人这时画好了，一把抢过酒说：“蛇本来没有脚，你画了脚，那就不是蛇了！”结果，第一个人白白丢了那壶酒。",
    storyEn:
      "Long ago, some friends held a contest to see who could draw a snake the fastest — the winner would get a jug of wine. One man finished first. Feeling proud, he decided to add feet to his snake to show off while waiting. But another man finished and snatched the wine, saying, \"A snake has no feet — once you add them, it's no longer a snake!\" And so the show-off lost the wine he had already won.",
  },
  {
    hanzi: "守株待兔",
    pinyin: "shǒu zhū dài tù",
    emoji: "🐰",
    literal: "Guard the tree stump, wait for a rabbit",
    meaning: "To wait foolishly for luck instead of working for it.",
    meaningZh: "不肯努力，只想靠运气得到好处。",
    story:
      "宋国有个农夫，一天在田里干活，忽然看见一只兔子飞快地跑过来，一头撞在树桩上，撞死了。农夫高高兴兴地捡回兔子。从那以后，他再也不种田了，天天守在树桩旁边，等着又有兔子撞上来。可是兔子再也没有来，他的田地也长满了野草。",
    storyEn:
      "A farmer in the state of Song was working in his field when a rabbit dashed by, ran straight into a tree stump, and died. Delighted, the farmer took it home. After that, he stopped farming and sat by the stump every day, waiting for another rabbit to crash into it. But no rabbit ever came, and his field grew wild with weeds.",
  },
  {
    hanzi: "井底之蛙",
    pinyin: "jǐng dǐ zhī wā",
    emoji: "🐸",
    literal: "A frog at the bottom of a well",
    meaning: "Someone with a narrow view who thinks they know everything.",
    meaningZh: "见识短浅，却自以为什么都懂。",
    story:
      "一只青蛙住在浅浅的井里，觉得自己的家最大最好。有一天，一只从大海来的海龟经过。青蛙夸口说：“你看我的井多好呀！”海龟便告诉它大海有多么宽广，深不见底，望不到边。青蛙听了，惊讶得说不出话来——它这才明白，原来世界比自己的小井大得多。",
    storyEn:
      "A frog lived at the bottom of a shallow well and thought his home was the biggest, finest place in the world. One day a sea turtle passed by. The frog bragged, \"Look how wonderful my well is!\" So the turtle described the vast ocean — so wide and so deep you cannot see its edge or its bottom. The frog was speechless, realizing at last that the world was far bigger than his little well.",
  },
  {
    hanzi: "亡羊补牢",
    pinyin: "wáng yáng bǔ láo",
    emoji: "🐑",
    literal: "Mend the pen after a sheep is lost",
    meaning: "It's never too late to fix a mistake and prevent worse.",
    meaningZh: "出了问题及时补救，还不算晚。",
    story:
      "从前有个牧羊人，早上发现羊圈破了个洞，少了一只羊。邻居劝他快把洞补好，他却说：“羊都丢了，补它做什么？”第二天，又少了一只羊。这下他后悔了，赶紧把羊圈修好。从此以后，他的羊再也没有丢过。",
    storyEn:
      "A shepherd once found a hole in his sheep pen one morning, and a sheep was missing. His neighbor urged him to mend the hole, but he shrugged, \"The sheep is already gone — why bother?\" The next day another sheep vanished. Now full of regret, he quickly repaired the pen. From then on, not a single sheep was ever lost again.",
  },
  {
    hanzi: "拔苗助长",
    pinyin: "bá miáo zhù zhǎng",
    emoji: "🌱",
    literal: "Pull up seedlings to help them grow",
    meaning: "Rushing something the wrong way spoils it.",
    meaningZh: "违反规律急于求成，反而把事情弄糟。",
    story:
      "宋国有个农夫，嫌自己田里的禾苗长得太慢。他想了个“好办法”：把每一棵苗都往上拔高一点。忙了一整天，累得腰酸背痛，回家还得意地说：“今天我帮禾苗都长高了！”他的儿子跑到田里一看，禾苗全都枯死了。",
    storyEn:
      "A farmer in the state of Song grew impatient because his rice seedlings were growing too slowly. He thought of a \"clever\" plan: he pulled each little plant up a bit higher. After a whole exhausting day he came home boasting, \"Today I helped every seedling grow taller!\" But when his son ran out to look, every seedling had withered and died.",
  },
  {
    hanzi: "掩耳盗铃",
    pinyin: "yǎn ěr dào líng",
    emoji: "🔔",
    literal: "Cover your ears to steal a bell",
    meaning: "Fooling only yourself by ignoring the obvious.",
    meaningZh: "自己欺骗自己，以为别人也不知道。",
    story:
      "从前有个人想偷别人家门上的一口大铃铛。他知道，手一碰铃铛就会“当当”地响，别人会听见。于是他想出一个“妙计”：把自己的耳朵捂住去偷。他以为自己听不见，别人也一定听不见。结果铃声一响，主人立刻跑出来把他抓住了。",
    storyEn:
      "A man once wanted to steal a big bell hanging on someone's door. He knew that touching it would make it ring \"ding-dong\" and give him away. So he had a \"brilliant\" idea: he covered his own ears before grabbing it. He figured that if he couldn't hear it, no one else could either. But the moment the bell rang, the owner rushed out and caught him.",
  },
  {
    hanzi: "刻舟求剑",
    pinyin: "kè zhōu qiú jiàn",
    emoji: "⚔️",
    literal: "Carve the boat to find the sword",
    meaning: "Sticking to old ways when the situation has changed.",
    meaningZh: "情况变了还死守老办法，办不成事。",
    story:
      "一个楚国人坐船过江，不小心把宝剑掉进了水里。他不慌不忙，在船边上刻了一个记号，说：“我的剑就是从这里掉下去的。”等船靠了岸，他才顺着记号跳下水去找剑。可是船早就走远了，剑还在原来的水底，他怎么找得到呢？",
    storyEn:
      "A man from the state of Chu was crossing a river by boat when his sword slipped into the water. Calmly, he carved a mark on the side of the boat and said, \"This is the spot where my sword fell.\" When the boat reached the shore, he jumped in at the mark to look for it. But the boat had long since moved on, while the sword lay where it had sunk — how could he ever find it?",
  },
  {
    hanzi: "狐假虎威",
    pinyin: "hú jiǎ hǔ wēi",
    emoji: "🦊",
    literal: "The fox borrows the tiger's might",
    meaning: "Using someone powerful to scare or bully others.",
    meaningZh: "借着别人的威势去吓唬人。",
    story:
      "一只老虎抓住了一只狐狸，正想吃掉它。狐狸急中生智，说：“你不敢吃我！天帝派我来管所有的野兽，你吃了我就是违抗天命。不信，你跟在我后面看看！”于是狐狸大摇大摆走在前面，老虎跟在后面。动物们一看老虎来了，都吓得四处逃跑。老虎以为大家真的怕狐狸，却不知道它们怕的是自己。",
    storyEn:
      "A tiger caught a fox and was about to eat it. Thinking fast, the fox said, \"You dare not eat me! The Emperor of Heaven made me ruler of all the beasts. Eat me, and you defy Heaven itself. Don't believe me? Walk behind me and see!\" So the fox strutted ahead with the tiger following close behind. Seeing the tiger coming, all the animals fled in terror. The tiger believed they feared the fox — never realizing it was himself they were running from.",
  },
  {
    hanzi: "对牛弹琴",
    pinyin: "duì niú tán qín",
    emoji: "🐮",
    literal: "Play the lute to a cow",
    meaning: "Speaking to someone who cannot understand you.",
    meaningZh: "对不懂的人讲道理，白费力气。",
    story:
      "从前有位琴师，琴弹得非常好听。有一天他对着一头牛，弹起了美妙的曲子，想让牛也来欣赏。可是牛只顾低着头吃草，一点反应也没有。琴师这才明白：不是曲子不好，而是牛根本听不懂音乐呀。",
    storyEn:
      "Long ago there was a musician who played the lute beautifully. One day he played a lovely tune to a cow, hoping it would enjoy the music too. But the cow just kept its head down, munching grass, without the slightest reaction. Only then did the musician understand — it wasn't that the music was poor; the cow simply couldn't understand music at all.",
  },
  {
    hanzi: "愚公移山",
    pinyin: "yú gōng yí shān",
    emoji: "⛰️",
    literal: "The Foolish Old Man moves the mountains",
    meaning: "With patience and hard work, anything can be done.",
    meaningZh: "只要有毅力，坚持不懈，再难的事也能成功。",
    story:
      "从前，有位九十岁的老人叫愚公，他家门前有两座大山，挡住了出门的路。愚公带着家人，一天天地挖山、搬石头。有人笑他：“你这么老，怎么可能搬走大山？”愚公说：“我死了还有儿子，儿子还有孙子，子子孙孙没有穷尽，可山不会再长高，总有一天会搬完的！”天帝被他的决心感动，派了大力神把两座山搬走了。",
    storyEn:
      "Long ago, a ninety-year-old man named Yugong lived facing two great mountains that blocked the way out of his home. Day after day, he and his family dug at the mountains and carried away the stones. People laughed, \"You're so old — how could you ever move mountains?\" Yugong replied, \"When I die, I'll have sons; my sons will have grandsons, on and on without end. But the mountains cannot grow any taller, so one day they will surely be gone!\" Moved by his determination, the Emperor of Heaven sent mighty spirits to carry the two mountains away.",
  },
];

// Pick the "成语 of the day" — the same one all day, cycling through the list.
function chengyuOfTheDay() {
  const now = new Date();
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dayNumber = Math.floor(startOfDay.getTime() / 86400000);
  return ((dayNumber % CHENGYU.length) + CHENGYU.length) % CHENGYU.length;
}

const todayIndex = chengyuOfTheDay();
let currentIndex = todayIndex;

function todayLabel() {
  const now = new Date();
  const opts = { year: "numeric", month: "long", day: "numeric" };
  return now.toLocaleDateString("en-US", opts);
}

function render() {
  const c = CHENGYU[currentIndex];
  const isToday = currentIndex === todayIndex;

  document.getElementById("date-label").textContent = todayLabel();
  document.getElementById("today-badge").style.display = isToday ? "inline-block" : "none";

  document.getElementById("emoji").textContent = c.emoji;
  document.getElementById("hanzi").textContent = c.hanzi;
  document.getElementById("pinyin").textContent = c.pinyin;
  document.getElementById("literal").textContent = "“" + c.literal + "”";
  document.getElementById("meaning").textContent = c.meaning;
  document.getElementById("meaning-zh").textContent = c.meaningZh;
  document.getElementById("story").textContent = c.story;
  document.getElementById("story-en").textContent = c.storyEn;

  document.getElementById("counter").textContent =
    (currentIndex + 1) + " / " + CHENGYU.length;

  // Rebuild the little dot navigation.
  const dots = document.getElementById("dots");
  dots.innerHTML = "";
  CHENGYU.forEach((item, i) => {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === currentIndex ? " active" : "");
    dot.setAttribute("aria-label", item.hanzi);
    dot.title = item.hanzi;
    dot.addEventListener("click", () => {
      currentIndex = i;
      render();
    });
    dots.appendChild(dot);
  });

  // A gentle pop animation on the card each time it changes.
  const card = document.getElementById("card");
  card.classList.remove("pop");
  void card.offsetWidth; // restart the animation
  card.classList.add("pop");
}

function prev() {
  currentIndex = (currentIndex - 1 + CHENGYU.length) % CHENGYU.length;
  render();
}

function next() {
  currentIndex = (currentIndex + 1) % CHENGYU.length;
  render();
}

function goToday() {
  currentIndex = todayIndex;
  render();
}

function random() {
  let r = currentIndex;
  while (r === currentIndex && CHENGYU.length > 1) {
    r = Math.floor(Math.random() * CHENGYU.length);
  }
  currentIndex = r;
  render();
}

window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("prev-btn").addEventListener("click", prev);
  document.getElementById("next-btn").addEventListener("click", next);
  document.getElementById("today-btn").addEventListener("click", goToday);
  document.getElementById("random-btn").addEventListener("click", random);

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  });

  render();
});
