import { nouns, verbs } from './words'

// Japanese keys keep the same idea selected when switching languages.
// Each row contains the English word followed by its optional brainstorming hints.
const nounRows = `
ねこ|cats|solitude,habits,whimsy,comfort
りんご|apples
パン|bread
睡眠|sleep|quality,deprivation,rhythm,dreams
習慣|habits|consistency,autopilot,change,every day
孤独|loneliness|connection,freedom,reflection,choice
笑い|laughter|empathy,relief,closeness,timing
涙|tears|emotion,release,empathy,hiding
朝|mornings|beginnings,routines,mood,resolve
夜|nights|honesty,alone time,quiet,reflection
食欲|appetite|emotion,stress,desire,satisfaction
におい|smells
沈黙|silence|atmosphere,tension,depth,comfort
退屈|boredom|space,creativity,time,frustration
疲労|fatigue|recovery,limits,causes,buildup
気分|moods
昼寝|naps
二度寝|going back to sleep
うたた寝|dozing off
あくび|yawns
鼻くそ|boogers
フケ|dandruff
しわ|wrinkles
ゲップ|burps
いびき|snoring
爪|fingernails
耳垢|earwax
眉毛|eyebrows
まつ毛|eyelashes
ほくろ|beauty marks
つむじ|hair whorls
おへそ|belly buttons
ひざ|knees
すね毛|leg hair
わきが|armpit odor
体臭|body odor
口臭|bad breath
ラーメン|ramen|craft,obsession,local flavor,queues
寿司|sushi|craftsmanship,freshness,prestige,ingredients
納豆|natto|love or hate,fermentation,habits,smell
ポテチ|potato chips
グミ|gummy candy
するめ|dried squid
チーズ|cheese
カレー|curry|home cooking,spices,variety,the next day
豆腐|tofu
もやし|bean sprouts
こんにゃく|konjac jelly
ところてん|agar noodles
梅干し|pickled plums
ふりかけ|rice seasoning
駄菓子|penny candy
わさび|wasabi
ぬか漬け|rice-bran pickles
かつおぶし|bonito flakes
干し芋|dried sweet potatoes
夢|dreams|achievement,giving up,sleep,desire
時間|time|limits,value,how we spend it,perception
感情|emotions|hiding,expression,communication,control
記憶|memories|forgetting,distortion,emotion,evidence
秘密|secrets|trust,burden,exposure,sharing
未来|the future|uncertainty,expectations,preparation,imagination
過去|the past|regret,lessons,unchangeable,nostalgia
アイデア|ideas|exploration,execution,combinations,refinement
好奇心|curiosity|motivation,questions,boredom,exploration
偶然|coincidence|inevitability,encounters,discovery,repeatability
運命|destiny
信頼|trust|time,betrayal,building up,dependence
嫉妬|jealousy|comparison,desire,motivation,denial
期待|expectations
不安|anxiety|the future,control,imagination,avoidance
希望|hope|reasons,motivation,a guiding light,disappointment
虚無|emptiness
倦怠感|lethargy
罪悪感|guilt
羞恥心|embarrassment
承認欲求|the need for approval|social media,evaluation,self-worth,being seen
劣等感|inferiority
優越感|superiority
中二病|main character syndrome
ノスタルジア|nostalgia
ときめき|butterflies|encounters,first impressions,novelty,fleeting feelings
ムカつき|irritation
焦り|impatience
憂鬱|the blues|weather,Mondays,unknown causes,the body
会議|meetings|purpose,decisions,time,waste
社長|CEOs
お金|money|value,anxiety,inequality,choice
給料|salaries|compensation,dissatisfaction,negotiation,motivation
常識|common sense|assumptions,questions,culture,generations
ルール|rules|reasons,exceptions,breaking,following
締め切り|deadlines|pressure,focus,running late,quality
評価|evaluations|criteria,subjectivity,approval,fear
肩書き|job titles
会社|companies|belonging,culture,dependence,change
採用|hiring|judgment,connections,first impressions,mismatches
退職|leaving a job|decisions,handover,what comes next,no regrets
残業|overtime|expectations,efficiency,peer pressure,health
出社|commuting to work
副業|side hustles|day jobs,freedom,risk,income
転職|career changes|decisions,market value,anxiety,growth
忖度|unspoken expectations|reading the room,implicit rules,hierarchy,true feelings
建前|polite facades|true feelings,avoiding friction,appearances,exhaustion
本音|true feelings|the unsaid,relationships,trust,courage
根回し|behind-the-scenes lobbying
空気|the mood in the room
忘年会|year-end parties
名刺|business cards
稟議|approval paperwork
ハンコ|personal seals
FAX|fax machines
終身雇用|lifetime employment
年功序列|seniority systems
飲み会|after-work drinks
タイムカード|time cards
スマホ|smartphones|dependence,an extension of you,notifications,distraction
データ|data|collection,use,privacy,value
バグ|software bugs|causes,chain reactions,discovery,reproducibility
アルゴリズム|algorithms
AI|AI|judgment,substitution,learning,trust
SNS|social media|connection,fatigue,approval,self-presentation
パスワード|passwords|forgetting,leaks,management,hassle
通知|notifications|interruptions,dependence,replies,priorities
検索履歴|search history|privacy,desire,embarrassment,traces
サブスク|subscriptions|unused services,piling up,cancellation,value
クラウド|the cloud
キャッシュ|cached data
Cookie|cookies
ダークモード|dark mode
既読|read receipts
通話履歴|call history
ストーリー|social media stories
バズり|going viral|chance,short shelf life,attention,fear
炎上|online outrage|context,speed,harm,de-escalation
スクショ|screenshots
エゴサ|searching your own name|anxiety,approval,dependence,better left unseen
ブロック|blocking people|cutting ties,self-protection,regret,decisions
フォロバ|follow-backs
鍵アカ|private accounts
ツイ消し|deleted posts
宇宙人|aliens|other cultures,values,communication,the unknown
ゴミ|trash|value,sorting,renewal,letting go
おばあちゃん|grandmas
国境|borders|division,movement,identity,concepts
伝説|legends
都市伝説|urban legends|wanting to believe,spreading,truth,fear
妖精|fairies
第六感|the sixth sense
呪い|curses
奇跡|miracles
ジンクス|superstitions
予言|prophecies
タイムマシン|time machines|regret,second chances,future knowledge,risk
UFO|UFOs
幽霊|ghosts|unfinished business,evidence,fear,the invisible
龍|dragons
鬼|ogres
カッパ|river spirits
ツチノコ|mythical snakes
座敷わらし|house spirits
ネッシー|the Loch Ness monster
ビッグフット|Bigfoot
スライム|slime monsters
異世界|parallel worlds|escape,another self,a fresh start,rules
転生|reincarnation
魔王|demon lords
太陽|the sun|energy,equality,blessings,overwhelming power
音楽|music|emotion,memory,sharing,beyond language
デザイン|design|function,beauty,communication,the subconscious
失敗|failure|lessons,shame,what comes next,hiding
言葉|words|misunderstanding,weight,choice,lasting impact
図書館|libraries|quiet,knowledge,free access,equality
廃墟|ruins|the past,time,renewal,beauty
屋上|rooftops
地下室|basements
迷路|mazes
鏡|mirrors|self-image,distortion,comparison,honesty
影|shadows|presence,shape,light,following you
地図|maps
地平線|the horizon
電柱|utility poles
マンホール|manholes
踏切|railroad crossings
信号機|traffic lights
自販機|vending machines
公衆電話|payphones
シャッター街|abandoned shopping streets
コンビニ|convenience stores|open all night,convenience,loneliness,equality
深夜バス|overnight buses
始発|the first train
終電|the last train|time limits,goodbyes,urgency,being alone
銭湯|public bathhouses|openness,a third place,local community,disappearing spaces
おじさん|middle-aged men|generation gaps,nostalgia,power,resisting change
ギャル|fashion rebels|self-expression,friendship,energy,misunderstanding
オタク|superfans|depth,passion,details,community
インフルエンサー|influencers|influence,self-presentation,dependence,credibility
ニート|unemployment|time,freedom,society,the next step
ひきこもり|social withdrawal
陰キャ|introverts
陽キャ|extroverts
チャラ男|playboys
サラリーマン|office workers|conformity,stability,burnout,the group
フリーター|part-time workers
元カレ|ex-boyfriends
元カノ|ex-girlfriends
義母|mothers-in-law
上司|bosses|power,relationships,evaluation,distance
クレーマー|chronic complainers|venting,expectations,listening,improvement
ふともも|thighs
くるぶし|ankles
親知らず|wisdom teeth
盲腸|appendixes
扁桃腺|tonsils
たぬき|raccoon dogs
ハムスター|hamsters
ぬいぐるみ|stuffed animals
ランドセル|school backpacks
給食|school lunches
プリント|handouts
連絡帳|school communication books
通知表|report cards
赤点|failing grades
授業参観|classroom visits
PTA|parent-teacher associations
町内会|neighborhood associations
回覧板|community notices
ゴキブリ|cockroaches
ムカデ|centipedes
カメムシ|stink bugs
ナメクジ|slugs
ヤモリ|geckos
蚊|mosquitoes
`

