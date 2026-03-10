const STORAGE_KEY = "mandarin-flashcards-v2";

const seedCards = [
  createSeedCard("爱", "ài", "love, to love"),
  createSeedCard("爱人", "ài rén", "spouse"),
  createSeedCard("澳大利亚", "Ào dà lì yà", "Australia"),
  createSeedCard("奥地利", "Ào dì lì", "Austria"),
  createSeedCard("八", "bā", "eight"),
  createSeedCard("爸爸", "bà ba", "dad/father"),
  createSeedCard("巴黎", "Bā lí", "Paris"),
  createSeedCard("半", "bàn", "half"),
  createSeedCard("办公室", "bàn gōng shì", "office"),
  createSeedCard("保险", "bǎo xiǎn", "insurance"),
  createSeedCard("不", "bú", "No / not"),
  createSeedCard("不错", "bú cuò", "not bad / pretty good"),
  createSeedCard("不客气", "bú kè qi", "you are welcome"),
  createSeedCard("餐厅", "cān tīng", "restaurant"),
  createSeedCard("差", "chà", "be short of"),
  createSeedCard("长安街", "cháng'ān dà jiē", "Chang An Avenue (street name)"),
  createSeedCard("吃", "chī", "to eat"),
  createSeedCard("除夕", "chú xī", "Spring Festival's Eve"),
  createSeedCard("春节", "chūn jié", "Spring Festival"),
  createSeedCard("从", "cóng", "from"),
  createSeedCard("从…来", "cóng…lái", "come from..."),
  createSeedCard("大", "dà", "big / large"),
  createSeedCard("大街", "dà jiē", "avenue"),
  createSeedCard("大使馆", "dà shǐ guǎn", "embassy"),
  createSeedCard("大学", "dà xué", "university"),
  createSeedCard("德国", "Dé guó", "Germany"),
  createSeedCard("弟弟", "dì di", "younger brother"),
  createSeedCard("地方", "dì fang", "place"),
  createSeedCard("地址", "dì zhǐ", "address"),
  createSeedCard("点", "diǎn", "o’clock"),
  createSeedCard("电话", "diàn huà", "telephone"),
  createSeedCard("对不起", "duì bu qǐ", "sorry"),
  createSeedCard("多", "duō", "many / much / lots"),
  createSeedCard("多大", "duō dà", "how old (for adults)"),
  createSeedCard("多少", "duō shao", "how many / how much"),
  createSeedCard("二", "èr", "two"),
  createSeedCard("儿子", "ér zi", "son"),
  createSeedCard("法语", "Fǎ yǔ", "French language"),
  createSeedCard("饭", "fàn", "meal"),
  createSeedCard("饭店", "fàn diàn", "hotel"),
  createSeedCard("房间", "fáng jiān", "room"),
  createSeedCard("分", "fēn", "minute"),
  createSeedCard("复活节", "fù huó jié", "Easter"),
  createSeedCard("父亲", "fù qin", "father"),
  createSeedCard("感恩节", "gǎn ēn jié", "Thanksgiving Day"),
  createSeedCard("高兴", "gāo xìng", "happy / glad"),
  createSeedCard("哥哥", "gē ge", "elder brother"),
  createSeedCard("公司", "gōng sī", "company"),
  createSeedCard("工作", "gōng zuò", "work / job"),
  createSeedCard("姑父", "gū fù", "an uncle whose wife is a sister of one's father"),
  createSeedCard("姑姑", "gū gu", "the sister of one's father"),
  createSeedCard("关", "guān", "to close / to turn off"),
  createSeedCard("贵", "guì", "honored / noble / expensive"),
  createSeedCard("国", "guó", "country, state"),
  createSeedCard("孩子", "hái zi", "children"),
  createSeedCard("汉语", "Hàn yǔ", "Mandarin Chinese"),
  createSeedCard("号", "hào", "date / number"),
  createSeedCard("好", "hǎo", "good / well"),
  createSeedCard("和", "hé", "and"),
  createSeedCard("很", "hěn", "very"),
  createSeedCard("后天", "hòu tiān", "the day after tomorrow"),
  createSeedCard("护士", "hù shì", "nurse"),
  createSeedCard("几", "jǐ", "how many / what (date, time)"),
  createSeedCard("家", "jiā", "home / family"),
  createSeedCard("加拿大", "Jiā ná dà", "Canada"),
  createSeedCard("见", "jiàn", "see / meet"),
  createSeedCard("叫", "jiào", "call / be called"),
  createSeedCard("街", "jiē", "street"),
  createSeedCard("姐姐", "jiě jie", "elder sister"),
  createSeedCard("介绍", "jiè shào", "introduce"),
  createSeedCard("今年", "jīn nián", "this year"),
  createSeedCard("今天", "jīn tiān", "today"),
  createSeedCard("经理", "jīng lǐ", "manager"),
  createSeedCard("九", "jiǔ", "nine"),
  createSeedCard("酒吧", "jiǔ bā", "bar"),
  createSeedCard("舅舅", "jiù jiu", "an uncle who is a brother of one's mother"),
  createSeedCard("舅妈", "jiù mā", "an aunt whose husband is a brother of one's mother"),
  createSeedCard("咖啡厅", "kā fēi tīng", "café"),
  createSeedCard("开", "kāi", "to open / to start / to operate"),
  createSeedCard("口", "kǒu", "measure word for family members"),
  createSeedCard("来", "lái", "come"),
  createSeedCard("老师", "lǎo shī", "teacher"),
  createSeedCard("了", "le", "final particle"),
  createSeedCard("李", "Lǐ", "Li (a Chinese surname)"),
  createSeedCard("两", "liǎng", "two"),
  createSeedCard("林", "Lín", "Lin (a Chinese surname)"),
  createSeedCard("林丽", "Lín Lì", "Lin Li (a Chinese name)"),
  createSeedCard("零", "líng", "zero"),
  createSeedCard("六", "liù", "six"),
  createSeedCard("路", "lù", "road"),
  createSeedCard("律师", "lǜ shī", "lawyer"),
  createSeedCard("伦敦", "Lún dūn", "London"),
  createSeedCard("吗", "ma", "(a question particle)"),
  createSeedCard("妈妈", "mā ma", "mum/mother"),
  createSeedCard("马马虎虎", "mǎ mǎ hū hū", "so-so"),
  createSeedCard("忙", "máng", "busy"),
  createSeedCard("没", "méi", "not have / there is not"),
  createSeedCard("没关系", "méi guān xi", "it doesn’t matter"),
  createSeedCard("美国", "Měi guó", "USA"),
  createSeedCard("妹妹", "mèi mei", "younger sister"),
  createSeedCard("每天", "měi tiān", "every day"),
  createSeedCard("门", "mén", "door"),
  createSeedCard("秘书", "mì shū", "secretary"),
  createSeedCard("明年", "míng nián", "next year"),
  createSeedCard("名片", "míng piàn", "business card"),
  createSeedCard("明天", "míng tiān", "tomorrow"),
  createSeedCard("明天见", "míng tiān jiàn", "see you tomorrow"),
  createSeedCard("母亲", "mǔ qin", "mother"),
  createSeedCard("那", "nà / nèi", "that / then / in that case"),
  createSeedCard("哪", "nǎ, něi", "which"),
  createSeedCard("哪儿", "nǎr", "where"),
  createSeedCard("呢", "ne", "(a particle for following up question)"),
  createSeedCard("你", "nǐ", "you"),
  createSeedCard("你好", "nǐ hǎo", "hello"),
  createSeedCard("你们", "nǐ men", "you (plural)"),
  createSeedCard("年", "nián", "year"),
  createSeedCard("年纪", "nián ji", "age"),
  createSeedCard("您", "nín", "you (polite)"),
  createSeedCard("您贵姓", "nín guì xìng", "what’s your surname? (polite)"),
  createSeedCard("纽约", "Niǔ yuē", "New York"),
  createSeedCard("女儿", "nǚ ér", "daughter"),
  createSeedCard("女士", "Nǚ shì", "Ms / lady"),
  createSeedCard("朋友", "péng you", "friend"),
  createSeedCard("平安夜", "píng ān yè", "Christmas Eve"),
  createSeedCard("七", "qī", "seven"),
  createSeedCard("起床", "qǐ chuáng", "to get up"),
  createSeedCard("前天", "qián tiān", "the day before yesterday"),
  createSeedCard("请", "qǐng", "please"),
  createSeedCard("请问", "qǐng wèn", "may I ask / excuse me"),
  createSeedCard("去年", "qù nián", "last year"),
  createSeedCard("人", "rén", "person, people"),
  createSeedCard("认识", "rèn shi", "recognize / know"),
  createSeedCard("日", "rì", "date / day (formal) / sun"),
  createSeedCard("三", "sān", "three"),
  createSeedCard("商人", "shāng rén", "businessman / woman"),
  createSeedCard("上午", "shàng wǔ", "morning"),
  createSeedCard("上星期", "shàng xīng qī", "last week"),
  createSeedCard("少", "shǎo", "few / less"),
  createSeedCard("谁", "shéi / shuí", "Who / whom"),
  createSeedCard("什么", "shén me", "what"),
  createSeedCard("婶婶", "shěn shen", "auntie"),
  createSeedCard("圣诞节", "shèng dàn jié", "Christmas"),
  createSeedCard("生日", "shēng rì", "birthday"),
  createSeedCard("十", "shí", "ten"),
  createSeedCard("是", "shì", "to be"),
  createSeedCard("四季", "sì jì", "Four Season"),
  createSeedCard("手机", "shǒu jī", "mobile phone"),
  createSeedCard("叔叔", "shū shu", "uncle"),
  createSeedCard("睡觉", "shuì jiào", "to sleep"),
  createSeedCard("说", "shuō", "speak, say"),
  createSeedCard("四", "sì", "four"),
  createSeedCard("岁", "suì", "years old (for age)"),
  createSeedCard("他", "tā", "He / him"),
  createSeedCard("她", "tā", "She / her"),
  createSeedCard("他们", "tā men", "They / them"),
  createSeedCard("太太", "tài tai", "Mrs. / wife"),
  createSeedCard("天", "tiān", "day"),
  createSeedCard("婷婷", "Tíng Ting", "(a Chinese name)"),
  createSeedCard("同事", "Tóng shì", "colleague"),
  createSeedCard("同学", "Tóng xué", "classmate"),
  createSeedCard("投资银行", "tóu zī yín háng", "investment bank"),
  createSeedCard("晚安", "wǎn ān", "good night"),
  createSeedCard("晚饭", "wǎn fàn", "dinner"),
  createSeedCard("晚上", "wǎn shang", "evening"),
  createSeedCard("晚上好", "wǎn shang hǎo", "good evening"),
  createSeedCard("王", "Wáng", "Wang (a Chinese surname)"),
  createSeedCard("王平", "Wáng Píng", "Wang Ping (a Chinese name)"),
  createSeedCard("王燕", "Wáng yàn", "(a Chinese name)"),
  createSeedCard("问", "wèn", "ask"),
  createSeedCard("文员", "wén yuán", "clerk"),
  createSeedCard("我", "wǒ", "I / me"),
  createSeedCard("五", "wǔ", "five"),
  createSeedCard("午饭", "wǔ fàn", "lunch"),
  createSeedCard("西班牙", "Xī bān yá", "Spain"),
  createSeedCard("洗手间", "xǐ shǒu jiān", "washroom"),
  createSeedCard("下午", "xià wǔ", "afternoon"),
  createSeedCard("下星期", "xià xīng qī", "next week"),
  createSeedCard("先生", "xiān sheng", "Mr. / Sir / husband"),
  createSeedCard("现在", "xiàn zài", "now / at the moment"),
  createSeedCard("小姐", "xiǎo jie", "Miss / young lady"),
  createSeedCard("小学", "xiǎo xué", "primary school"),
  createSeedCard("谢谢", "xiè xie", "thank you"),
  createSeedCard("姓", "xìng", "surname / be surnamed"),
  createSeedCard("星期", "xīng qī", "week / day of the week"),
  createSeedCard("学", "xué", "to learn, to study"),
  createSeedCard("学生", "xué shēng", "student"),
  createSeedCard("学院路", "xué yuàn lù", "Xue Yuan Street (road name)"),
  createSeedCard("也", "yě", "also / too / either"),
  createSeedCard("一", "yī", "one"),
  createSeedCard("姨父", "yí fù", "an uncle whose wife is the sister of one's mother"),
  createSeedCard("一刻", "yí kè", "a quarter (time)"),
  createSeedCard("姨妈", "yí mā", "an aunt who is the sister of one's mother"),
  createSeedCard("医生", "yī shēng", "doctor"),
  createSeedCard("一下", "yí xià", "a bit / briefly"),
  createSeedCard("医院", "yī yuàn", "hospital"),
  createSeedCard("银行", "yín háng", "bank"),
  createSeedCard("英国", "Yīng guó", "Britain"),
  createSeedCard("英语", "Yīng yǔ", "English language"),
  createSeedCard("永定门", "yǒng dìng mén", "Yong Ding Gate (place name)"),
  createSeedCard("有", "yǒu", "have, there is, there are"),
  createSeedCard("语", "yǔ", "language"),
  createSeedCard("元旦", "yuán dàn", "New Year's Day"),
  createSeedCard("月", "yuè", "month"),
  createSeedCard("在", "zài", "to be at / in / on / to be located"),
  createSeedCard("再见", "zài jiàn", "goodbye"),
  createSeedCard("早饭", "zǎo fàn", "breakfast"),
  createSeedCard("早上", "zǎo shang", "early morning"),
  createSeedCard("早上好", "zǎo shang hǎo", "good morning"),
  createSeedCard("怎么样", "zěn me yàng", "how are things going?"),
  createSeedCard("张", "Zhāng", "Zhang (a Chinese surname)"),
  createSeedCard("张欣", "Zhāng Xīn", "Zhang Xin (a Chinese name)"),
  createSeedCard("这", "zhè / zhèi", "this"),
  createSeedCard("这星期", "zhèi xīng qī", "this week"),
  createSeedCard("知道", "zhī dào", "to know"),
  createSeedCard("中国", "Zhōng guó", "China"),
  createSeedCard("中午", "zhōng wǔ", "noon"),
  createSeedCard("中学", "zhōng xué", "secondary school"),
  createSeedCard("住", "zhù", "to live / stay"),
  createSeedCard("昨天", "zuó tiān", "yesterday"),
  createSeedCard("爱情", "ài qíng", "love (between man & woman)", "Mandarin Beginner 2"),
  createSeedCard("吧", "ba", "particles (suggestion)", "Mandarin Beginner 2"),
  createSeedCard("把", "bǎ", "(grammatical word)", "Mandarin Beginner 2"),
  createSeedCard("白", "bái", "white", "Mandarin Beginner 2"),
  createSeedCard("百", "bǎi", "hundred", "Mandarin Beginner 2"),
  createSeedCard("本", "běn", "(measure word for books)", "Mandarin Beginner 2"),
  createSeedCard("别", "bié", "another", "Mandarin Beginner 2"),
  createSeedCard("别的", "bié de", "other", "Mandarin Beginner 2"),
  createSeedCard("菜", "cài", "food (with country name) / vegetable", "Mandarin Beginner 2"),
  createSeedCard("菜单", "cài dān", "menu", "Mandarin Beginner 2"),
  createSeedCard("茶馆", "chá guǎn", "teahouse", "Mandarin Beginner 2"),
  createSeedCard("长", "cháng", "long", "Mandarin Beginner 2"),
  createSeedCard("常 / 常常", "cháng / cháng cháng", "often", "Mandarin Beginner 2"),
  createSeedCard("炒饭", "chǎo fàn", "fried rice", "Mandarin Beginner 2"),
  createSeedCard("超市", "chāo shì", "supermarket", "Mandarin Beginner 2"),
  createSeedCard("陈", "Chén", "(Chinese surname)", "Mandarin Beginner 2"),
  createSeedCard("衬衫", "chèn shān", "shirt", "Mandarin Beginner 2"),
  createSeedCard("橙", "chéng", "orange (colour)", "Mandarin Beginner 2"),
  createSeedCard("吃", "chī", "to eat", "Mandarin Beginner 2"),
  createSeedCard("穿", "chuān", "to wear", "Mandarin Beginner 2"),
  createSeedCard("词典", "cí diǎn", "dictionary", "Mandarin Beginner 2"),
  createSeedCard("错", "cuò", "be wrong, wrongly", "Mandarin Beginner 2"),
  createSeedCard("打电话", "dǎ diàn huà", "make phone calls", "Mandarin Beginner 2"),
  createSeedCard("打开门", "dǎ kāi mén", "open door", "Mandarin Beginner 2"),
  createSeedCard("打球", "dǎ qiú", "to play balls", "Mandarin Beginner 2"),
  createSeedCard("大文公司", "dà wén gōng shī", "(company name)", "Mandarin Beginner 2"),
  createSeedCard("大衣", "dà yī", "uppercoat", "Mandarin Beginner 2"),
  createSeedCard("当然", "dāng rán", "of course", "Mandarin Beginner 2"),
  createSeedCard("等", "děng", "wait", "Mandarin Beginner 2"),
  createSeedCard("地图", "dì tú", "a map", "Mandarin Beginner 2"),
  createSeedCard("点", "diǎn", "to order (food)", "Mandarin Beginner 2"),
  createSeedCard("点菜", "diǎn cài", "to order food", "Mandarin Beginner 2"),
  createSeedCard("电视", "diàn shì", "television", "Mandarin Beginner 2"),
  createSeedCard("电影", "diàn yǐng", "movie", "Mandarin Beginner 2"),
  createSeedCard("东西", "dōng xi", "thing", "Mandarin Beginner 2"),
  createSeedCard("豆腐", "dòu fu", "bean curd", "Mandarin Beginner 2"),
  createSeedCard("短", "duǎn", "short", "Mandarin Beginner 2"),
  createSeedCard("多少钱", "duō shao qián", "how much (money)?", "Mandarin Beginner 2"),
  createSeedCard("鹅", "é", "goose", "Mandarin Beginner 2"),
  createSeedCard("非常", "fēi cháng", "very / extremely", "Mandarin Beginner 2"),
  createSeedCard("粉", "fěn", "pink", "Mandarin Beginner 2"),
  createSeedCard("服务员", "fú wù yuán", "waiter / waitress", "Mandarin Beginner 2"),
  createSeedCard("告诉", "gào sù", "tell", "Mandarin Beginner 2"),
  createSeedCard("给", "gěi", "give / for", "Mandarin Beginner 2"),
  createSeedCard("功夫", "gōng fu", "kung fu", "Mandarin Beginner 2"),
  createSeedCard("购物中心", "gòu wù zhōng xīn", "shopping centre", "Mandarin Beginner 2"),
  createSeedCard("逛街", "guàng jiē", "go shopping", "Mandarin Beginner 2"),
  createSeedCard("还", "hái", "still", "Mandarin Beginner 2"),
  createSeedCard("还是", "hái shì", "or (only used in questions)", "Mandarin Beginner 2"),
  createSeedCard("海鲜", "hǎi xiān", "seafood", "Mandarin Beginner 2"),
  createSeedCard("号", "hào", "size", "Mandarin Beginner 2"),
  createSeedCard("喝", "hē", "to drink", "Mandarin Beginner 2"),
  createSeedCard("合适", "hé shì", "fit / suitable", "Mandarin Beginner 2"),
  createSeedCard("黑", "hēi", "black", "Mandarin Beginner 2"),
  createSeedCard("红", "hóng", "red", "Mandarin Beginner 2"),
  createSeedCard("换", "huàn", "to change / exchange", "Mandarin Beginner 2"),
  createSeedCard("黄（色）", "huáng (sè)", "yellow (color)", "Mandarin Beginner 2"),
  createSeedCard("回", "huí", "return / go back", "Mandarin Beginner 2"),
  createSeedCard("会", "huì", "can / be able to", "Mandarin Beginner 2"),
  createSeedCard("回电话", "huí diàn huà", "call back", "Mandarin Beginner 2"),
  createSeedCard("汇率", "huì lǜ", "exchange rate", "Mandarin Beginner 2"),
  createSeedCard("或者", "huò zhě", "or (used in statement)", "Mandarin Beginner 2"),
  createSeedCard("鸡", "jī", "chicken", "Mandarin Beginner 2"),
  createSeedCard("鸡肉", "jī ròu", "chicken (meat)", "Mandarin Beginner 2"),
  createSeedCard("家", "jiā", "(measure word for shop / restaurant)", "Mandarin Beginner 2"),
  createSeedCard("件", "jiàn", "(measure word for clothes)", "Mandarin Beginner 2"),
  createSeedCard("接电话", "jiē diàn huà", "answer the phone", "Mandarin Beginner 2"),
  createSeedCard("结账", "jié zhàng", "settle the bill", "Mandarin Beginner 2"),
  createSeedCard("今晚", "jīn wǎn", "tonight", "Mandarin Beginner 2"),
  createSeedCard("经理", "jīng lǐ", "a manager", "Mandarin Beginner 2"),
  createSeedCard("就", "jiù", "just / then", "Mandarin Beginner 2"),
  createSeedCard("酒", "jiǔ", "alcoholic drink", "Mandarin Beginner 2"),
  createSeedCard("看朋友", "kàn péng you", "to visit friends", "Mandarin Beginner 2"),
  createSeedCard("烤鸭", "kǎo yā", "roast duck", "Mandarin Beginner 2"),
  createSeedCard("客人", "kè rén", "guest", "Mandarin Beginner 2"),
  createSeedCard("可以", "kě yǐ", "can / alright / okay", "Mandarin Beginner 2"),
  createSeedCard("空", "kòng", "free time", "Mandarin Beginner 2"),
  createSeedCard("裤子", "kù zi", "trousers", "Mandarin Beginner 2"),
  createSeedCard("块", "kuài", "[unit of Chinese currency (informal)]", "Mandarin Beginner 2"),
  createSeedCard("辣", "là", "spicy / hot", "Mandarin Beginner 2"),
  createSeedCard("蓝", "lán", "blue", "Mandarin Beginner 2"),
  createSeedCard("李", "Lǐ", "(Chinese surname)", "Mandarin Beginner 2"),
  createSeedCard("领带", "lǐng dài", "a tie", "Mandarin Beginner 2"),
  createSeedCard("留言", "liú yán", "to leave message", "Mandarin Beginner 2"),
  createSeedCard("绿", "lǜ", "green", "Mandarin Beginner 2"),
  createSeedCard("马上", "mǎ shàng", "right now / immediately", "Mandarin Beginner 2"),
  createSeedCard("买", "mǎi", "to buy", "Mandarin Beginner 2"),
  createSeedCard("毛衣", "máo yī", "sweater", "Mandarin Beginner 2"),
  createSeedCard("美元", "měi yuán", "US dollar", "Mandarin Beginner 2"),
  createSeedCard("米饭", "mǐ fàn", "plain rice", "Mandarin Beginner 2"),
  createSeedCard("内衣", "nèi yī", "undershirt", "Mandarin Beginner 2"),
  createSeedCard("能", "néng", "may / can / have the permission to", "Mandarin Beginner 2"),
  createSeedCard("牛肉", "niú ròu", "beef", "Mandarin Beginner 2"),
  createSeedCard("欧元", "Ōu yuán", "Euro", "Mandarin Beginner 2"),
  createSeedCard("爬山", "pá shān", "climping", "Mandarin Beginner 2"),
  createSeedCard("盘", "pán", "a tray / a plate", "Mandarin Beginner 2"),
  createSeedCard("跑步", "pǎo bù", "running", "Mandarin Beginner 2"),
  createSeedCard("便宜", "pián yi", "cheap", "Mandarin Beginner 2"),
  createSeedCard("漂亮", "piào liang", "beautiful / pretty", "Mandarin Beginner 2"),
  createSeedCard("钱", "qián", "money", "Mandarin Beginner 2"),
  createSeedCard("青菜", "qīng cài", "green vegetables", "Mandarin Beginner 2"),
  createSeedCard("请客", "qǐng kè", "invite guest, offer to pay", "Mandarin Beginner 2"),
  createSeedCard("裙子", "qún zi", "skirt / dress", "Mandarin Beginner 2"),
  createSeedCard("让", "ràng", "let, allow", "Mandarin Beginner 2"),
  createSeedCard("人民币", "Rén mín bì", "Chinese currency (RMB)", "Mandarin Beginner 2"),
  createSeedCard("日元", "Rì yuán", "Japanese yen", "Mandarin Beginner 2"),
  createSeedCard("肉", "ròu", "meat", "Mandarin Beginner 2"),
  createSeedCard("瑞士法郎", "Ruì shì fǎ láng", "Swiss Franc", "Mandarin Beginner 2"),
  createSeedCard("商店", "shāng diàn", "shop", "Mandarin Beginner 2"),
  createSeedCard("上网", "shàng wǎng", "web browsing", "Mandarin Beginner 2"),
  createSeedCard("上衣", "shàng yī", "top (clothes)", "Mandarin Beginner 2"),
  createSeedCard("什么时候？", "shén me shí hou?", "When?", "Mandarin Beginner 2"),
  createSeedCard("什么时间？", "shén me shí jiān?", "What time?", "Mandarin Beginner 2"),
  createSeedCard("事", "shì", "things / matter / business", "Mandarin Beginner 2"),
  createSeedCard("试", "shì", "to try", "Mandarin Beginner 2"),
  createSeedCard("时间", "shí jiān", "time", "Mandarin Beginner 2"),
  createSeedCard("收", "shōu", "accept / receive", "Mandarin Beginner 2"),
  createSeedCard("书", "shū", "book", "Mandarin Beginner 2"),
  createSeedCard("书店", "shū diàn", "bookshop", "Mandarin Beginner 2"),
  createSeedCard("涮羊肉", "shuàn yáng ròu", "lamb hotpot (a famous Beijing dish)", "Mandarin Beginner 2"),
  createSeedCard("双", "shuāng", "(measure word for shoes, socks)", "Mandarin Beginner 2"),
  createSeedCard("素菜", "sù cài", "vegetable dish", "Mandarin Beginner 2"),
  createSeedCard("素食者", "sù shí zhě", "vegetarian", "Mandarin Beginner 2"),
  createSeedCard("酸", "suān", "sour", "Mandarin Beginner 2"),
  createSeedCard("太", "tài", "too / very / extremely", "Mandarin Beginner 2"),
  createSeedCard("太…了", "tài…le", "extremely.... / too...", "Mandarin Beginner 2"),
  createSeedCard("汤", "tāng", "soup", "Mandarin Beginner 2"),
  createSeedCard("特大号", "tè dà hào", "extra large", "Mandarin Beginner 2"),
  createSeedCard("甜", "tián", "sweet", "Mandarin Beginner 2"),
  createSeedCard("条", "tiáo", "(measure word) for long, slender & soft things", "Mandarin Beginner 2"),
  createSeedCard("外套", "wài tào", "jacket", "Mandarin Beginner 2"),
  createSeedCard("晚饭", "wǎn fàn", "dinner", "Mandarin Beginner 2"),
  createSeedCard("位", "wèi", "[measure word for person (polite)]", "Mandarin Beginner 2"),
  createSeedCard("喂", "wéi", "hello, hey", "Mandarin Beginner 2"),
  createSeedCard("我们", "wǒ men", "we / us", "Mandarin Beginner 2"),
  createSeedCard("午饭", "wǔ fàn", "lunch", "Mandarin Beginner 2"),
  createSeedCard("西服", "xī fú", "suit", "Mandarin Beginner 2"),
  createSeedCard("喜欢", "xǐ huan", "to like, enjoy", "Mandarin Beginner 2"),
  createSeedCard("虾", "xiā", "prawns / shrimps", "Mandarin Beginner 2"),
  createSeedCard("咸", "xián", "salty", "Mandarin Beginner 2"),
  createSeedCard("现金", "xiàn jīn", "cash", "Mandarin Beginner 2"),
  createSeedCard("小", "xiǎo", "small / little", "Mandarin Beginner 2"),
  createSeedCard("鞋", "xié", "shoes", "Mandarin Beginner 2"),
  createSeedCard("蟹", "xiè", "crab", "Mandarin Beginner 2"),
  createSeedCard("新台币", "Xīn tái bì", "New Taiwan Dollar", "Mandarin Beginner 2"),
  createSeedCard("信用卡", "xìn yòng kǎ", "credit card", "Mandarin Beginner 2"),
  createSeedCard("行", "xíng", "all right / okay", "Mandarin Beginner 2"),
  createSeedCard("姓名", "xìng míng", "full name", "Mandarin Beginner 2"),
  createSeedCard("鸭", "yā", "duck", "Mandarin Beginner 2"),
  createSeedCard("颜色", "yán sè", "colour", "Mandarin Beginner 2"),
  createSeedCard("羊肉", "yáng ròu", "lamb", "Mandarin Beginner 2"),
  createSeedCard("样子", "yàng zi", "style", "Mandarin Beginner 2"),
  createSeedCard("要", "yào", "need, will", "Mandarin Beginner 2"),
  createSeedCard("一杯果汁", "yì bēi guǒ zhī", "a glass of fruit juice", "Mandarin Beginner 2"),
  createSeedCard("一点儿", "yì diǎnr", "a little", "Mandarin Beginner 2"),
  createSeedCard("一定", "yí dìng", "definitely / certainly", "Mandarin Beginner 2"),
  createSeedCard("衣服", "yī fú", "clothes", "Mandarin Beginner 2"),
  createSeedCard("一共", "yí gòng", "altogether", "Mandarin Beginner 2"),
  createSeedCard("一起", "yì qǐ", "together", "Mandarin Beginner 2"),
  createSeedCard("英镑", "Yīng bàng", "Pound sterling", "Mandarin Beginner 2"),
  createSeedCard("英汉词典", "Yīng-hàn cí diǎn", "English-Chinese dictionary", "Mandarin Beginner 2"),
  createSeedCard("用", "yòng", "to use", "Mandarin Beginner 2"),
  createSeedCard("鱼", "yú", "fish", "Mandarin Beginner 2"),
  createSeedCard("早饭", "zǎo fàn", "breakfast", "Mandarin Beginner 2"),
  createSeedCard("占线", "zhàn xiàn", "(line) engaged", "Mandarin Beginner 2"),
  createSeedCard("张", "zhāng", "(measure word for flat objects)", "Mandarin Beginner 2"),
  createSeedCard("找", "zhǎo", "look for / find", "Mandarin Beginner 2"),
  createSeedCard("真", "zhēn", "real / true", "Mandarin Beginner 2"),
  createSeedCard("真的", "zhēn de", "really / truly", "Mandarin Beginner 2"),
  createSeedCard("正", "zhèng", "just", "Mandarin Beginner 2"),
  createSeedCard("只", "zhǐ", "only", "Mandarin Beginner 2"),
  createSeedCard("支票", "zhī piào", "cheque", "Mandarin Beginner 2"),
  createSeedCard("种", "zhǒng", "type", "Mandarin Beginner 2"),
  createSeedCard("中", "zhōng", "medium / middle", "Mandarin Beginner 2"),
  createSeedCard("棕（色）", "zōng (sè)", "brown (colour)", "Mandarin Beginner 2"),
  createSeedCard("周末", "zhōu mò", "weekend", "Mandarin Beginner 2"),
  createSeedCard("猪肉", "zhū ròu", "pork", "Mandarin Beginner 2"),
  createSeedCard("转", "zhuàn", "change to (extension) / to pass on", "Mandarin Beginner 2"),
  createSeedCard("转告", "zhuàn gào", "pass on (a message)", "Mandarin Beginner 2"),
  createSeedCard("紫（色）", "zǐ (sè)", "purple (colour)", "Mandarin Beginner 2"),
  createSeedCard("做饭", "zuò fàn", "to cook", "Mandarin Beginner 2"),
  createSeedCard("做完功课", "zuò wán gōng kè", "finish homework", "Mandarin Beginner 2"),
  createSeedCard("北", "běi", "north", "Mandarin Beginner 3"),
  createSeedCard("杯", "bēi", "cup", "Mandarin Beginner 3"),
  createSeedCard("边", "biān", "side", "Mandarin Beginner 3"),
  createSeedCard("病", "bìng", "sick / ill / disease", "Mandarin Beginner 3"),
  createSeedCard("冰", "bīng", "ice", "Mandarin Beginner 3"),
  createSeedCard("冰块", "bīng kuài", "ice cube", "Mandarin Beginner 3"),
  createSeedCard("部", "bù", "a part / the section", "Mandarin Beginner 3"),
  createSeedCard("不用", "bú yòng", "no need", "Mandarin Beginner 3"),
  createSeedCard("长城", "cháng chéng", "Great Wall", "Mandarin Beginner 3"),
  createSeedCard("超市", "chāo shì", "supermarket", "Mandarin Beginner 3"),
  createSeedCard("车", "chē", "vehicle", "Mandarin Beginner 3"),
  createSeedCard("车站", "chē zhàn", "bus stop", "Mandarin Beginner 3"),
  createSeedCard("船", "chuán", "ferry / ship / boat", "Mandarin Beginner 3"),
  createSeedCard("传真", "chuán zhēn", "fax", "Mandarin Beginner 3"),
  createSeedCard("打的", "dǎ dī", "to call a taxi", "Mandarin Beginner 3"),
  createSeedCard("大概", "dà gài", "approximate / about", "Mandarin Beginner 3"),
  createSeedCard("大厦", "dà shà", "building", "Mandarin Beginner 3"),
  createSeedCard("到", "dào", "to reach, arrive", "Mandarin Beginner 3"),
  createSeedCard("低", "dī", "low", "Mandarin Beginner 3"),
  createSeedCard("地铁", "dì tiě", "MTR / subway", "Mandarin Beginner 3"),
  createSeedCard("地铁站", "dì tiě zhàn", "MTR station", "Mandarin Beginner 3"),
  createSeedCard("电脑", "diàn nǎo", "computer", "Mandarin Beginner 3"),
  createSeedCard("电影院", "diàn yǐng yuàn", "cinema", "Mandarin Beginner 3"),
  createSeedCard("电子邮件（电邮）", "diàn zǐ yóu jiàn (diàn yóu)", "email", "Mandarin Beginner 3"),
  createSeedCard("东", "dōng", "east", "Mandarin Beginner 3"),
  createSeedCard("东南", "dōng nán", "southeast", "Mandarin Beginner 3"),
  createSeedCard("度", "dù", "(Celsius) degree", "Mandarin Beginner 3"),
  createSeedCard("肚子", "dù zi", "belly", "Mandarin Beginner 3"),
  createSeedCard("多", "duō", "many / much", "Mandarin Beginner 3"),
  createSeedCard("多长时间", "duō cháng shí jiān", "how long", "Mandarin Beginner 3"),
  createSeedCard("发", "fā", "to send (email)", "Mandarin Beginner 3"),
  createSeedCard("发烧", "fā shāo", "a fever", "Mandarin Beginner 3"),
  createSeedCard("方便", "fāng biàn", "convenience", "Mandarin Beginner 3"),
  createSeedCard("飞机", "fēi jī", "airplane", "Mandarin Beginner 3"),
  createSeedCard("分钟", "fēn zhōng", "minute", "Mandarin Beginner 3"),
  createSeedCard("封", "fēng", "measure word for mail / letter", "Mandarin Beginner 3"),
  createSeedCard("附近", "fù jìn", "nearby", "Mandarin Beginner 3"),
  createSeedCard("干", "gàn", "to do", "Mandarin Beginner 3"),
  createSeedCard("感冒", "gǎn mào", "to catch a cold / flu", "Mandarin Beginner 3"),
  createSeedCard("刚才", "gāng cái", "just now", "Mandarin Beginner 3"),
  createSeedCard("歌", "gē", "song", "Mandarin Beginner 3"),
  createSeedCard("更", "gèng", "even more / still more", "Mandarin Beginner 3"),
  createSeedCard("公共", "gōng gòng", "public", "Mandarin Beginner 3"),
  createSeedCard("公共汽车", "gōng gòng qì chē", "bus", "Mandarin Beginner 3"),
  createSeedCard("故宫", "gù gōng", "the Forbidden City", "Mandarin Beginner 3"),
  createSeedCard("拐", "guǎi", "to turn", "Mandarin Beginner 3"),
  createSeedCard("罐", "guàn", "can (measure word)", "Mandarin Beginner 3"),
  createSeedCard("过", "guò", "action happened in the past (w/ experience)", "Mandarin Beginner 3"),
  createSeedCard("红酒", "hóng jiǔ", "red wine", "Mandarin Beginner 3"),
  createSeedCard("坏", "huài", "bad / harmful", "Mandarin Beginner 3"),
  createSeedCard("火车", "huǒ chē", "train", "Mandarin Beginner 3"),
  createSeedCard("火车站", "huǒ chē zhàn", "train station", "Mandarin Beginner 3"),
  createSeedCard("极", "jí", "extremely", "Mandarin Beginner 3"),
  createSeedCard("家", "jiā", "(measure word for company / shop / restaurant)", "Mandarin Beginner 3"),
  createSeedCard("近", "jìn", "close / near", "Mandarin Beginner 3"),
  createSeedCard("经常", "jīng cháng", "always / often", "Mandarin Beginner 3"),
  createSeedCard("就", "jiù", "then / just", "Mandarin Beginner 3"),
  createSeedCard("剧", "jù", "a play / a theatrical performance", "Mandarin Beginner 3"),
  createSeedCard("咖啡", "kā fēi", "coffee", "Mandarin Beginner 3"),
  createSeedCard("开车", "kāi chē", "to drive a car", "Mandarin Beginner 3"),
  createSeedCard("可是", "kě (shì)", "however", "Mandarin Beginner 3"),
  createSeedCard("可乐", "kě lè", "coke", "Mandarin Beginner 3"),
  createSeedCard("可能", "kě néng", "maybe / probable", "Mandarin Beginner 3"),
  createSeedCard("咳嗽", "ké sòu", "to cough", "Mandarin Beginner 3"),
  createSeedCard("口", "kǒu", "mouth", "Mandarin Beginner 3"),
  createSeedCard("口渴", "kǒu kě", "thirsty", "Mandarin Beginner 3"),
  createSeedCard("辣", "là", "spicy", "Mandarin Beginner 3"),
  createSeedCard("拉", "lā", "to pull / to drag", "Mandarin Beginner 3"),
  createSeedCard("拉肚子", "lā dù zi", "diarrhea", "Mandarin Beginner 3"),
  createSeedCard("离", "lí", "from (in giving distance)", "Mandarin Beginner 3"),
  createSeedCard("量", "liáng", "to measure", "Mandarin Beginner 3"),
  createSeedCard("楼", "lóu", "floor / building", "Mandarin Beginner 3"),
  createSeedCard("路", "lù", "road", "Mandarin Beginner 3"),
  createSeedCard("路口", "lù kǒu", "road junction", "Mandarin Beginner 3"),
  createSeedCard("墨西哥", "Mò xī gē", "Mexico", "Mandarin Beginner 3"),
  createSeedCard("那么 / 那", "nà me / nà", "in that case / then", "Mandarin Beginner 3"),
  createSeedCard("奶油", "nǎi yóu", "cream", "Mandarin Beginner 3"),
  createSeedCard("南", "nán", "south", "Mandarin Beginner 3"),
  createSeedCard("欧洲", "Ōu zhōu", "Europe", "Mandarin Beginner 3"),
  createSeedCard("陪", "Péi", "to accompany", "Mandarin Beginner 3"),
  createSeedCard("骑", "qí", "to ride (bike / horse)", "Mandarin Beginner 3"),
  createSeedCard("汽车", "qì chē", "car", "Mandarin Beginner 3"),
  createSeedCard("前", "qián", "ahead, front, forward", "Mandarin Beginner 3"),
  createSeedCard("嗓子", "sǎng zi", "throat / voice", "Mandarin Beginner 3"),
  createSeedCard("上车", "shàng chē", "to get in the car", "Mandarin Beginner 3"),
  createSeedCard("商店", "shàng diàn", "store / shop", "Mandarin Beginner 3"),
  createSeedCard("上网", "shàng wǎng", "surf the internet", "Mandarin Beginner 3"),
  createSeedCard("商务", "shāng wù", "commercial / business affairs", "Mandarin Beginner 3"),
  createSeedCard("商务中心", "shāng wù zhōng xīn", "business center", "Mandarin Beginner 3"),
  createSeedCard("深圳", "Shēn zhèn", "ShenZhen", "Mandarin Beginner 3"),
  createSeedCard("试（试）", "shì (shì)", "to try", "Mandarin Beginner 3"),
  createSeedCard("十三陵", "shí sān líng", "The Ming Tombs", "Mandarin Beginner 3"),
  createSeedCard("十字路口", "shí zì lù kǒu", "crossroad", "Mandarin Beginner 3"),
  createSeedCard("狮子王", "shī zi wáng", "The Lion King (musical)", "Mandarin Beginner 3"),
  createSeedCard("首", "shǒu", "(measure word for song / music)", "Mandarin Beginner 3"),
  createSeedCard("舒服", "shū fu", "comfortable", "Mandarin Beginner 3"),
  createSeedCard("松花鱼", "sōng huā yú", "sweet & sour fish", "Mandarin Beginner 3"),
  createSeedCard("酸", "suān", "sour (flavor)", "Mandarin Beginner 3"),
  createSeedCard("糖醋排骨", "táng cù pái gǔ", "sweet & sour spare ribs", "Mandarin Beginner 3"),
  createSeedCard("疼", "téng", "pain / sore / ache", "Mandarin Beginner 3"),
  createSeedCard("体温", "tǐ wēn", "body temperature", "Mandarin Beginner 3"),
  createSeedCard("甜", "tián", "sweet (flavor)", "Mandarin Beginner 3"),
  createSeedCard("天安门", "Tiān'ān mén", "Tian An Men Square (a place)", "Mandarin Beginner 3"),
  createSeedCard("天坛", "tiān tán", "The Temple of Heaven", "Mandarin Beginner 3"),
  createSeedCard("停", "tíng", "to stop", "Mandarin Beginner 3"),
  createSeedCard("铜锣湾", "Tóng luó wān", "(a place) Causeway Bay", "Mandarin Beginner 3"),
  createSeedCard("往", "wǎng", "towards", "Mandarin Beginner 3"),
  createSeedCard("味道", "wèi dào", "taste", "Mandarin Beginner 3"),
  createSeedCard("卫生间", "wèi shēng jiān", "washroom", "Mandarin Beginner 3"),
  createSeedCard("问题", "wèn tí", "question / problem", "Mandarin Beginner 3"),
  createSeedCard("五粮液", "wǔ liáng yè", "WuLiangYe (chinese liquor)", "Mandarin Beginner 3"),
  createSeedCard("舞台", "wǔ tái", "a stage / a platform", "Mandarin Beginner 3"),
  createSeedCard("舞台剧", "wǔ tái jù", "a musical play", "Mandarin Beginner 3"),
  createSeedCard("西", "xī", "west", "Mandarin Beginner 3"),
  createSeedCard("西直门", "xī zhí mén", "Xi Zhi Men (a place)", "Mandarin Beginner 3"),
  createSeedCard("下车", "xià chē", "to get off a vehicle", "Mandarin Beginner 3"),
  createSeedCard("向", "xiàng", "towards", "Mandarin Beginner 3"),
  createSeedCard("小笼包", "xiǎo lóng bāo", "soup dumpling", "Mandarin Beginner 3"),
  createSeedCard("小时", "xiǎo shí", "hour", "Mandarin Beginner 3"),
  createSeedCard("颐和园", "yí hé yuán", "Summer Palace", "Mandarin Beginner 3"),
  createSeedCard("医院", "yī yuàn", "hospital", "Mandarin Beginner 3"),
  createSeedCard("一直", "yì zhí", "straight", "Mandarin Beginner 3"),
  createSeedCard("右", "yòu", "right", "Mandarin Beginner 3"),
  createSeedCard("有名", "yǒu míng", "famous", "Mandarin Beginner 3"),
  createSeedCard("油腻", "yóu nì", "greasy / oily", "Mandarin Beginner 3"),
  createSeedCard("友谊", "yǒu yì", "friendship", "Mandarin Beginner 3"),
  createSeedCard("友谊商店", "yǒu yì shāng diàn", "Friendship Store", "Mandarin Beginner 3"),
  createSeedCard("远", "yuǎn", "far", "Mandarin Beginner 3"),
  createSeedCard("中山公园", "zhōng shān gōng yuán", "Zhongshan Park", "Mandarin Beginner 3"),
  createSeedCard("中心", "zhōng xīn", "center", "Mandarin Beginner 3"),
  createSeedCard("主题", "zhǔ tí", "a theme / the key subject", "Mandarin Beginner 3"),
  createSeedCard("主题歌", "zhǔ tí gē", "(of movie-making) a theme song", "Mandarin Beginner 3"),
  createSeedCard("自行车", "zì xíng chē", "bike / bicycle", "Mandarin Beginner 3"),
  createSeedCard("走", "zǒu", "to walk / to go / to leave", "Mandarin Beginner 3"),
  createSeedCard("走路", "zǒu lù", "to walk / on foot", "Mandarin Beginner 3"),
  createSeedCard("坐", "zuò", "to sit / by / take (public transport)", "Mandarin Beginner 3"),
  createSeedCard("左", "zuǒ", "left", "Mandarin Beginner 3")
];

