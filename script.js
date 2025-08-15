/* ===== GLOBAL VARIABLES ===== */
let currentLanguage = 'en';

const translations = {
    ja: {
        // Header
        headerSubtitle: "― 僕のワーホリ365日間 ―",
        introTitle: "Takuのワーホリ365日間",
        introBody: "大学院を休学し、オーストラリアへ。そこでは、想像もしなかった出会いと挑戦が待っていました。これは、情熱と戦略を持って生き抜いたブリスベンでのワーホリハイライトです。",
        
        // Chapter titles
        chapter0Title: "第0章：ゲームの始まり",
        chapter1Title: "第1章：「ないなら、作ればいい」",
        chapter2Title: "第2章：加速するコミュニティ",
        chapter3Title: "第3章：集大成と不安",
        chapter4Title: "第4章：オーストラリアロードトリップ",
        chapter5Title: "第5章：僕のワーホリ 365days",
        
        // Chapter contents
        chapter0Content: "大学院を休学し、安定のレールから飛び降りた。これは、誰でもない僕が異国の地で自分だけのゲームを始めた序章。セブ島での助走を経て、片道航空券と小さな自信だけを武器に、ブリスベンに降り立った。",
        chapter1Content: "ブリスベンでの生活は、想像を絶する孤独との戦いから始まった。家なし、仕事なし、友達なし。どん底で気づいた：「待っていても何も変わらない。欲しいものは、自分の手で作らなければ」。これがcommunity_brisbaneの原動力となった。",
        chapter2Content: "仲間たちとの出会いと別れを繰り返し、コミュニティは形を変えながら成長した。転機となった新しいイベントで最強の仲間と出会い、活動は急速に加速。その裏で、多角化への挑戦と挫折が「本気でやる」という意味を教えてくれた。",
        chapter3Content: "年末に開催した大規模イベントは大成功を収めた。熱狂の渦の中心にいながら、小さな「不安」が心に芽生え始めた。残り6ヶ月。このままでは終われない。23歳の僕は、365日という制約に追われる生活の中で、次のステージを渇望していた。",
        chapter4Content: "ワーホリ最後に、僕は8週間のロードトリップに出た。オーストラリアの壮大な自然は、僕に「本当にやりたいこと」を問い続ける。旅の終わりに見つけたのは、新たな挑戦への覚悟と、その道を共に歩む新しい相棒だった。",
        chapter5Content: "この365日は、僕にとっての完全なる自由。義務がない環境かでなにをするのか。なにができるのが。常に1年という制約を感じながら生きるゲーム。出会い、別れ、成功、挫折。そのすべてが僕を創り、次のステージへと押し上げてくれた。これはまだ人生の序章。",
        
        // Photo descriptions
        photo1Title: "ゲームの始まり",
        photo1Desc: "ゲームの始まり：レールを外れる決意の日",
        photo1Detail: "自分の人生を見つめなおし、「このままでは後悔する」という強い思いが込み上げてきました。周りの期待や安定した未来よりも、自分が本当に心惹かれる道を選びたい。そう決意し、休学届を提出。",
        
        photo2Title: "最初の挑戦：セブ島語学学校へ",
        photo2Desc: "セブ島語学学校へ：オーストラリアへの助走",
        photo2Detail: "ワーホリのための英語力向上。まずはセブ島の語学学校で3ヶ月勉強することに。ここで初めて海外生活を体験し、多様な文化に触れ、英語で会話する楽しさと難しさを学んだ。英語力向上以外にも予想外の収穫があった。",
        
        photo3Title: "片道航空券と小さな自信",
        photo3Desc: "片道航空券と小さな自信：セブ島での成果と次の挑戦",
        photo3Detail: "セブ島での経験で少しだけ自信をつけ、片道航空券を握りしめてブリスベンへ。しかし、空港に降り立った瞬間、本当の挑戦はここからだと実感した。",
        
        photo4Title: "最初の試練",
        photo4Desc: "最初の試練：生活インフラを整えよ！",
        photo4Detail: "家なし、仕事なし、友達なし。ブリスベンでの生活はホステルから始まった。TFN申請、携帯契約、銀行口座開設 - RPGのような街の始まり。",
        
        photo5Title: "「友達の作り方、教えてください！」",
        photo5Desc: "「友達の作り方、教えてください！」：孤独から生まれた原動力",
        photo5Detail: "世界中で友達を作る。それがここに来た理由。最初の1ヶ月で200人に会った。でも、彼らと友達になったか？1ヶ月過ごして気づいた大きな疑問。",
        
        photo6Title: "「ないなら、作ればいい」",
        photo6Desc: "「ないなら、作ればいい」：community_brisbaneの誕生",
        photo6Detail: "「待っていても何も変わらない。欲しいものは、自分の手で作らなければ」きっかけはささいなことからはじまる。",
        
        photo7Title: "チームローテーション",
        photo7Desc: "チームローテーション：初期メンバーとの別れと新しい出会い",
        photo7Detail: "仲間たちとの出会いと別れを繰り返し、CBは形を変えながら成長した。創設メンバーたちはそれぞれブリスベンを離れた。常に変化する運営チーム。去った仲間のために続けたいという思いとは裏腹に、。目指す目標はまだ先に。",
        
        photo8Title: "加速するコミュニティ",
        photo8Desc: "加速するコミュニティ：おにぎりイベントと相棒との出会い",
        photo8Detail: "日本文化の象徴であるおにぎりイベントが大当たり。多くの参加者だけでなく、わくわくする運営メンバーとも出会った。中核となる相棒とも出会い、活動は急速に加速する。",
        
        photo9Title: "多角化への挑戦と挫折",
        photo9Desc: "多角化への挑戦と挫折：「本気」の意味を学ぶ",
        photo9Detail: "多角化への挑戦と挫折が「本気でやる」という意味を痛感させてくれた。複数のプロジェクトを同時に立ち上げた - 英会話、自転車レンタル、ワーホリ支援 - しかし全て失敗に終わった。限られた時間をどう使うか。「やりたいこと」ではなく「やるべきこと」。",
        
        photo10Title: "クリスマス会と年末BBQ",
        photo10Desc: "年末の成功：クリスマス会と年末BBQ",
        photo10Detail: "相棒や運営メンバーと共に企画したクリスマス会には50人以上の友達が集まり、大成功を収めた。二部構成の年末BBQ。これまでの努力が形になった瞬間、ここまで来てこの景色を見られたことに感動。確かな達成感と共に新年を迎えた。",
        
        photo11Title: "community_brisbaneと23歳の僕",
        photo11Desc: "community_brisbaneと23歳の僕",
        photo11Detail: "サプライズの誕生日パーティー。大切な仲間たちから大きなケーキと美味しい料理。ブリスベンの友達が集まって人生最高の誕生日を過ごした。言葉にできないほど嬉しかった。感謝してもしきれない思い出。みんないつもありがとう。23歳の始まり。",
        
        photo12Title: "集大成と不安",
        photo12Desc: "集大成と不安：次のステップを",
        photo12Detail: "次のステージを渇望する23歳の僕がいた。これで本当にいいのか？熱狂の渦の中心にいながら、確かな「不安」が心に。そんな中、日本食マートとのコラボの縁日。相棒に集大成として大きなプロジェクトを託した。その裏で、Takuはオンライン戦略画策。",
        
        photo13Title: "オーストラリアロードトリップ①",
        photo13Desc: "オーストラリアロードトリップ①",
        photo13Detail: "僕は8週間のロードトリップに出た。ブリスベンから一筆書きの東半分を巡る。わくわくを求めて何が起こるかわからない日々を楽しむ。これもまたワーホリでしたかったこと。いままで観たことのないもうひとつのオーストラリアを探しに行く。そして自分のワーホリ後の答えを探す旅。",
        
        photo14Title: "オーストラリアロードトリップ②",
        photo14Desc: "オーストラリアロードトリップ②",
        photo14Detail: "56日間の旅。刺激のある毎日をなぞり、肌で感じる大自然。たくさんの人に会い、壮大な景色を観ながら、大切な想い出を友達と共有した。一年前こんなことになるなんて予想できなかった。人生は一人じゃ面白くない、みんながいるからカラフルになる。迷うくらいなら行動したがよい。そう思わせてくれる経験をたくさんした。",
        
        photo15Title: "新たな相棒と挑戦",
        photo15Desc: "相棒と挑戦：旅で見つけた覚悟",
        photo15Detail: "旅の終わりに見つけたのは、新たな挑戦への覚悟と、その道を共に歩む新しい相棒だった。ブリスベンに戻り、あのコミュニティをもっと大きく、もっと素晴らしい場所にしたい。そう共感してくれる相棒が待っていた。",
        
        photo16Title: "僕のワーホリ 365days ①",
        photo16Desc: "僕のワーホリ 365days ①",
        photo16Detail: "ワーホリって自由だ。遊んでもいいし、仕事しても良い、勉強してもよいし、ゴロゴロしても良い。そんな中での自分の選択は、コミュニティ運営でした。ほかにもやりたいことはあったけど常に考えて決断してきたからこの選択に後悔はない。大切な友達と素敵な時間を共有できたことをとても感謝している。",
        
        photo17Title: "僕のワーホリ 365days ②",
        photo17Desc: "僕のワーホリ 365days ②",
        photo17Detail: "自分の行動に戦略と情熱を持ち、周りに良い影響を与える人になる。機会を創出することが非常に重要で、相手の時間を貰って最大限に楽しませる、人生において思い出となるような日を一つでも多くつくるのが私の人生を彩る方法。これに向き合った1年。",
        
        photo18Title: "僕のワーホリ 365days ③",
        photo18Desc: "僕のワーホリ 365days ③",
        photo18Detail: "1月末までBrisbaneにいる。この一年間で出来なかったことを拾いつつ、新しいことにも挑戦する。漠然とだけどこの一年で吸収したことを自分の中でかみ砕く。あっという間に帰国だろう。とりあえず風邪ひくのはあと一回までに。",
        
        // Bonus section
        philosophyTitle: "僕らの哲学：",
        philosophyContent: "海外挑戦のハードルを下げる。いまBrisbaneにいる人が少しでも楽しく海外生活が送れるようなコミュニティを創る。これらを大切にして日々活動を行う。",
        
        teamTitle: "チームビルディング：",
        teamContent: "チームは仲間だ、友達ではない。同じ目標に向かって行動する。わくわくしながら挑戦する。そんなキラキラした人を周りに置くのが自分のルール。",
        
        leaderTitle: "リーダーとしての苦悩：",
        leaderContent: "苦悩とか困難とか関係ない。ついてきてくれる仲間がいる限り、その責任を背をって目標に進むだけ。本気でやるならそれだけでいい。",
        
        messageTitle: "なにか挑戦したい君へ：",
        messageContent: "やりたいことをやる。考える前にやってみる。そして圧倒的な情熱と自信でやりきる。戦略をもち、チームを動かす。始めてみたら不安はなくなる。",
        
        // Skills section
        skill1Title: "AI & 業務効率化",
        skill1Content: "イベント管理や情報発信を自動化。AIツールを駆使し、限られた時間で最大の成果を出す方法を学びました。",
        
        skill2Title: "HP制作 & デザイン",
        skill2Content: "ワーホリ関連のウェブサイトを未経験から構築。想いを形にするデザイン力を身につけました。",
        
        skill3Title: "マーケティング",
        skill3Content: "どうすれば人の心に響くのか。SNSでの発信一つひとつに戦略と思いを込めて、コミュニティの輪を広げました。",
        
        skill4Title: "チームビルディング",
        skill4Content: "多様な仲間と一つの目標に向かう難しさと喜びを知り、実践的なチーム作りを学びました。",
        
        // Epilogue
        thanksTitle1: "community_brisbaneの仲間たちへ",
        thanksContent1: "一緒についてきてくれた仲間がいたから、ここまでこれた。",
        thanksTitle2: "1stワーホリで出会った、すべての友達へ",
        thanksContent2: "このゲームの「365日」を創ってくれてありがとう。",
        
        // Button text
        continueReading: "続きを読む",
        langText: "日本語"
    },
    
    en: {
        // Header
        headerSubtitle: "― My Working Holiday 365 Days ―",
        introTitle: "Taku's Working Holiday 365 Days",
        introBody: "After taking a leave of absence from graduate school, I went to Australia. There, encounters and challenges I never imagined awaited me. This is the highlight of my working holiday in Brisbane, where I survived with passion and strategy.",
        
        // Chapter titles
        chapter0Title: "Chapter 0: The Beginning of the Game",
        chapter1Title: "Chapter 1: \"If it doesn't exist, create it\"",
        chapter2Title: "Chapter 2: Accelerating Community",
        chapter3Title: "Chapter 3: Culmination and Anxiety",
        chapter4Title: "Chapter 4: Australian Road Trip",
        chapter5Title: "Chapter 5: My Working Holiday 365 Days",
        
        // Chapter contents
        chapter0Content: "I took a leave of absence from graduate school and jumped off the stable track. This is the prologue of how I, an ordinary person, started my own game in a foreign land. After a running start in Cebu, I landed in Brisbane armed only with a one-way ticket and a little confidence.",
        chapter1Content: "Life in Brisbane began with an unimaginable battle against loneliness. No home, no job, no friends. At rock bottom, I realized: \"Waiting won't change anything. What you want, you must create with your own hands.\" This became the driving force behind community_brisbane.",
        chapter2Content: "Through encounters and farewells with comrades, the community grew while changing shape. A new event that became a turning point led me to meet the strongest companions, and activities rapidly accelerated. Behind the scenes, challenges and setbacks in diversification taught me the meaning of \"being serious.\"",
        chapter3Content: "The large-scale event held at the end of the year was a great success. While at the center of the whirlwind of excitement, a small \"anxiety\" began to sprout in my heart. Six months remaining. I can't end like this. At 23, I was craving the next stage in a life constrained by 365 days.",
        chapter4Content: "At the end of my working holiday, I went on an 8-week road trip. Australia's magnificent nature continued to question me about \"what I really want to do.\" What I found at the end of the journey was the determination for new challenges and a new partner to walk that path with.",
        chapter5Content: "These 365 days were complete freedom for me. What do you do in an environment without obligations? What can you do? A game of living while always feeling the constraint of one year. Encounters, farewells, success, setbacks. All of these created me and pushed me toward the next stage. This is still just the prologue of life.",
        
        // Photo descriptions
        photo1Title: "The Beginning of the Game",
        photo1Desc: "The Beginning of the Game: The Day of Determination to Leave the Rails",
        photo1Detail: "Looking back at my life, a strong feeling of \"I'll regret this if I continue like this\" welled up. Rather than meeting others' expectations and a stable future, I want to choose the path that truly attracts me. With that determination, I submitted my leave of absence application.",
        
        photo2Title: "First Challenge: Cebu Language School",
        photo2Desc: "Cebu Language School: A Running Start to Australia",
        photo2Detail: "To improve my English for the working holiday. First, I decided to study at a language school in Cebu for 3 months. Here I experienced overseas life for the first time, encountered diverse cultures, and learned the joy and difficulty of conversing in English. Beyond improving my English, there were unexpected gains.",
        
        photo3Title: "One-way Ticket and Small Confidence",
        photo3Desc: "One-way Ticket and Small Confidence: Achievements in Cebu and the Next Challenge",
        photo3Detail: "With a little confidence gained from my experience in Cebu, I gripped my one-way ticket and headed to Brisbane. However, the moment I landed at the airport, I realized that the real challenge was just beginning.",
        
        photo4Title: "First Trial",
        photo4Desc: "First Trial: Set Up Life Infrastructure!",
        photo4Detail: "No home, no job, no friends. Life in Brisbane started from a hostel. TFN application, mobile contract, bank account opening - the beginning of an RPG-like city.",
        
        photo5Title: "\"Please teach me how to make friends!\"",
        photo5Desc: "\"Please teach me how to make friends!\": Motivation Born from Loneliness",
        photo5Detail: "Making friends around the world. That's why I came here. I met 200 people in the first month. But did I become friends with them? After spending a month, I realized a big question.",
        
        photo6Title: "\"If it doesn't exist, create it\"",
        photo6Desc: "\"If it doesn't exist, create it\": The Birth of community_brisbane",
        photo6Detail: "\"Waiting won't change anything. What you want, you must create with your own hands.\" The trigger starts from small things.",
        
        photo7Title: "Team Rotation",
        photo7Desc: "Team Rotation: Farewells with Initial Members and New Encounters",
        photo7Detail: "Through encounters and farewells with comrades, CB grew while changing shape. The founding members each left Brisbane. A constantly changing management team. Contrary to the desire to continue for departed comrades, the goal we aim for is still ahead.",
        
        photo8Title: "Accelerating Community",
        photo8Desc: "Accelerating Community: Onigiri Event and Meeting My Partner",
        photo8Detail: "The onigiri event, a symbol of Japanese culture, was a huge hit. Not only did many participants come, but I also met exciting management members. I also met a core partner, and activities rapidly accelerated.",
        
        photo9Title: "Challenges and Setbacks in Diversification",
        photo9Desc: "Challenges and Setbacks in Diversification: Learning the Meaning of \"Being Serious\"",
        photo9Detail: "Challenges and setbacks in diversification made me acutely aware of the meaning of \"being serious.\" I launched multiple projects simultaneously - English conversation, bicycle rental, working holiday support - but all ended in failure. How to use limited time. \"What you want to do\" rather than \"what you should do.\"",
        
        photo10Title: "Christmas Party and Year-end BBQ",
        photo10Desc: "Year-end Success: Christmas Party and Year-end BBQ",
        photo10Detail: "The Christmas party planned with my partner and management members was attended by more than 50 friends and was a great success. A two-part year-end BBQ. The moment when all the efforts so far took shape, I was moved to see this view after coming this far. I welcomed the new year with a sense of solid achievement.",
        
        photo11Title: "community_brisbane and 23-year-old me",
        photo11Desc: "community_brisbane and 23-year-old me",
        photo11Detail: "A surprise birthday party. A big cake and delicious food from precious comrades. My Brisbane friends gathered and I spent the best birthday of my life. I was so happy I couldn't put it into words. Memories I can't thank enough. Thank you everyone always. The beginning of being 23.",
        
        photo12Title: "Culmination and Anxiety",
        photo12Desc: "Culmination and Anxiety: The Next Step",
        photo12Detail: "There was a 23-year-old me craving the next stage. Is this really okay? While at the center of the whirlwind of excitement, I had a definite \"anxiety\" in my heart. Amidst this, there was a collaboration with a Japanese food mart. I entrusted my partner with a large project as a culmination. Behind the scenes, Taku was plotting an online strategy.",
        
        photo13Title: "Australian Road Trip ①",
        photo13Desc: "Australian Road Trip ①",
        photo13Detail: "I went on an 8-week road trip. From Brisbane, I toured the eastern half in one stroke. I enjoyed days where I didn't know what would happen, seeking excitement. This was also something I wanted to do during my working holiday. I went to find another Australia I had never seen before. And a journey to find answers about my post-working holiday life.",
        
        photo14Title: "Australian Road Trip ②",
        photo14Desc: "Australian Road Trip ②",
        photo14Detail: "A 56-day journey. Tracing stimulating daily life, feeling the great nature with my skin. Meeting many people, seeing magnificent scenery, I shared precious memories with friends. I never expected this to happen a year ago. Life isn't interesting alone, it becomes colorful because everyone is there. Rather than hesitating, it's better to act. I had many experiences that made me think this way.",
        
        photo15Title: "New Partner and Challenge",
        photo15Desc: "Partner and Challenge: Determination Found on the Journey",
        photo15Detail: "What I found at the end of the journey was the determination for new challenges and a new partner to walk that path with. Returning to Brisbane, I wanted to make that community bigger and more wonderful. A partner who would sympathize with this was waiting.",
        
        photo16Title: "My Working Holiday 365 Days ①",
        photo16Desc: "My Working Holiday 365 Days ①",
        photo16Detail: "Working holiday is free. You can play, work, study, or just laze around. My choice in such an environment was community management. There were other things I wanted to do, but I have no regrets about this choice because I always thought and made decisions. I'm very grateful that I could share wonderful time with precious friends.",
        
        photo17Title: "My Working Holiday 365 Days ②",
        photo17Desc: "My Working Holiday 365 Days ②",
        photo17Detail: "Having strategy and passion in my actions, becoming a person who gives good influence to those around me. Creating opportunities is very important, and making the most of the time given by others, creating one more day that becomes a memory in life is how I color my life. One year facing this.",
        
        photo18Title: "My Working Holiday 365 Days ③",
        photo18Desc: "My Working Holiday 365 Days ③",
        photo18Detail: "I'll be in Brisbane until the end of January. While picking up things I couldn't do in this past year, I'll also challenge new things. Vaguely, but I'll digest what I absorbed in this year within myself. I'll probably return home in the blink of an eye. Anyway, I'll limit getting a cold to one more time.",
        
        // Bonus section
        philosophyTitle: "Our Philosophy:",
        philosophyContent: "Lower the hurdles for overseas challenges. Create a community where people currently in Brisbane can enjoy overseas life even a little. We carry out daily activities valuing these principles.",
        
        teamTitle: "Team Building:",
        teamContent: "A team is comrades, not friends. We act toward the same goal. We challenge while being excited. Having such sparkling people around me is my rule.",
        
        leaderTitle: "Leader's Struggles:",
        leaderContent: "Struggles and difficulties don't matter. As long as there are comrades who follow me, I just carry that responsibility and advance toward the goal. If you're serious about it, that's enough.",
        
        messageTitle: "To those who want to challenge something:",
        messageContent: "Do what you want to do. Try before thinking. And do it with overwhelming passion and confidence. Have strategy and move the team. When you start, anxiety disappears.",
        
        // Skills section
        skill1Title: "AI & Business Efficiency",
        skill1Content: "Automated event management and information dissemination. I learned how to use AI tools to achieve maximum results in limited time.",
        
        skill2Title: "Website Production & Design",
        skill2Content: "Built working holiday-related websites from scratch without experience. I acquired design skills to shape my thoughts.",
        
        skill3Title: "Marketing",
        skill3Content: "How to make people's hearts resonate. I expanded the community circle by putting strategy and thoughts into each SNS post.",
        
        skill4Title: "Team Building",
        skill4Content: "I learned practical team building by knowing the difficulty and joy of working toward one goal with diverse comrades.",
        
        // Epilogue
        thanksTitle1: "To community_brisbane comrades",
        thanksContent1: "I could come this far because there were comrades who followed me.",
        thanksTitle2: "To all friends I met on my 1st working holiday",
        thanksContent2: "Thank you for creating the \"365 days\" of this game.",
        
        // Button text
        continueReading: "Continue Reading",
        langText: "English"
    }
};