// {noun} marks where the object belongs in an English prompt.
const verbRows = `
売る|Sell {noun}|value,demand,price,trust
民主化する|Democratize {noun}|participation,equality,decentralization,power
サブスク化する|Offer {noun} as a subscription|continuity,relationships,flat fees,habits
ゲーム化する|Gamify {noun}|motivation,rewards,competition,consistency
可視化する|Visualize {noun}|awareness,transparency,sharing,measurement
定量化する|Quantify {noun}|criteria,comparison,objectivity,numbers
最適化する|Optimize {noun}|efficiency,waste,improvement,breathing room
プロ化する|Professionalize {noun}|expertise,quality,price,trust
解体する|Dismantle {noun}|assumptions,reassembly,essence,disruption
リブランドする|Rebrand {noun}|impressions,values,rediscovery,communication
フランチャイズ化する|Franchise {noun}|expansion,standards,systems,delegation
上場させる|Take {noun} public|openness,funding,responsibility,change
ピボットする|Pivot {noun}|a new direction,learning,courage,attachment
マネタイズする|Monetize {noun}|value,payment,timing,methods
スケールさせる|Scale up {noun}|repeatability,systems,standards,expansion
仕組みにする|Build a system around {noun}|repeatability,automation,standards,key-person dependence
広める|Spread {noun}|contagion,empathy,trust,timing
試す|Experiment with {noun}|hypotheses,failure,discovery,starting small
比べる|Compare {noun}|criteria,differences,trade-offs,awareness
逆にする|Reverse {noun}|inversion,surprise,new perspectives,rethinking value
擬人化する|Humanize {noun}|empathy,relationships,identification,personality
サイズを変える|Resize {noun}|scale,audience,uses,surprise
子供向けにする|Adapt {noun} for kids|simplicity,play,safety,an entry point
大人向けにする|Adapt {noun} for adults|depth,complexity,essence,demand
高級化する|Make {noun} a luxury|rarity,experience,details,price
大衆化する|Bring {noun} to everyone|adoption,price,exposure,everyday life
無料にする|Make {noun} free|accessibility,reach,other revenue,trust
有料にする|Charge for {noun}|value,seriousness,commitment,selection
限定にする|Make {noun} exclusive|scarcity,urgency,ownership,feeling chosen
年齢制限する|Age-restrict {noun}|audience,responsibility,reasons,boundaries
匿名にする|Anonymize {noun}|honesty,barriers to entry,responsibility,freedom
実名化する|Attach real names to {noun}|trust,responsibility,deterrence,commitment
透明化する|Make {noun} transparent|trust,pressure,honesty,visibility
暗号化する|Encrypt {noun}|secrets,protection,keys,trust
圧縮する|Compress {noun}|essence,concentration,space,choice
拡張する|Expand {noun}|possibilities,scope,beyond limits,new territory
分解する|Break down {noun}|elements,understanding,structure,minimal units
再構築する|Rebuild {noun}|combinations,reinterpretation,assumptions,creation
リミックスする|Remix {noun}|combinations,reinterpretation,culture,quotation
つなげる|Connect {noun}|bridges,discovery,relationships,serendipity
分ける|Separate {noun}|classification,distribution,distinctions,fairness
集める|Collect {noun}|accumulation,discovery,resonance,value
記録する|Document {noun}|reflection,evidence,accumulation,legacy
守る|Protect {noun}|safety,risk,trust,prevention
教える|Teach {noun}|communication,understanding,growth,relationships
応援する|Support {noun}|relationships,motivation,empathy,consistency
解放する|Liberate {noun}|restrictions,freedom,true nature,potential
見守る|Watch over {noun}|distance,trust,noninterference,care
育てる|Nurture {noun}|time,care,growth,change
出会わせる|Match people through {noun}|connections,timing,discovery,compatibility
手放す|Let go of {noun}|attachment,space,decisions,moving on
振り返る|Reflect on {noun}|learning,regret,gratitude,awareness
贈る|Give {noun} as a gift|relationships,feelings,joy of choosing,timing
届ける|Deliver {noun}|distance,reliability,feelings,the last mile
探す|Find {noun}|purpose,discovery,uncertainty,journeys
競わせる|Make {noun} compete|motivation,comparison,growth,tension
残す|Preserve {noun}|traces,meaning,time,legacy
隠す|Hide {noun}|secrets,surprise,value,protection
代わりにやる|Handle {noun} for someone|substitution,burden,dependence,relief
一緒にやる|Work on {noun} together|cooperation,loneliness,responsibility,fun
任せる|Delegate {noun}|trust,letting others lead,roles,responsibility
測る|Measure {noun}|criteria,change,comparison,awareness
蓄える|Stockpile {noun}|time,building up,the future,reserves
循環させる|Recirculate {noun}|renewal,sustainability,zero waste,connection
AIに任せる|Let AI handle {noun}|substitution,judgment,learning,the human role
自動化する|Automate {noun}|repetition,efficiency,less effort,free time
データ化する|Turn {noun} into data|visibility,analysis,value,collection
アプリにする|Turn {noun} into an app|convenience,consistency,access,anytime
リアルタイム化する|Make {noun} real-time|immediacy,freshness,response,urgency
公開する|Make {noun} public|transparency,feedback,discovery,connection
ドローンで運ぶ|Deliver {noun} by drone|distance,speed,delivery,new routes
物語にする|Tell a story about {noun}|empathy,memory,immersion,emotion
ゲームにする|Turn {noun} into a game|motivation,engagement,achievement,competition
宗教にする|Build a religion around {noun}|devotion,community,belief,meaning
コミュニティにする|Build a community around {noun}|belonging,resonance,connection,self-governance
イベントにする|Turn {noun} into an event|novelty,encounters,memories,limited time
儀式にする|Make {noun} a ritual|habits,meaning,repetition,the sacred
コンテストにする|Build a contest around {noun}|competition,recognition,discovering talent,criteria
マップにする|Map {noun}|the big picture,location,discovery,a bird's-eye view
キャラクター化する|Turn {noun} into a character|identification,familiarity,memory,reach
ドラマにする|Dramatize {noun}|conflict,emotion,change,empathy
アニメにする|Animate {noun}|expression,worldbuilding,emotion,immersion
映画にする|Make a movie about {noun}|experience,memory,emotion,sharing
歌にする|Write a song about {noun}|emotion,beyond words,memory,resonance
ダンスにする|Turn {noun} into a dance|the body,expression,empathy,nonverbal communication
美術館に展示する|Exhibit {noun} as art|value,perspective,questions,context
演劇にする|Stage a play about {noun}|experience,emotion,improvisation,one-time encounters
シェアする|Share {noun}|ownership,surplus,access,trust
禁止する|Ban {noun}|reasons,resistance,alternatives,values
義務化する|Make {noun} mandatory|compulsion,equality,impact,resistance
税金にする|Tax {noun}|redistribution,burden,the public good,resistance
国際化する|Take {noun} global|diversity,translation,cultural differences,reach
逆輸入する|Reimport {noun}|outside perspectives,rediscovering value,culture,branding
世界遺産にする|Make {noun} a World Heritage Site|protection,shared heritage,future generations,tourism
制度にする|Institutionalize {noun}|systems,fairness,sustainability,enforcement
教科書に載せる|Put {noun} in textbooks|awareness,the next generation,legitimacy,rigidity
選挙の争点にする|Make {noun} an election issue|social problems,attention,debate,change
国民の祝日にする|Create a holiday for {noun}|awareness,habits,culture,a reason to rest
制服にする|Turn {noun} into a uniform|unity,belonging,individuality,identification
国技にする|Make {noun} a national sport|pride,culture,tradition,competition
資格制にする|Require certification for {noun}|expertise,trust,barriers,protection
免許制にする|Require a license for {noun}|responsibility,safety,oversight,barriers to entry
擬音化する|Give {noun} a sound|senses,expression,communication,humor
儚くする|Make {noun} fleeting|value,limited time,beauty,afterglow
永久に残す|Keep {noun} forever|meaning,memory,responsibility,permanence
呪う|Curse {noun}|intent,cause and effect,relationships,obsession
崇拝する|Worship {noun}|devotion,values,distance,belief
研究する|Research {noun}|observation,hypotheses,depth,questions
哲学にする|Build a philosophy around {noun}|questions,essence,meaning,no single answer
詩にする|Write poetry about {noun}|space,emotion,words,interpretation
博物館に飾る|Put {noun} in a museum|value,context,preservation,questions
競技にする|Turn {noun} into a sport|rules,fairness,practice,winning and losing
擬態させる|Camouflage {noun}|change,hiding,environment,survival
発酵させる|Ferment {noun}|time,change,complexity,flavor
冷凍保存する|Freeze {noun} for later|pausing time,freshness,the future,reversibility
化石にする|Fossilize {noun}|history,evidence,eternity,discovery
神話にする|Mythologize {noun}|legends,exaggeration,oral tradition,uncertain truth
星座にする|Turn {noun} into a constellation|connections,meaning,imagination,naming
元素にする|Make {noun} an element|essence,building blocks,permanence,discovery
学名をつける|Give {noun} a scientific name|definition,classification,formal recognition,records
天気予報に使う|Use {noun} to predict the weather|prediction,daily life,decisions,getting it wrong
煮る|Boil {noun}|softening,time,patience,change
焼く|Roast {noun}|fire,surfaces,aroma,speed
炒める|Stir-fry {noun}|speed,freshness,texture,heat
蒸す|Steam {noun}|ingredients,moisture,gentleness,sealing in
すりおろす|Grate {noun}|fine pieces,fibers,transformation,essence
叩く|Pound {noun}|impact,softening,release,transformation
干す|Dry {noun}|moisture,concentration,preservation,time
ほぐす|Loosen up {noun}|clumps,untangling,restoration,care
漬ける|Pickle {noun}|time,absorption,change,waiting
和える|Mix {noun}|blending,integration,harmony,the whole
添える|Add {noun} as a garnish|supporting roles,enhancement,subtlety,necessity
盛り付ける|Plate {noun}|appearance,first impressions,presentation,value
解凍する|Defrost {noun}|restoration,time,change,returning to normal
上司に怒鳴る|Yell at your boss about {noun}|impulse,regret,burned bridges,fearlessness
深夜に泣く|Cry at midnight about {noun}|being alone,release,the unsaid,tomorrow
布団に包まる|Hide under a blanket with {noun}|escape,comfort,pausing time,limits
現実逃避する|Escape reality through {noun}|limits,a pause,coming back,necessity
全部忘れる|Forget all about {noun}|a reset,release,the cost,a fresh start
なかったことにする|Pretend {noun} never happened|convenience,memory,relationships,guilt
見なかったふりをする|Turn a blind eye to {noun}|having seen,avoiding involvement,complicity,exhaustion
他人のせいにする|Blame someone else for {noun}|self-defense,ease,damaged relationships,relatability
課金する|Spend money on {noun}|solutions,immediacy,regret,a rabbit hole
推しに貢ぐ|Splurge on {noun} for your idol|love,economics,happiness,no regrets
積む|Let {noun} pile up|unread,guilt,someday,growing piles
溶かす|Melt {noun}|transformation,blurred boundaries,blending,no going back
フォロワーに聞く|Ask your followers about {noun}|dependence,outsourcing,approval,diverse answers
とりあえず寝る|Sleep on {noun}|solutions,a reset,mornings,a superpower
走って逃げる|Run away from {noun}|instinct,speed,consequences,relief
土に埋める|Bury {noun}|hiding,returning to nature,forgetting,digging up later
`

function parseRows(rows: string) {
  return Object.fromEntries(rows.trim().split('\n').map(row => {
    const [key, word, hints] = row.split('|')
    return [key, { word, hints: hints ? hints.split(',') : [] }]
  }))
}

const nounTranslations = parseRows(nounRows)
const verbTranslations = parseRows(verbRows)

export const englishWords = {
  nouns: nouns.map(word => nounTranslations[word].word),
  // Slots show the action; the full result places the noun inside the template.
  verbs: verbs.map(word => verbTranslations[word].word.replace('{noun}', '…')),
  nounHints: Object.fromEntries(nouns.map(word => [nounTranslations[word].word, nounTranslations[word].hints])),
  verbHints: Object.fromEntries(verbs.map(word => [verbTranslations[word].word.replace('{noun}', '…'), verbTranslations[word].hints])),
}

export function englishPrompt(nounIndex: number, verbIndex: number) {
  return verbTranslations[verbs[verbIndex]].word.replace('{noun}', englishWords.nouns[nounIndex])
}