function createSeedCard(hanzi, pinyin, english, level = "Mandarin Beginner 1") {
  return {
    id: crypto.randomUUID(),
    hanzi,
    pinyin,
    english,
    level,
    flagged: false,
    stats: baseStats()
  };
}

function baseStats() {
  return {
    correct: 0,
    wrong: 0,
    lastReviewedAt: null
  };
}

const defaultState = {
  cards: seedCards,
  session: {
    queue: [],
    currentIndex: 0,
    revealed: false,
    completed: 0,
    missedIds: []
  },
  filters: {
    level: "all",
    direction: "mixed",
    queueMode: "all",
    shuffle: true,
    showPinyinPrompt: true
  },
  libraryFilters: {
    level: "all"
  }
};

let state = loadState();

const elements = {
  levelFilter: document.querySelector("#levelFilter"),
  directionFilter: document.querySelector("#directionFilter"),
  queueFilter: document.querySelector("#queueFilter"),
  libraryLevelFilter: document.querySelector("#libraryLevelFilter"),
  shuffleToggle: document.querySelector("#shuffleToggle"),
  showPinyinToggle: document.querySelector("#showPinyinToggle"),
  heroStats: document.querySelector("#heroStats"),
  progressFill: document.querySelector("#progressFill"),
  progressText: document.querySelector("#progressText"),
  cardLabel: document.querySelector("#cardLabel"),
  promptLabel: document.querySelector("#promptLabel"),
  promptArea: document.querySelector("#promptArea"),
  answerArea: document.querySelector("#answerArea"),
  revealBtn: document.querySelector("#revealBtn"),
  correctBtn: document.querySelector("#correctBtn"),
  wrongBtn: document.querySelector("#wrongBtn"),
  flagBtn: document.querySelector("#flagBtn"),
  audioBtn: document.querySelector("#audioBtn"),
  flashcard: document.querySelector("#flashcard"),
  emptyState: document.querySelector("#emptyState"),
  reshuffleBtn: document.querySelector("#reshuffleBtn"),
  repeatWrongBtn: document.querySelector("#repeatWrongBtn"),
  libraryTable: document.querySelector("#libraryTable"),
  resetProgressBtn: document.querySelector("#resetProgressBtn")
};