/* ===== LANGUAGE TOGGLE FUNCTION ===== */
function toggleLanguage() {
    currentLanguage = currentLanguage === 'ja' ? 'en' : 'ja';
    updateLanguageUI();
    updateAllContent();
}

function updateLanguageUI() {
    const currentLangSpan = document.getElementById('currentLang');
    const langTextSpan = document.getElementById('langText');
    
    if (currentLanguage === 'ja') {
        currentLangSpan.textContent = '🇯🇵';
        langTextSpan.textContent = '日本語';
        document.documentElement.lang = 'ja';
    } else {
        currentLangSpan.textContent = '🇺🇸';
        langTextSpan.textContent = 'English';
        document.documentElement.lang = 'en';
    }
}

// Initialize with English UI
function initializeLanguageUI() {
    const currentLangSpan = document.getElementById('currentLang');
    const langTextSpan = document.getElementById('langText');
    
    if (currentLangSpan && langTextSpan) {
        currentLangSpan.textContent = '🇺🇸';
        langTextSpan.textContent = 'English';
        document.documentElement.lang = 'en';
    }
}

function updateAllContent() {
    const T = translations[currentLanguage];
    
    // Update header
    updateElement('header-subtitle', T.headerSubtitle);
    
    // Update introduction
    updateElement('intro-title', T.introTitle);
    updateElement('intro-body', T.introBody);
    
    // Update chapter titles
    updateChapterTitles(T);
    
    // Update chapter contents
    updateChapterContents(T);
    
    // Update photo descriptions
    updatePhotoDescriptions(T);
    
    // Update bonus section
    updateBonusSection(T);
    
    // Update skills section
    updateSkillsSection(T);
    
    // Update epilogue
    updateEpilogue(T);
}

