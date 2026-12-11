// Быт, обычаи и традиции кыргызов: юрта, гостеприимство, «Манас», кок-бору,
// войлок, ак-калпак, тушоо кесүү, Нооруз. Тот же формат, что у рассказов.

import type { Story } from "./stories";

export const CUSTOMS: Story[] = [
  {
    slug: "boz-uy", kind: "custom", art: "yurt",
    title: { ru: "Боз үй — юрта", en: "Boz üy — the yurt", zh: "博兹于伊——毡房" },
    lead: {
      ru: "Юрта — дом, который семья разбирает и везёт на жайлоо. Её ставят за пару часов, а круг на вершине, тундук, стал символом страны и смотрит с флага Кыргызстана.",
      en: "The yurt is a home a family takes apart and carries up to the summer pasture. It goes up in a couple of hours, and the ring at its top, the tunduk, became the country's symbol and sits on the flag of Kyrgyzstan.",
      zh: "毡房是可以拆开、随家人搬上夏季牧场的家。几个小时就能搭好，顶部的圆环「图恩迪克」成了国家的象征，就在吉尔吉斯斯坦的国旗上。",
    },
    facts: [
      { k: { ru: "Собирают", en: "Put up in", zh: "搭建" }, v: { ru: "1–2 часа", en: "1–2 hours", zh: "1—2 小时" } },
      { k: { ru: "Части", en: "Parts", zh: "构件" }, v: { ru: "Кереге, уук, тундук", en: "Kerege, uuk, tunduk", zh: "格栅墙、撑杆、顶圈" } },
      { k: { ru: "На флаге", en: "On the flag", zh: "国旗上" }, v: { ru: "Тундук в солнце", en: "Tunduk in the sun", zh: "太阳中的顶圈" } },
    ],
    blocks: [
      {
        h: { ru: "Как она устроена", en: "How it is built", zh: "怎么构成" },
        p: {
          ru: "Стены — раздвижные деревянные решётки кереге. От них к тундуку идут изогнутые жерди уук. Сверху каркас укрывают войлоком и обтягивают тесьмой, а вход завешивают тканой дверью. Ни одного гвоздя.",
          en: "The walls are folding wooden lattices called kerege. Curved poles, uuk, run from them up to the tunduk. The frame is covered with felt, bound with woven bands, and the doorway hung with a woven door. Not a single nail.",
          zh: "墙是可伸缩的木格栅「凯列格」，弯曲的撑杆「乌克」从墙上一直连到顶圈。骨架外覆毛毡，用织带捆紧，门口挂上编织的门帘。全程不用一颗钉子。",
        },
      },
      {
        h: { ru: "Где кому сидеть", en: "Who sits where", zh: "座位的讲究" },
        p: {
          ru: "Самое почётное место — тёр, напротив входа. Туда сажают старших и гостей. Справа от входа — женская половина с посудой, слева — мужская с седлами и сбруей. В центре очаг.",
          en: "The place of honour, tör, faces the door: elders and guests sit there. To the right of the entrance is the women's side with the dishes, to the left the men's side with saddles and harness. The hearth is in the centre.",
          zh: "最尊贵的位置「特尔」正对门口，留给长辈和客人。进门右侧是女性一侧，放炊具；左侧是男性一侧，放马鞍马具。中间是火塘。",
        },
      },
      {
        h: { ru: "Тундук передают по наследству", en: "The tunduk is handed down", zh: "顶圈代代相传" },
        p: {
          ru: "Решётки и войлок меняют, а тундук хранят. Его получает младший сын, который остаётся с родителями. Говорят: пока цел тундук — цел и род.",
          en: "Lattices and felt get replaced, but the tunduk is kept. It goes to the youngest son, who stays with the parents. People say that while the tunduk is whole, so is the family line.",
          zh: "格栅和毛毡会更换，顶圈却要保存下来，传给留在父母身边的小儿子。人们说：顶圈在，家族就在。",
        },
      },
    ],
  },
  {
    slug: "konok-dastorkon", kind: "custom", art: "family",
    title: { ru: "Гость и дасторкон", en: "The guest and the dastorkon", zh: "客人与餐布" },
    lead: {
      ru: "«Конок келсе — кут келет»: когда приходит гость, приходит счастье. Гостя не отпустят без чая, а стол, дасторкон, накрывают ещё до того, как он снимет обувь.",
      en: "«Konok kelse — kut kelet»: when a guest comes, happiness comes. No guest leaves without tea, and the dastorkon is laid before they have even taken off their shoes.",
      zh: "「客人到，福气到」。客人不喝茶不会让走，鞋还没脱，餐布「达斯托尔孔」就已经铺好了。",
    },
    facts: [
      { k: { ru: "Первое", en: "First", zh: "首先" }, v: { ru: "Чай и боорсок", en: "Tea and boorsok", zh: "茶和油馃子" } },
      { k: { ru: "Пиала", en: "The bowl", zh: "茶碗" }, v: { ru: "Наливают понемногу", en: "Filled a little at a time", zh: "每次只倒一点" } },
      { k: { ru: "В конце", en: "At the end", zh: "结束时" }, v: { ru: "Бата — благословение", en: "Bata — a blessing", zh: "巴塔祝福" } },
    ],
    blocks: [
      {
        h: { ru: "Почему чай наливают на донышке", en: "Why tea comes in small pours", zh: "为什么茶只倒一点" },
        p: {
          ru: "Хозяйка наливает чай понемногу и подливает снова и снова: так она показывает, что рада гостю и хочет, чтобы он посидел подольше. Полная до краёв пиала считается намёком, что пора уходить.",
          en: "The hostess pours a little and keeps topping up: it shows she is glad you came and wants you to stay. A bowl filled to the brim is read as a hint that it is time to go.",
          zh: "女主人每次只倒一点，一遍遍地添，表示欢迎客人多坐一会儿。倒满一整碗，则被理解为该告辞了。",
        },
      },
      {
        h: { ru: "Что на столе", en: "What is on the table", zh: "桌上有什么" },
        p: {
          ru: "Хлеб, боорсок, сладости, сухофрукты, каймак и варенье ставят сразу. Хлеб не кладут вверх дном и не роняют. Горячее — шорпо, бешбармак или плов — подают позже, после долгого разговора.",
          en: "Bread, boorsok, sweets, dried fruit, kaymak and jam go out at once. Bread is never placed upside down or dropped. The hot course — shorpo, beshbarmak or plov — comes later, after a long talk.",
          zh: "面包、油馃子、糖果、干果、奶皮和果酱会立刻摆上。面包不能倒放，也不能掉在地上。热菜——肉汤、别什巴尔马克或抓饭——要在长谈之后才上。",
        },
      },
      {
        h: { ru: "Бата и «Оомийин»", en: "Bata and «Oomiyin»", zh: "祝福与「阿门」" },
        p: {
          ru: "После еды старший произносит бату — благословение дому и гостям. Все проводят ладонями по лицу и говорят «оомийин». Встать из-за стола до баты невежливо.",
          en: "After the meal an elder says the bata, a blessing for the house and its guests. Everyone passes their palms over their face and says «oomiyin». Leaving the table before the bata is impolite.",
          zh: "饭后由长者念「巴塔」，祝福主人和客人。大家双手抚面，说「阿门」。巴塔之前离席是失礼的。",
        },
      },
    ],
  },
  {
    slug: "manas", kind: "custom", art: "horse",
    title: { ru: "Эпос «Манас»", en: "The Manas epic", zh: "《玛纳斯》史诗" },
    lead: {
      ru: "Один из самых длинных эпосов мира: в записи сказителя Саякбая Каралаева около полумиллиона строк. Его не читают, а исполняют наизусть — это делают манасчы.",
      en: "One of the longest epics in the world: about half a million lines in the version of storyteller Sayakbay Karalaev. It is not read but performed from memory, by the manaschy.",
      zh: "世界上最长的史诗之一：说唱艺人萨雅克拜·卡拉拉耶夫的版本约有五十万行。它不是用来读的，而是由「玛纳斯奇」凭记忆演唱。",
    },
    facts: [
      { k: { ru: "Объём", en: "Length", zh: "篇幅" }, v: { ru: "≈ 500 000 строк", en: "≈ 500,000 lines", zh: "约 50 万行" } },
      { k: { ru: "ЮНЕСКО", en: "UNESCO", zh: "联合国教科文组织" }, v: { ru: "С 2013 года", en: "Since 2013", zh: "2013 年起" } },
      { k: { ru: "Части", en: "Parts", zh: "组成" }, v: { ru: "Манас, Семетей, Сейтек", en: "Manas, Semetey, Seytek", zh: "玛纳斯、赛麦台、赛依台克" } },
    ],
    blocks: [
      {
        h: { ru: "О чём он", en: "What it tells", zh: "讲了什么" },
        p: {
          ru: "Богатырь Манас объединяет сорок разрозненных племён в один народ и защищает его от врагов. Вторая и третья части — о его сыне Семетее и внуке Сейтеке. Сорок племён — отсюда и сорок лучей на флаге.",
          en: "The hero Manas unites forty scattered tribes into one people and defends them. The second and third parts follow his son Semetey and grandson Seytek. The forty tribes are the forty rays on the flag.",
          zh: "英雄玛纳斯把分散的四十个部落团结成一个民族，并保卫它。第二、三部讲他的儿子赛麦台和孙子赛依台克。四十个部落，也就是国旗上的四十道光芒。",
        },
      },
      {
        h: { ru: "Кто такие манасчы", en: "Who the manaschy are", zh: "谁是玛纳斯奇" },
        p: {
          ru: "Манасчы исполняют эпос часами, почти в трансе, меняя голос и ритм. Традиция говорит, что дар приходит во сне. Сегодня их учат и в школах сказителей.",
          en: "A manaschy performs for hours, almost in a trance, changing voice and rhythm. Tradition says the gift arrives in a dream. Today there are also schools for storytellers.",
          zh: "玛纳斯奇一唱就是几个小时，几乎进入出神状态，声调和节奏不断变化。传说这种天赋是在梦中获得的。如今也有专门的说唱学校。",
        },
      },
      {
        h: { ru: "Где услышать", en: "Where to hear it", zh: "在哪里能听到" },
        p: {
          ru: "Исполнение «Манаса» часто бывает на Играх кочевников, праздниках и в этнокомплексах. Попросите хозяев юрты — в сёлах нередко знают, кто из соседей сказитель.",
          en: "Manas is often performed at the World Nomad Games, at festivals and in ethno-parks. Ask your yurt hosts: in villages people often know which neighbour is a storyteller.",
          zh: "世界游牧运动会、节庆和民俗园里常有《玛纳斯》演唱。也可以问问毡房主人——村里常有人知道哪位邻居会说唱。",
        },
      },
    ],
  },
  {
    slug: "kok-boru", kind: "custom", art: "games",
    title: { ru: "Кок-бору", en: "Kok-boru", zh: "叼羊" },
    lead: {
      ru: "Командная игра всадников: две команды борются за тушу козла и забрасывают её в «казан» соперника. Жёстко, быстро и очень по-кыргызски.",
      en: "A team game on horseback: two sides fight over a goat carcass and throw it into the rival's «kazan». Rough, fast and very Kyrgyz.",
      zh: "骑手的团队比赛：两队争夺一只山羊，把它投进对方的「大锅」。激烈、迅速，非常吉尔吉斯。",
    },
    facts: [
      { k: { ru: "Название", en: "Name", zh: "名字" }, v: { ru: "«Серый волк»", en: "«Grey wolf»", zh: "「灰狼」" } },
      { k: { ru: "ЮНЕСКО", en: "UNESCO", zh: "联合国教科文组织" }, v: { ru: "С 2017 года", en: "Since 2017", zh: "2017 年起" } },
      { k: { ru: "Где смотреть", en: "Where to watch", zh: "去哪看" }, v: { ru: "Игры кочевников, праздники", en: "Nomad Games, festivals", zh: "游牧运动会、节庆" } },
    ],
    blocks: [
      {
        h: { ru: "Откуда игра", en: "Where it comes from", zh: "游戏的由来" },
        p: {
          ru: "Говорят, пастухи отбивали у волков утащенных овец, и из погони выросла игра. Отсюда и название: «көк бөрү» — серый волк.",
          en: "The story goes that herders chased wolves to win back stolen sheep, and the chase turned into a game. Hence the name: «kök börü», grey wolf.",
          zh: "传说牧人追赶狼群、夺回被叼走的羊，这样的追逐慢慢变成了游戏。所以叫「灰狼」。",
        },
      },
      {
        h: { ru: "Правила", en: "The rules", zh: "规则" },
        p: {
          ru: "На поле две команды. Тушу весом около 30 килограммов нужно подхватить с земли на скаку и донести до казана — высокого круглого вала. Каждый бросок — очко.",
          en: "Two teams take the field. A carcass of about 30 kilograms must be picked up from the ground at a gallop and carried to the kazan, a tall round mound. Every throw scores a point.",
          zh: "场上两队。骑手要在马背上把约 30 公斤的羊从地上捞起，送到「大锅」——一个高高的圆形土台。投进一次得一分。",
        },
      },
      {
        h: { ru: "Как увидеть", en: "How to see it", zh: "怎么观看" },
        p: {
          ru: "Летом игры проходят на праздниках в сёлах и на ипподромах. Самая большая сцена — Всемирные игры кочевников. Спросите хозяев: на джайлоо иногда играют прямо у юрт.",
          en: "In summer matches are held at village festivals and hippodromes. The biggest stage is the World Nomad Games. Ask your hosts: on the jailoo people sometimes play right by the yurts.",
          zh: "夏天的村庄节庆和赛马场都有比赛，最大的舞台是世界游牧运动会。问问主人——在夏牧场，有时就在毡房旁比赛。",
        },
      },
    ],
  },
  {
    slug: "shyrdak", kind: "custom", art: "felt",
    title: { ru: "Шырдак и ала-кийиз", en: "Shyrdak and ala-kiyiz", zh: "希尔达克与阿拉基伊兹毡毯" },
    lead: {
      ru: "Войлочные ковры, которые делают женщины целым аилом. В шырдаке два цвета вырезают одним узором и сшивают, как мозаику. Каждый орнамент что-то значит.",
      en: "Felt carpets made by women working together as a whole village. In a shyrdak two colours are cut in one pattern and sewn like a mosaic. Every ornament means something.",
      zh: "由全村妇女一起制作的毡毯。做希尔达克时，两种颜色按同一图案剪出，再像镶嵌画一样缝合。每个纹样都有寓意。",
    },
    facts: [
      { k: { ru: "Материал", en: "Material", zh: "材料" }, v: { ru: "Овечья шерсть", en: "Sheep's wool", zh: "羊毛" } },
      { k: { ru: "ЮНЕСКО", en: "UNESCO", zh: "联合国教科文组织" }, v: { ru: "С 2012 года", en: "Since 2012", zh: "2012 年起" } },
      { k: { ru: "Служит", en: "Lasts", zh: "能用" }, v: { ru: "Десятилетия", en: "Decades", zh: "几十年" } },
    ],
    blocks: [
      {
        h: { ru: "Как валяют войлок", en: "How the felt is made", zh: "怎么擀毡" },
        p: {
          ru: "Шерсть раскладывают на циновке из чия, поливают горячей водой, скатывают и долго катают ногами и руками. Для ала-кийиза узор выкладывают цветной шерстью прямо перед валянием.",
          en: "Wool is laid out on a chiy reed mat, soaked with hot water, rolled up and worked for a long time with feet and hands. For ala-kiyiz the pattern is laid out in coloured wool before felting.",
          zh: "把羊毛铺在芨芨草席上，浇上热水卷起来，用脚和手长时间地滚压。做阿拉基伊兹时，要在擀毡前就用彩色羊毛摆出图案。",
        },
      },
      {
        h: { ru: "Что значат узоры", en: "What the patterns mean", zh: "纹样的含义" },
        p: {
          ru: "«Кочкор мүйүз» — рога барана, сила и достаток. «Ит куйрук» — собачий хвост, защита дома. «Тумар» — оберег. Узоры — те же, что на нашем сайте.",
          en: "«Kochkor müyüz», ram's horns, stands for strength and plenty. «It kuyruk», the dog's tail, protects the home. «Tumar» is a talisman. They are the same patterns you see on this site.",
          zh: "「公羊角」象征力量与富足，「狗尾」守护家宅，「图玛尔」是护身符。这些也正是本网站上用的纹样。",
        },
      },
      {
        h: { ru: "Где посмотреть и купить", en: "Where to see and buy", zh: "在哪看、在哪买" },
        p: {
          ru: "В Кочкоре и Нарыне есть мастерские, где можно попробовать валять войлок самому. Настоящий шырдак сшит вручную плотным стежком — машинная строчка выдаёт подделку.",
          en: "Kochkor and Naryn have workshops where you can try felting yourself. A real shyrdak is sewn by hand with tight stitches — machine stitching gives a fake away.",
          zh: "科奇科尔和纳伦有作坊，可以亲手试着擀毡。真正的希尔达克是手工密针缝制的——机器缝线说明是仿品。",
        },
      },
    ],
  },
  {
    slug: "ak-kalpak", kind: "custom", art: "felt",
    title: { ru: "Ак-калпак", en: "The ak-kalpak", zh: "白毡帽" },
    lead: {
      ru: "Белая войлочная шапка с чёрными полями — знак кыргызского мужчины. По её узору когда-то узнавали род и возраст. 5 марта в стране отмечают День ак-калпака.",
      en: "A white felt hat with black brims, the mark of a Kyrgyz man. Its pattern once showed a man's clan and age. On 5 March the country celebrates Ak-kalpak Day.",
      zh: "白色毡帽配黑色帽檐，是吉尔吉斯男子的标志。过去从花纹就能看出部族和年龄。每年 3 月 5 日是白毡帽日。",
    },
    facts: [
      { k: { ru: "Праздник", en: "Holiday", zh: "节日" }, v: { ru: "5 марта", en: "5 March", zh: "3 月 5 日" } },
      { k: { ru: "ЮНЕСКО", en: "UNESCO", zh: "联合国教科文组织" }, v: { ru: "С 2019 года", en: "Since 2019", zh: "2019 年起" } },
      { k: { ru: "Клинья", en: "Panels", zh: "帽片" }, v: { ru: "Четыре", en: "Four", zh: "四片" } },
    ],
    blocks: [
      {
        h: { ru: "Почему белый", en: "Why white", zh: "为什么是白色" },
        p: {
          ru: "Белый цвет — чистота и уважение. Калпак не бросают, не кладут на пол и не надевают на чужую голову в шутку: в нём честь хозяина.",
          en: "White stands for purity and respect. A kalpak is never thrown, put on the floor or set on someone else's head as a joke: it carries its owner's honour.",
          zh: "白色代表纯洁与尊重。毡帽不能扔、不能放在地上，也不能开玩笑戴到别人头上——它承载着主人的尊严。",
        },
      },
      {
        h: { ru: "Как его делают", en: "How it is made", zh: "怎么制作" },
        p: {
          ru: "Калпак валяют из тонкой шерсти ягнят и сшивают из четырёх клиньев. Вышивка на клиньях — родовой узор. Край с прорезью отгибают: от солнца — вниз, от ветра — вверх.",
          en: "The kalpak is felted from fine lamb's wool and sewn from four panels. The embroidery on them is a family pattern. The slit brim folds down against the sun and up against the wind.",
          zh: "毡帽用细软的羔羊毛擀成，由四片缝合，帽片上的刺绣是家族纹样。开口的帽檐可翻下遮阳，翻上挡风。",
        },
      },
      {
        h: { ru: "Подарок гостю", en: "A gift for a guest", zh: "送给客人的礼物" },
        p: {
          ru: "Надеть на гостя калпак — высшая почесть. Хороший калпак ручной работы найдёте у мастеров в сёлах и на рынках Бишкека и Оша.",
          en: "Placing a kalpak on a guest's head is the highest honour. A good handmade one can be found from village craftsmen and in the markets of Bishkek and Osh.",
          zh: "给客人戴上毡帽是最高的礼遇。好的手工毡帽可以在村里的匠人那里，或比什凯克和奥什的市场上买到。",
        },
      },
    ],
  },
  {
    slug: "tushoo-kesuu", kind: "custom", art: "family",
    title: { ru: "Тушоо кесүү — первые шаги", en: "Tushoo kesüü — first steps", zh: "剪绊绳——迈出第一步" },
    lead: {
      ru: "Когда ребёнок начинает ходить, семья зовёт гостей и «разрезает путы»: ножки малыша связывают чёрно-белой верёвкой, а лучший бегун её перерезает.",
      en: "When a child starts to walk, the family invites guests and «cuts the hobble»: the baby's legs are tied with a black-and-white cord, and the fastest runner cuts it.",
      zh: "孩子开始学走路时，家里会请来客人「剪绊绳」：用黑白两色的绳子轻轻系住孩子的双脚，由跑得最快的人把它剪断。",
    },
    facts: [
      { k: { ru: "Когда", en: "When", zh: "时间" }, v: { ru: "Первые шаги, около года", en: "First steps, about a year", zh: "学步时，约一岁" } },
      { k: { ru: "Верёвка", en: "The cord", zh: "绳子" }, v: { ru: "Чёрно-белая", en: "Black and white", zh: "黑白两色" } },
      { k: { ru: "Кто режет", en: "Who cuts", zh: "谁来剪" }, v: { ru: "Победитель забега", en: "The race winner", zh: "赛跑冠军" } },
    ],
    blocks: [
      {
        h: { ru: "Зачем путы", en: "Why the hobble", zh: "为什么要系绳" },
        p: {
          ru: "Чёрный и белый — плохое и хорошее в жизни. Путы снимают, чтобы ребёнок шёл по жизни уверенно и не спотыкался, а дорога его была светлой.",
          en: "Black and white are the bad and the good in life. The hobble is removed so the child walks through life steadily, without stumbling, on a bright road.",
          zh: "黑与白代表人生中的坏与好。剪断绊绳，是愿孩子走路稳当、一生少有坎坷、前路光明。",
        },
      },
      {
        h: { ru: "Забег", en: "The race", zh: "赛跑" },
        p: {
          ru: "Дети и молодёжь бегут наперегонки. Победитель перерезает верёвку и получает подарок. Считается, что ребёнок вырастет таким же быстрым и ловким.",
          en: "Children and young people race. The winner cuts the cord and gets a present. The child, it is believed, will grow up just as quick and nimble.",
          zh: "孩子和年轻人赛跑，冠军剪断绳子并得到礼物。人们相信，孩子长大后也会像他一样敏捷。",
        },
      },
      {
        h: { ru: "Если вас позвали", en: "If you are invited", zh: "如果受到邀请" },
        p: {
          ru: "Для гостя это большая честь. Принесите малышу небольшой подарок или сладости — и будьте готовы, что вас тоже позовут бежать.",
          en: "For a guest this is a real honour. Bring the baby a small present or sweets — and be ready to be asked to run too.",
          zh: "对客人来说这是很大的荣幸。给孩子带件小礼物或糖果吧——也做好被邀请一起赛跑的准备。",
        },
      },
    ],
  },
  {
    slug: "nooruz", kind: "custom", art: "cooking",
    title: { ru: "Нооруз — новый год весной", en: "Nooruz — the spring new year", zh: "诺鲁孜——春天的新年" },
    lead: {
      ru: "21 марта, в день весеннего равноденствия, кыргызы встречают Нооруз. Всю ночь женщины варят сумёлёк из пророщенной пшеницы и загадывают желания.",
      en: "On 21 March, the spring equinox, Kyrgyz people welcome Nooruz. All night women cook sümölök from sprouted wheat and make wishes over it.",
      zh: "3 月 21 日春分，吉尔吉斯人迎来诺鲁孜节。妇女们通宵熬制发芽小麦做的「苏毛勒克」，一边许愿。",
    },
    facts: [
      { k: { ru: "Дата", en: "Date", zh: "日期" }, v: { ru: "21 марта", en: "21 March", zh: "3 月 21 日" } },
      { k: { ru: "Блюдо", en: "Dish", zh: "食物" }, v: { ru: "Сумёлёк", en: "Sümölök", zh: "苏毛勒克" } },
      { k: { ru: "ЮНЕСКО", en: "UNESCO", zh: "联合国教科文组织" }, v: { ru: "С 2009 года", en: "Since 2009", zh: "2009 年起" } },
    ],
    blocks: [
      {
        h: { ru: "Что празднуют", en: "What is celebrated", zh: "庆祝什么" },
        p: {
          ru: "Начало нового года и пробуждение природы. Перед праздником убирают дом, отдают долги и мирятся, чтобы войти в год чистыми.",
          en: "The start of the new year and nature waking up. Before it, homes are cleaned, debts repaid and quarrels settled, to enter the year with a clean slate.",
          zh: "庆祝新年开始、万物复苏。节前要打扫房子、还清欠债、与人和好，干干净净地迈入新的一年。",
        },
      },
      {
        h: { ru: "Как варят сумёлёк", en: "How sümölök is cooked", zh: "怎么熬苏毛勒克" },
        p: {
          ru: "Пшеницу проращивают заранее, перемалывают и варят в большом казане с мукой и маслом 10–12 часов, не переставая мешать. В казан кладут камешки — чтобы не пригорало, и на удачу.",
          en: "Wheat is sprouted in advance, ground and cooked in a big kazan with flour and oil for 10–12 hours, stirred the whole time. Small stones go into the pot — so nothing burns, and for luck.",
          zh: "提前让小麦发芽，磨碎后加面粉和油，在大锅里不停搅拌熬上 10 到 12 个小时。锅里放几颗小石子——防止粘锅，也图个吉利。",
        },
      },
      {
        h: { ru: "Что увидеть", en: "What to see", zh: "看什么" },
        p: {
          ru: "В городах и сёлах ставят юрты, проходят конные игры, концерты и ярмарки. Это лучший день, чтобы попробовать всю кыргызскую кухню сразу.",
          en: "Towns and villages put up yurts and hold horse games, concerts and fairs. It is the best day to taste the whole of Kyrgyz cuisine at once.",
          zh: "城镇和乡村都会搭起毡房，举办马上游戏、音乐会和集市。这是一次尝遍吉尔吉斯美食的最好日子。",
        },
      },
    ],
  },
];