init();

function init() {
  bindEvents();
  syncFiltersToUi();
  rebuildStudyQueue();
  render();
}

function bindEvents() {
  elements.levelFilter.addEventListener("change", handleFilterChange);
  elements.directionFilter.addEventListener("change", handleFilterChange);
  elements.queueFilter.addEventListener("change", handleFilterChange);
  elements.libraryLevelFilter.addEventListener("change", handleLibraryFilterChange);
  elements.shuffleToggle.addEventListener("change", handleFilterChange);
  elements.showPinyinToggle.addEventListener("change", handleFilterChange);
  elements.revealBtn.addEventListener("click", revealAnswer);
  elements.correctBtn.addEventListener("click", () => gradeCurrentCard(true));
  elements.wrongBtn.addEventListener("click", () => gradeCurrentCard(false));
  elements.flagBtn.addEventListener("click", toggleCurrentFlag);
  elements.audioBtn.addEventListener("click", speakCurrentCard);
  elements.reshuffleBtn.addEventListener("click", rebuildStudyQueue);
  elements.repeatWrongBtn.addEventListener("click", repeatWrongCards);
  elements.resetProgressBtn.addEventListener("click", resetProgress);
  elements.libraryTable.addEventListener("click", handleLibraryClick);
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(defaultState);
  try {
    const parsed = JSON.parse(raw);
    const mergedCards = mergeWithSeedCards(parsed.cards || []);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      cards: mergedCards.map(card => ({
        ...card,
        flagged: Boolean(card.flagged),
        stats: { ...baseStats(), ...card.stats }
      })),
      session: { ...structuredClone(defaultState.session), ...(parsed.session || {}) },
      filters: {
        ...structuredClone(defaultState.filters),
        ...(parsed.filters || {}),
        queueMode: parsed.filters?.queueMode === "due" ? "all" : (parsed.filters?.queueMode || defaultState.filters.queueMode)
      },
      libraryFilters: {
        ...structuredClone(defaultState.libraryFilters),
        ...(parsed.libraryFilters || {})
      }
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function mergeWithSeedCards(savedCards) {
  const savedByKey = new Map(savedCards.map(card => [cardKey(card), card]));
  const merged = seedCards.map(card => savedByKey.get(cardKey(card)) || card);

  for (const card of savedCards) {
    if (!savedByKey.has(cardKey(card))) continue;
    if (!merged.some(existing => cardKey(existing) === cardKey(card))) {
      merged.push(card);
    }
  }

  return merged;
}

function cardKey(card) {
  return [card.hanzi, card.level].join("::");
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function persistAndRender() {
  saveState();
  render();
}

function syncFiltersToUi() {
  const levels = ["all", ...new Set(state.cards.map(card => card.level))];
  const selectedLevel = state.filters.level;
  const selectedLibraryLevel = state.libraryFilters.level;
  elements.levelFilter.innerHTML = levels
    .map(level => `<option value="${escapeHtml(level)}">${level === "all" ? "All levels" : level}</option>`)
    .join("");
  elements.libraryLevelFilter.innerHTML = levels
    .map(level => `<option value="${escapeHtml(level)}">${level === "all" ? "All levels" : level}</option>`)
    .join("");
  if (!levels.includes(selectedLevel)) state.filters.level = "all";
  if (!levels.includes(selectedLibraryLevel)) state.libraryFilters.level = "all";

  elements.levelFilter.value = state.filters.level;
  elements.libraryLevelFilter.value = state.libraryFilters.level;
  elements.directionFilter.value = state.filters.direction;
  elements.queueFilter.value = state.filters.queueMode;
  elements.shuffleToggle.checked = state.filters.shuffle;
  elements.showPinyinToggle.checked = state.filters.showPinyinPrompt;
}

function handleFilterChange() {
  state.filters = {
    level: elements.levelFilter.value,
    direction: elements.directionFilter.value,
    queueMode: elements.queueFilter.value,
    shuffle: elements.shuffleToggle.checked,
    showPinyinPrompt: elements.showPinyinToggle.checked
  };
  syncFiltersToUi();
  rebuildStudyQueue();
}

function handleLibraryFilterChange() {
  state.libraryFilters = {
    level: elements.libraryLevelFilter.value
  };
  persistAndRender();
}

function getFilteredCards() {
  return state.cards.filter(card => {
    if (state.filters.level !== "all" && card.level !== state.filters.level) return false;
    if (state.filters.queueMode === "wrong" && !state.session.missedIds.includes(card.id)) return false;
    if (state.filters.queueMode === "flagged" && !card.flagged) return false;
    return true;
  });
}

function rebuildStudyQueue() {
  const direction = state.filters.direction;
  let queue = getFilteredCards().map(card => ({
    cardId: card.id,
    direction: direction === "mixed" ? (Math.random() > 0.5 ? "zh-en" : "en-zh") : direction
  }));

  if (state.filters.shuffle) queue = shuffle(queue);

  state.session = {
    queue,
    currentIndex: 0,
    revealed: false,
    completed: 0,
    missedIds: state.session.missedIds || []
  };
  persistAndRender();
}

function render() {
  syncFiltersToUi();
  renderStats();
  renderStudyCard();
  renderLibrary();
}

function renderStats() {
  const total = state.cards.length;
  const flagged = state.cards.filter(card => card.flagged).length;
  const wrong = state.session.missedIds.length;
  const accuracy = total === 0
    ? 0
    : Math.round(
        state.cards.reduce((sum, card) => sum + card.stats.correct, 0) /
        Math.max(1, state.cards.reduce((sum, card) => sum + card.stats.correct + card.stats.wrong, 0)) *
        100
      );

  elements.heroStats.innerHTML = [
    statCard("Cards", total),
    statCard("Flagged", flagged),
    statCard("Accuracy", `${accuracy}%`),
    statCard("Wrong this session", wrong)
  ].join("");
}

function renderStudyCard() {
  const currentEntry = state.session.queue[state.session.currentIndex];
  const total = state.session.queue.length;
  const completed = Math.min(state.session.completed, total);
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
  elements.progressFill.style.width = `${progress}%`;
  elements.progressText.textContent = total === 0
    ? "0 cards in this queue"
    : `${completed} of ${total} reviewed`;

  if (!currentEntry) {
    elements.flashcard.classList.add("hidden");
    elements.emptyState.classList.remove("hidden");
    return;
  }

  elements.flashcard.classList.remove("hidden");
  elements.emptyState.classList.add("hidden");

  const card = state.cards.find(item => item.id === currentEntry.cardId);
  const isZhPrompt = currentEntry.direction === "zh-en";
  elements.cardLabel.innerHTML = `
    <span class="badge">${card.level}</span>
    ${card.flagged ? '<span class="badge">Flagged</span>' : ""}
  `;
  elements.promptLabel.textContent = isZhPrompt ? "Mandarin prompt" : "English prompt";
  elements.promptArea.innerHTML = isZhPrompt ? renderMandarin(card, state.filters.showPinyinPrompt) : `<p class="english">${escapeHtml(card.english)}</p>`;
  elements.answerArea.innerHTML = isZhPrompt ? renderEnglishAnswer(card) : renderMandarinAnswer(card);
  elements.answerArea.classList.toggle("hidden", !state.session.revealed);
  elements.revealBtn.classList.toggle("hidden", state.session.revealed);
  elements.correctBtn.classList.toggle("hidden", !state.session.revealed);
  elements.wrongBtn.classList.toggle("hidden", !state.session.revealed);
  elements.flagBtn.innerHTML = card.flagged ? "⚑ Unflag" : "⚑ Flag";
}

function renderMandarin(card, showPinyin) {
  return `
    <div>
      <p class="hanzi">${escapeHtml(card.hanzi)}</p>
      ${showPinyin ? `<p class="pinyin">${escapeHtml(card.pinyin)}</p>` : ""}
    </div>
  `;
}

function renderEnglishAnswer(card) {
  return `
    <div class="answer-block">
      <p class="english">${escapeHtml(card.english)}</p>
    </div>
  `;
}

function renderMandarinAnswer(card) {
  return `
    <div class="answer-block">
      <p class="hanzi">${escapeHtml(card.hanzi)}</p>
      <p class="pinyin">${escapeHtml(card.pinyin)}</p>
    </div>
  `;
}

function revealAnswer() {
  const currentEntry = state.session.queue[state.session.currentIndex];
  state.session.revealed = true;
  persistAndRender();

  if (currentEntry?.direction === "en-zh") {
    window.setTimeout(() => {
      speakCurrentCard();
    }, 120);
  }
}

function gradeCurrentCard(isCorrect) {
  const currentEntry = state.session.queue[state.session.currentIndex];
  if (!currentEntry) return;
  const card = state.cards.find(item => item.id === currentEntry.cardId);
  updateCardStats(card, isCorrect);

  if (isCorrect) {
    state.session.missedIds = state.session.missedIds.filter(id => id !== card.id);
  } else if (!state.session.missedIds.includes(card.id)) {
    state.session.missedIds.push(card.id);
  }

  state.session.currentIndex += 1;
  state.session.completed += 1;
  state.session.revealed = false;
  persistAndRender();
  queueNextCardAudio();
}

function updateCardStats(card, isCorrect) {
  const stats = card.stats;
  const now = new Date();
  stats.lastReviewedAt = now.toISOString();

  if (isCorrect) {
    stats.correct += 1;
  } else {
    stats.wrong += 1;
  }
}

function toggleCurrentFlag() {
  const currentEntry = state.session.queue[state.session.currentIndex];
  if (!currentEntry) return;
  const card = state.cards.find(item => item.id === currentEntry.cardId);
  card.flagged = !card.flagged;
  persistAndRender();
}

function speakCurrentCard() {
  const currentEntry = state.session.queue[state.session.currentIndex];
  if (!currentEntry) return;
  const card = state.cards.find(item => item.id === currentEntry.cardId);
  if (!card) return;
  const utterance = new SpeechSynthesisUtterance(card.hanzi);
  utterance.lang = "zh-CN";
  utterance.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function queueNextCardAudio() {
  const nextEntry = state.session.queue[state.session.currentIndex];
  if (!nextEntry || nextEntry.direction !== "zh-en") return;
  window.setTimeout(() => {
    speakCurrentCard();
  }, 120);
}

function renderLibrary() {
  const rows = state.cards
    .filter(card => state.libraryFilters.level === "all" || card.level === state.libraryFilters.level)
    .slice()
    .sort((a, b) => a.level.localeCompare(b.level) || a.hanzi.localeCompare(b.hanzi))
    .map(card => `
      <tr>
        <td>
          <div class="hanzi">${escapeHtml(card.hanzi)}</div>
          <div class="library-meta">${escapeHtml(card.pinyin)}</div>
        </td>
        <td>${escapeHtml(card.english)}</td>
        <td>${escapeHtml(card.level)}</td>
        <td>${card.flagged ? "Yes" : "No"}</td>
        <td>${card.stats.correct}/${card.stats.wrong}</td>
        <td class="library-meta">${formatLastReviewed(card.stats.lastReviewedAt)}</td>
        <td>
          <button class="ghost-button" data-action="edit-card" data-id="${card.id}" type="button">Edit</button>
        </td>
      </tr>
    `)
    .join("");

  elements.libraryTable.innerHTML = `
    <div class="library-table-wrap">
      <table>
        <thead>
          <tr>
            <th>Mandarin</th>
            <th>English</th>
            <th>Level</th>
            <th>Flagged</th>
            <th>Score</th>
            <th>Last reviewed</th>
            <th></th>
          </tr>
        </thead>
        <tbody>${rows || '<tr><td colspan="7" class="library-meta">No cards match this level.</td></tr>'}</tbody>
      </table>
    </div>
  `;
}

function handleLibraryClick(event) {
  const button = event.target.closest('[data-action="edit-card"]');
  if (!button) return;
  const card = state.cards.find(item => item.id === button.dataset.id);
  if (!card) return;

  const hanzi = window.prompt("Chinese characters", card.hanzi);
  if (hanzi === null) return;
  const pinyin = window.prompt("Pinyin", card.pinyin);
  if (pinyin === null) return;
  const english = window.prompt("English", card.english);
  if (english === null) return;

  card.hanzi = hanzi.trim();
  card.pinyin = pinyin.trim();
  card.english = english.trim();
  persistAndRender();
}

function repeatWrongCards() {
  if (state.session.missedIds.length === 0) return;
  const direction = state.filters.direction;
  state.session.queue = state.session.missedIds
    .map(id => ({
      cardId: id,
      direction: direction === "mixed" ? (Math.random() > 0.5 ? "zh-en" : "en-zh") : direction
    }));
  if (state.filters.shuffle) state.session.queue = shuffle(state.session.queue);
  state.session.currentIndex = 0;
  state.session.completed = 0;
  state.session.revealed = false;
  persistAndRender();
}

function resetProgress() {
  state.cards = state.cards.map(card => ({
    ...card,
    stats: baseStats()
  }));
  state.session.missedIds = [];
  rebuildStudyQueue();
}

function formatLastReviewed(lastReviewedAt) {
  if (!lastReviewedAt) return "Never";
  const reviewed = new Date(lastReviewedAt);
  return `${reviewed.toLocaleDateString()} ${reviewed.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
}

function statCard(label, value) {
  return `<article class="stat-card"><strong>${escapeHtml(String(value))}</strong><span>${escapeHtml(label)}</span></article>`;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function shuffle(items) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }
  return next;
}