function updateElement(id, text) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = text;
    }
}

function updateChapterTitles(T) {
    const chapterTitles = document.querySelectorAll('.chapter-title h3');
    if (chapterTitles.length >= 6) {
        chapterTitles[0].textContent = T.chapter0Title;
        chapterTitles[1].textContent = T.chapter1Title;
        chapterTitles[2].textContent = T.chapter2Title;
        chapterTitles[3].textContent = T.chapter3Title;
        chapterTitles[4].textContent = T.chapter4Title;
        chapterTitles[5].textContent = T.chapter5Title;
    }
}

function updateChapterContents(T) {
    const chapterContents = document.querySelectorAll('.chapter-card p.text-gray-700, .chapter-card p.text-gray-300');
    if (chapterContents.length >= 6) {
        chapterContents[0].textContent = T.chapter0Content;
        chapterContents[1].textContent = T.chapter1Content;
        chapterContents[2].textContent = T.chapter2Content;
        chapterContents[3].textContent = T.chapter3Content;
        chapterContents[4].textContent = T.chapter4Content;
        chapterContents[5].textContent = T.chapter5Content;
    }
}

function updatePhotoDescriptions(T) {
    // Update photo titles and descriptions
    const photoElements = [
        { id: 'timeline-photo-1', title: T.photo1Title, desc: T.photo1Desc, detail: T.photo1Detail },
        { id: 'timeline-photo-2', title: T.photo2Title, desc: T.photo2Desc, detail: T.photo2Detail },
        { id: 'timeline-photo-3', title: T.photo3Title, desc: T.photo3Desc, detail: T.photo3Detail },
        { id: 'timeline-photo-4', title: T.photo4Title, desc: T.photo4Desc, detail: T.photo4Detail },
        { id: 'timeline-photo-5', title: T.photo5Title, desc: T.photo5Desc, detail: T.photo5Detail },
        { id: 'timeline-photo-6', title: T.photo6Title, desc: T.photo6Desc, detail: T.photo6Detail },
        { id: 'timeline-photo-7', title: T.photo7Title, desc: T.photo7Desc, detail: T.photo7Detail },
        { id: 'timeline-photo-8', title: T.photo8Title, desc: T.photo8Desc, detail: T.photo8Detail },
        { id: 'timeline-photo-9', title: T.photo9Title, desc: T.photo9Desc, detail: T.photo9Detail },
        { id: 'timeline-photo-10', title: T.photo10Title, desc: T.photo10Desc, detail: T.photo10Detail },
        { id: 'timeline-photo-11', title: T.photo11Title, desc: T.photo11Desc, detail: T.photo11Detail },
        { id: 'timeline-photo-12', title: T.photo12Title, desc: T.photo12Desc, detail: T.photo12Detail },
        { id: 'timeline-photo-13', title: T.photo13Title, desc: T.photo13Desc, detail: T.photo13Detail },
        { id: 'timeline-photo-14', title: T.photo14Title, desc: T.photo14Desc, detail: T.photo14Detail },
        { id: 'timeline-photo-15', title: T.photo15Title, desc: T.photo15Desc, detail: T.photo15Detail },
        { id: 'timeline-photo-16', title: T.photo16Title, desc: T.photo16Desc, detail: T.photo16Detail },
        { id: 'timeline-photo-17', title: T.photo17Title, desc: T.photo17Desc, detail: T.photo17Detail },
        { id: 'timeline-photo-18', title: T.photo18Title, desc: T.photo18Desc, detail: T.photo18Detail }
    ];
    
    photoElements.forEach(photo => {
        const element = document.getElementById(photo.id);
        if (element) {
            const titleElement = element.querySelector('.absolute.bottom-0 .text-sm.font-bold');
            const descElement = element.querySelector('.text-sm.font-bold.mb-2');
            const detailElement = element.querySelector('.text-xs.leading-relaxed');
            
            if (titleElement) titleElement.textContent = photo.title;
            if (descElement) descElement.textContent = photo.desc;
            if (detailElement) detailElement.textContent = photo.detail;
        }
    });
}

function updateBonusSection(T) {
    // Update bonus column titles and content
    const bonusColumns = document.querySelectorAll('.bonus-column');
    if (bonusColumns.length >= 4) {
        // Philosophy
        const philosophyTitle = bonusColumns[0].querySelector('h3');
        const philosophyContent = bonusColumns[0].querySelector('p');
        if (philosophyTitle) philosophyTitle.textContent = T.philosophyTitle;
        if (philosophyContent) philosophyContent.textContent = T.philosophyContent;
        
        // Team Building
        const teamTitle = bonusColumns[1].querySelector('h3');
        const teamContent = bonusColumns[1].querySelector('p');
        if (teamTitle) teamTitle.textContent = T.teamTitle;
        if (teamContent) teamContent.textContent = T.teamContent;
        
        // Leader
        const leaderTitle = bonusColumns[2].querySelector('h3');
        const leaderContent = bonusColumns[2].querySelector('p');
        if (leaderTitle) leaderTitle.textContent = T.leaderTitle;
        if (leaderContent) leaderContent.textContent = T.leaderContent;
        
        // Message
        const messageTitle = bonusColumns[3].querySelector('h3');
        const messageContent = bonusColumns[3].querySelector('p');
        if (messageTitle) messageTitle.textContent = T.messageTitle;
        if (messageContent) messageContent.textContent = T.messageContent;
    }
}

function updateSkillsSection(T) {
    const skillCards = document.querySelectorAll('.skill-card');
    if (skillCards.length >= 4) {
        // AI & Business Efficiency
        const skill1Title = skillCards[0].querySelector('h3');
        const skill1Content = skillCards[0].querySelector('p');
        if (skill1Title) skill1Title.textContent = T.skill1Title;
        if (skill1Content) skill1Content.textContent = T.skill1Content;
        
        // Website Production & Design
        const skill2Title = skillCards[1].querySelector('h3');
        const skill2Content = skillCards[1].querySelector('p');
        if (skill2Title) skill2Title.textContent = T.skill2Title;
        if (skill2Content) skill2Content.textContent = T.skill2Content;
        
        // Marketing
        const skill3Title = skillCards[2].querySelector('h3');
        const skill3Content = skillCards[2].querySelector('p');
        if (skill3Title) skill3Title.textContent = T.skill3Title;
        if (skill3Content) skill3Content.textContent = T.skill3Content;
        
        // Team Building
        const skill4Title = skillCards[3].querySelector('h3');
        const skill4Content = skillCards[3].querySelector('p');
        if (skill4Title) skill4Title.textContent = T.skill4Title;
        if (skill4Content) skill4Content.textContent = T.skill4Content;
    }
}

function updateEpilogue(T) {
    const epilogueTitles = document.querySelectorAll('#epilogue h3');
    const epilogueContents = document.querySelectorAll('#epilogue p');
    
    if (epilogueTitles.length >= 2) {
        epilogueTitles[0].textContent = T.thanksTitle1;
        epilogueTitles[1].textContent = T.thanksTitle2;
    }
    
    if (epilogueContents.length >= 2) {
        epilogueContents[0].textContent = T.thanksContent1;
        epilogueContents[1].textContent = T.thanksContent2;
    }
}

/* ===== CONTENT RENDERING ===== */
function renderContent() {
    const T = translations[currentLanguage];
    
    // Initialize intersection observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    // Update page elements
    updateAllContent();
    
    // Apply fade-in animations
    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
}

/* ===== MODAL FUNCTIONS ===== */
function closeModal() {
    const modal = document.getElementById('storyModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function openChapterModal(chapterIndex) {
    const modal = document.getElementById('chapterModal');
    const modalTitle = document.getElementById('chapterModalTitle');
    const modalSubtitle = document.getElementById('chapterModalSubtitle');
    const modalNumber = document.getElementById('chapterModalNumber');
    const modalBody = document.getElementById('chapterModalBody');
    const modalIcon = document.getElementById('chapterModalIcon');
    
    const T = translations[currentLanguage];
    
    const chapters = [
        {
            title: T.chapter0Title,
            subtitle: "CHAPTER 0",
            number: "00",
            icon: "🎮",
            content: T.chapter0Content
        },
        {
            title: T.chapter1Title,
            subtitle: "CHAPTER 1",
            number: "01",
            icon: "🏠",
            content: T.chapter1Content
        },
        {
            title: T.chapter2Title,
            subtitle: "CHAPTER 2",
            number: "02",
            icon: "🚀",
            content: T.chapter2Content
        },
        {
            title: T.chapter3Title,
            subtitle: "CHAPTER 3",
            number: "03",
            icon: "🤝",
            content: T.chapter3Content
        },
        {
            title: T.chapter4Title,
            subtitle: "CHAPTER 4",
            number: "04",
            icon: "🛣️",
            content: T.chapter4Content
        },
        {
            title: T.chapter5Title,
            subtitle: "CHAPTER 5",
            number: "05",
            icon: "🎯",
            content: T.chapter5Content
        }
    ];
    
    const chapter = chapters[chapterIndex];
    if (chapter) {
        modalTitle.textContent = chapter.title;
        modalSubtitle.textContent = chapter.subtitle;
        modalNumber.textContent = chapter.number;
        modalBody.textContent = chapter.content;
        modalIcon.textContent = chapter.icon;
        
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeChapterModal() {
    const modal = document.getElementById('chapterModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function openBonusModal(type) {
    const modal = document.getElementById(`${type}Modal`);
    if (modal) {
        const T = translations[currentLanguage];
        
        // Update modal content based on language
        if (type === 'philosophy') {
            document.getElementById('philosophyModalTitle').textContent = T.philosophyTitle;
            document.getElementById('philosophyModalBody').textContent = T.philosophyContent;
        } else if (type === 'team') {
            document.getElementById('teamModalTitle').textContent = T.teamTitle;
            document.getElementById('teamModalBody').textContent = T.teamContent;
        } else if (type === 'leader') {
            document.getElementById('leaderModalTitle').textContent = T.leaderTitle;
            document.getElementById('leaderModalBody').textContent = T.leaderContent;
        } else if (type === 'message') {
            document.getElementById('messageModalTitle').textContent = T.messageTitle;
            document.getElementById('messageModalBody').textContent = T.messageContent;
        }
        
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeBonusModal(type) {
    const modal = document.getElementById(`${type}Modal`);
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

/* ===== EVENT LISTENERS ===== */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize language UI first
    initializeLanguageUI();
    
    renderContent();
    
    // Add language toggle event listener
    const languageToggle = document.getElementById('languageToggle');
    if (languageToggle) {
        languageToggle.addEventListener('click', toggleLanguage);
    }
    
    // Close modal when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('.modal.show');
            modals.forEach(modal => {
                modal.classList.remove('show');
            });
            document.body.style.overflow = 'auto';
        }
    });
});