'use strict';
/* main.js 目錄（順序不可任意調換，後段會擴充前段的函式）
 *  1. 主程式
 *  2. 職業系統
 *  3. 多房間與自主作息
 *  4. 灰階分層紙娃娃
 *  5. 多組住家
 *  6. 背景音樂與音效
 */

/* ═══════════ 1. 主程式 ═══════════ */
const KEY='chibi_pet_sim_v3', OLD_KEY='chibi_pet_sim_v2';
const SWATCH=['#334155','#64748b','#f8fafc','#f472b6','#fb7185','#f48c7a','#fb923c','#facc15','#4ade80','#38bdf8','#818cf8','#a855f7','#78350f','#fde68a','#6d3b47'];
const SKINS=['#ffe5d9','#ffd6ba','#f5cbb7','#e0ac69','#a9714b'];
const TRAIT_GROUPS={'性格':['開朗','內向','冷淡','溫柔','傲嬌','慵懶','認真','好奇','活潑'],'社交':['主動','被動','怕生','健談','獨處','依賴','保護欲','競爭型'],'情緒傾向':['容易害羞','容易生氣','情緒穩定']};
const TRAITS=Object.values(TRAIT_GROUPS).flat();
const LABELS=['陌生人','認識','普通朋友','摯友','青梅竹馬','單戀','曖昧','戀人','宿敵','競爭對手','亦敵亦友','親人','主僕','師徒'];
const DEF_LINES={
'開朗':['今天也要好好度過！','嗨～要不要一起玩？'],'內向':['……在這裡待著很安心。','可以安靜地待一下嗎？'],
'冷淡':['有什麼事嗎？','……隨便你。'],'溫柔':['辛苦了，記得休息喔。','你今天還好嗎？'],
'傲嬌':['我才沒有在等你。','哼，只是剛好經過。'],'慵懶':['再睡五分鐘……','好想在沙發上融化……'],
'活潑':['我們去那邊探險吧！','靜不下來啦～'],'好奇':['那個東西是什麼？','剛剛好像有聲音耶！'],
'認真':['今天的事今天做完。','按部就班最安心。'],'主動':['我來找你了！','一起做點什麼吧。'],
'被動':['……你決定就好。','我在這裡等著。'],'怕生':['哇……別突然靠太近。','有點緊張……'],
'健談':['你知道嗎，剛剛超有趣！','來聊天嘛～'],'容易害羞':['你、你幹嘛一直看我……','臉好燙。'],
'容易生氣':['喂！很吵耶！','別惹我喔。'],'情緒穩定':['沒關係，慢慢來。','一切都很好。']};
/* {name} 會換成對方名字 */
const DEF_SITU={
'睡覺':['呼……呼……','嗯……好軟……'],'閱讀':['這一頁很有趣。','再看一章就好。'],'坐下':['呼，坐一下。'],
'陌生人':['那個……你好，我是新來的。','請、請多指教。'],'認識':['{name}，又碰面了。'],
'普通朋友':['{name}，最近如何？'],'摯友':['{name}！我正想找你。'],'青梅竹馬':['{name}，你從小到大都沒變耶。'],
'單戀':['{name}……沒、沒事。','剛剛才沒有在看{name}。'],'曖昧':['{name}，等一下有空嗎？'],'戀人':['{name}，待在我旁邊。','好想你喔，{name}。'],
'宿敵':['又是你，{name}。','今天我可不會讓你！'],'競爭對手':['{name}，來比一場吧。'],'亦敵亦友':['哼，{name}，勉強陪你一下。'],
'親人':['{name}，記得吃飯喔。'],'主僕':['{name}，有什麼吩咐嗎？'],'師徒':['{name}，今天要練習什麼？'],
'爭執':['{name}，你太過分了！','我不想理你了。'],'冷戰':['……剛才的事，我還記得。','{name}，我們需要談談。'],
'再見面':['{name}，今天又見到你了。']};
const PARTS={
headShape:['身體','頭部','skin',{round:'圓臉',oval:'鵝蛋臉',square:'方圓臉'}],
humanEar:['身體','耳朵','skin',{human:'一般耳',elf:'精靈耳',none:'無'}],
throat:['身體','脖子','skin',{normal:'標準',thin:'纖細',thick:'結實'}],
torso:['身體','軀幹','skin',{normal:'標準',slim:'纖細',round:'圓潤'}],
armL:['身體','左手臂(畫面左)','skin',{normal:'標準',thin:'纖細',thick:'結實'}],
armR:['身體','右手臂(畫面右)','skin',{normal:'標準',thin:'纖細',thick:'結實'}],
handL:['身體','左手掌','skin',{none:'無',round:'圓手',mitten:'拇指手',paw:'肉球'}],
handR:['身體','右手掌','skin',{none:'無',round:'圓手',mitten:'拇指手',paw:'肉球'}],
legL:['身體','左腿','skin',{normal:'標準',thin:'纖細',thick:'結實'}],
legR:['身體','右腿','skin',{normal:'標準',thin:'纖細',thick:'結實'}],
footL:['身體','左腳掌','skin',{none:'無',round:'圓腳',small:'小腳',paw:'肉球'}],
footR:['身體','右腳掌','skin',{none:'無',round:'圓腳',small:'小腳',paw:'肉球'}],
bangs:['髮型','瀏海','hairColor',{airy:'空氣瀏海',part:'中分',blunt:'齊瀏海',side:'斜分',fluffy:'蓬鬆短瀏海',none:'露額頭'}],
side:['髮型','鬢髮','hairColor',{none:'無',short:'短鬢髮',long:'長鬢髮',curl:'捲鬢髮'}],
back:['髮型','後髮','hairColor',{short:'短髮',bob:'鮑伯',long:'長直髮',wave:'波浪長髮'}],
tie:['髮型','束髮','hairColor',{none:'不束',twin:'雙馬尾',pony:'高馬尾',bun:'丸子頭',low:'低馬尾'}],
braid:['髮型','編髮','hairColor',{none:'無',one:'側編髮',two:'雙辮子',crown:'編髮髮箍'}],
hairShine:['髮型','高光','shineColor',{none:'無',ring:'天使光環',arc:'弧形高光',dots:'點狀高光'}],
ahoge:['髮型','呆毛','hairColor',{none:'無',one:'單根',two:'雙葉',heart:'愛心'}],
eyeShape:['臉部','眼型','eyeColor',{round:'圓眼',oval:'杏眼',sharp:'鳳眼',droop:'下垂眼'}],
pupil:['臉部','瞳孔','eyeColor',{none:'無',dot:'圓瞳',star:'星星',heart:'愛心',slit:'豎瞳'}],
expr:['臉部','嘴巴',null,{smile:'微笑',happy:'開心',shy:'害羞',sleepy:'想睡',cool:'冷酷',surprised:'驚訝',pout:'嘟嘴'}],
brow:['臉部','眉型',null,{soft:'自然眉',up:'上揚眉',down:'八字眉',flat:'平眉'}],
mark:['臉部','臉部裝飾',null,{none:'無',blush:'腮紅',freckle:'雀斑',mole:'淚痣',bandaid:'OK繃'}],
skin:['身體','膚色','skin',{'#ffe5d9':'白皙','#ffd6ba':'粉嫩','#f5cbb7':'自然','#e0ac69':'小麥','#a9714b':'深棕'}],
top:['服裝','上衣','topColor',{shirt:'襯衫',none:'不穿',sweater:'毛衣',sailor:'水手服',tee:'T恤'}],
bottom:['服裝','下裝','bottomColor',{skirt:'裙子',none:'不穿',pants:'長褲',shorts:'短褲'}],
dress:['服裝','洋裝(蓋過上下裝)','dressColor',{none:'不穿',school:'學院洋裝',gothic:'哥德禮服',apron:'圍裙洋裝'}],
coat:['服裝','外套','coatColor',{none:'無',jacket:'運動外套',cape:'披風',cardigan:'開襟衫'}],
shoes:['服裝','鞋子','shoeColor',{round:'圓頭鞋',none:'赤腳',boots:'靴子',sneaker:'球鞋'}],
neck:['服裝配件','領帶／蝴蝶結','neckColor',{none:'無',tie:'領帶',bow:'蝴蝶結',scarf:'圍巾'}],
belt:['服裝配件','腰帶','beltColor',{none:'無',plain:'皮帶',ribbon:'緞帶'}],
gloves:['服裝配件','手套','gloveColor',{none:'無',short:'短手套',long:'長手套'}],
hat:['服裝配件','帽子','hatColor',{none:'無',beret:'貝雷帽',witch:'魔女帽',cap:'鴨舌帽',crown:'小皇冠'}],
wings:['特殊配件','翅膀','wingColor',{none:'無',angel:'天使翼',devil:'惡魔翼',fairy:'妖精翼'}],
horns:['特殊配件','角','hornColor',{none:'無',devil:'惡魔角',deer:'鹿角'}],
ears:['特殊配件','動物耳朵','hairColor',{none:'無',cat:'貓耳',bunny:'兔耳',fox:'狐耳',dog:'垂耳'}],
tail:['特殊配件','尾巴','hairColor',{none:'無',cat:'貓尾',fox:'狐尾',devil:'惡魔尾'}],
halo:['特殊配件','光環',null,{none:'無',gold:'金色光環',star:'星環'}],
jewel:['服裝配件','飾品','accColor',{none:'無',earring:'耳環',necklace:'項鍊'}],
glasses:['服裝配件','眼鏡','accColor',{none:'無',round:'圓框',square:'方框'}],
orn:['服裝配件','髮飾','accColor',{none:'無',ribbon:'蝴蝶結',flower:'小花',clip:'星星髮夾',phones:'耳機'}]};
const BASE_LOOK={hairShine:'none',shineColor:'#f8fafc',headShape:'round',humanEar:'human',throat:'normal',torso:'normal',armL:'normal',armR:'normal',handL:'round',handR:'round',legL:'normal',legR:'normal',footL:'round',footR:'round',custom:{},bangs:'airy',side:'short',back:'short',tie:'none',braid:'none',ahoge:'none',hairColor:'#f48c7a',eyeShape:'round',pupil:'dot',eyeColor:'#38bdf8',expr:'smile',brow:'soft',mark:'none',skin:'#ffe5d9',top:'shirt',topColor:'#f8fafc',bottom:'skirt',bottomColor:'#818cf8',dress:'none',dressColor:'#6d3b47',coat:'none',coatColor:'#64748b',shoes:'round',shoeColor:'#78350f',neck:'bow',neckColor:'#fb7185',belt:'none',beltColor:'#78350f',gloves:'none',gloveColor:'#f8fafc',hat:'none',hatColor:'#6d3b47',wings:'none',wingColor:'#f8fafc',horns:'none',hornColor:'#facc15',ears:'none',tail:'none',halo:'none',jewel:'none',glasses:'none',orn:'none',accColor:'#fb7185'};
/* ── 對話資料庫：{name}=對方名字，{item}=禮物，{act}=活動。每串以｜分隔 ── */
const DB_NAMES={p:'性格',r:'關係',e:'情緒',b:'行為',s:'社交',ev:'特殊事件',re:'回應'};
const DB_RAW={
p:{
開朗:'今天的天氣……啊，反正每天都差不多！但心情還是不錯！｜嘿嘿，剛剛發生了一件有趣的事，你想聽嗎？｜光是待在這裡就覺得很開心了！｜下一件要做什麼好呢？感覺什麼都很有趣！｜欸欸，你剛剛有看到嗎？那個真的很有意思！｜好！今天也要好好度過！｜笑一笑，事情就會順利起來喔。｜我有個好主意！雖然還沒想清楚。｜這種小事難不倒我們的！｜能看到大家真是太好了。',
內向:'……嗯？沒有，只是在想事情。｜這裡很安靜，挺好的。｜如果可以的話，我想再待一會兒。｜不說話也沒關係吧？這樣也挺舒服的。｜……你在這裡啊。我還以為只有我一個人。｜我不太會說話，不過我有在聽。｜人少的時候比較自在。｜剛剛想說的話……算了。｜慢慢熟起來就好。｜今天想安安靜靜地過。',
冷淡:'有事？｜沒什麼值得特別注意的。｜我只是在這裡休息，不代表我在等誰。｜……隨你喜歡。｜不必特意向我解釋，我沒有那麼在意。｜說重點。｜知道了。｜跟我無關。｜你高興就好。｜……別想太多，我只是順口問問。',
溫柔:'是不是有點累了？要不要休息一下？｜不用勉強自己，慢慢來就好。｜能夠陪你一會兒，我也很高興。｜如果有什麼困擾，隨時都可以告訴我。｜今天也辛苦了，記得好好照顧自己。｜要不要喝點溫的東西？｜沒關係，誰都會有這種時候。｜看到大家好好的，我就安心了。｜天氣轉涼了，多穿一點喔。｜你已經做得很好了。',
傲嬌:'我才不是特意過來的，只是剛好路過。｜……你在看什麼？有什麼好看的？｜哼，這種程度的小事，我當然做得到。｜我只是覺得一個人待著有點無聊而已。｜下次……如果你還想一起的話，也不是不行。｜別誤會，我才沒有擔心你。｜這次是特別的，沒有下次喔！｜多的而已，你要就拿去。｜誰、誰在等你了！｜哼，算你有眼光。',
慵懶:'嗯……再躺一下好了。｜今天也沒有什麼特別想做的事呢。｜移動好麻煩……可以幫我拿過來嗎？｜人生最重要的事情，就是適時休息。｜等我準備好再說吧……大概。｜再睡五分鐘……｜好想在沙發上融化……｜這件事明天的我會處理。｜能坐著就不要站著。｜呼啊……眼皮好重。',
認真:'今天的事情已經安排好了。｜既然決定要做，就應該好好完成。｜稍微休息一下也無妨，但不能忘記正事。｜這樣的結果還不夠理想。｜先確認一下目前的狀況，再決定接下來的行動。｜按部就班最安心。｜約好的時間我會記得。｜細節也不能馬虎。｜今日事今日畢。｜讓我再檢查一次。',
好奇:'那是什麼？我可以看看嗎？｜為什麼會這樣呢？｜這裡是不是還有什麼我沒發現的東西？｜如果換一種方式，會不會有不同的結果？｜我突然想到一個問題……｜剛才好像有什麼聲音耶！｜這個按下去會怎樣？｜窗外那朵雲好奇怪。｜你是怎麼做到的？教我！｜越想越想知道答案。',
活潑:'靜不下來啦～｜我們去那邊探險吧！｜跑起來跑起來！｜耶！房間裡超好玩的！｜坐著太久會生鏽喔！｜我還有好多精力！',
容易害羞:'你、你幹嘛一直看我……｜臉好燙。｜被稱讚的話……我會不知道怎麼辦。｜剛剛那句當我沒說！｜唔……不要笑我。',
容易生氣:'喂！很吵耶！｜別惹我喔。｜誰把東西亂放的？｜我、我才沒有在氣！｜這種事最讓人火大了。',
情緒穩定:'沒關係，慢慢來就好。｜一切都在掌握之中。｜先深呼吸一下。｜急也沒有用。｜今天也很平穩。'},
r:{
陌生人:'你好，請問有什麼事嗎？｜我們之前見過嗎？｜原來如此，謝謝你告訴我。｜抱歉，我還不太了解你。｜如果沒有其他事情，我就先離開了。｜請問怎麼稱呼？｜你也住在這個房間嗎？｜初次見面，請多指教。｜不好意思，打擾一下。｜今天……天氣不錯呢。',
認識:'{name}，又碰面了。｜上次聊到哪裡了？｜你好像常在這附近。｜最近過得還好嗎，{name}？｜多聊幾次就熟了吧。｜啊，是{name}。',
普通朋友:'今天也在這裡啊。｜要不要一起坐一會兒？｜剛好遇到你了，真巧。｜這件事我第一個想到的人就是你。｜下次有機會再一起做吧。｜{name}，最近如何？｜你推薦的那個還不錯喔。｜有空的話聊一下？｜看到你就想起一件事。｜今天也請多指教。',
摯友:'在你面前，我好像不需要特別顧慮什麼。｜這種事情果然還是只有你能理解。｜喂，你又在想什麼奇怪的事情了？｜我們之間還需要客氣嗎？｜就算什麼都不做，待在一起也很舒服。｜{name}！我正想找你。｜你一個表情我就懂了。｜有你在真好。｜老實說吧，發生什麼事了？｜借我靠一下。',
青梅竹馬:'你還是跟以前一樣呢。｜我就知道你會這麼做。｜這件事不用你說，我也猜得到。｜還記得以前我們也做過類似的事嗎？｜有時候真的覺得，你一點都沒變。｜{name}，你小時候的糗事我可都記得。｜老樣子就好。｜認識這麼久，你騙不了我。｜那時候的約定，你還記得嗎？｜跟你在一起就像回到以前。',
單戀:'啊，你來了……我、我剛好也在這裡。｜其實只是想找你說說話而已。｜你今天看起來心情不錯呢。｜如果能再多待一會兒就好了。｜……你會不會也偶爾想到我呢？｜{name}……沒、沒事。｜剛剛才沒有在看你。｜這個……剛好多一份，給你。｜能被你叫到名字，就很開心了。｜你喜歡什麼樣的……算了。',
被單戀:'怎麼了？今天好像特別常來找我。｜你是不是有什麼事情想說？｜最近似乎經常碰到你呢。｜有什麼需要幫忙的嗎？｜{name}，你臉有點紅，沒事吧？｜你人真好，總是記得我。｜剛剛是在找我嗎？',
曖昧:'{name}，等一下有空嗎？｜你剛剛……是在看我嗎？｜再坐近一點也沒關係。｜跟別人在一起的時候，我也會想到你。｜今天的你，有點讓人在意。｜如果我說想見你，你會怎麼回？｜手借我一下……開玩笑的。',
戀人:'今天也想和你待在一起。｜過來一點，這樣就好了。｜剛才一直在想你。｜有你在身邊，總覺得時間過得特別快。｜今天想做什麼？只要能和你一起就好。｜……嗯？沒有，只是想看看你。｜{name}，待在我旁邊。｜好想你喔。｜抱一下再走。｜最喜歡你了。',
宿敵:'哼，怎麼又是你？｜別以為這次就算你贏了。｜下次我可不會手下留情。｜你倒是挺有精神的嘛。｜……至少，你還算是個值得認真的對手。｜{name}，今天我可不會讓你！｜看到你就提不起好心情。｜少擋路。｜你也只有現在能得意了。｜我們的帳還沒算完。',
競爭對手:'{name}，來比一場吧。｜你進步了嘛，不過我也是。｜這次看誰先完成！｜輸給你一次，我記住了。｜沒有你的話，還真有點無聊。',
亦敵亦友:'哼，勉強陪你一下。｜只有你能讓我認真起來。｜吵歸吵，有事還是可以找我。｜你欠我一次，{name}。｜別誤會，我可沒把你當朋友……大概。',
親人:'你今天過得怎麼樣？｜別忘了好好照顧自己。｜有什麼事情就說，不用客氣。｜看到你沒事就放心了。｜又在忙什麼？記得適時休息。｜{name}，記得吃飯喔。｜房間有整理嗎？｜我幫你留了一份點心。｜累了就回來。｜一家人嘛。',
僕人:'請問有什麼吩咐？｜交給我處理就好。｜如果您有其他需求，也請隨時告訴我。｜今天也請讓我陪伴在您身邊。｜{name}大人，茶準備好了。｜這種事不必勞煩您。',
主人:'辛苦了，先休息一下吧。｜這件事就交給你了。｜今天也多虧有你。｜不用每件事情都親力親為，偶爾也放鬆一下吧。｜{name}，過來一下。｜有你打理，我很放心。',
師父:'這次做得不錯，繼續保持。｜別急著求快，先把基礎做好。｜遇到問題就提出來，不必自己硬撐。｜看來你已經逐漸掌握訣竅了。｜{name}，今天要練習的內容記得嗎？｜失敗也是練習的一部分。',
徒弟:'我還有很多地方需要學習。｜這個問題可以再請教您嗎？｜我會努力做到更好。｜下次一定不會再犯同樣的錯誤！｜師父，請看看我的成果！｜剛剛那招可以再示範一次嗎？'},
e:{
開心:'今天心情真好！｜嘿嘿，真是令人愉快的一天。｜剛剛那件事讓我忍不住想再笑一次。｜如果每天都這麼順利就好了。｜忍不住想哼歌～｜現在做什麼都很順！｜好像整個人輕飄飄的。｜這份好心情分你一半。｜嘿嘿嘿。｜太棒了！',
難過:'……今天好像有點提不起勁。｜沒什麼，只是想一個人待一會兒。｜明明沒發生什麼特別的事，卻覺得有點失落。｜希望明天能稍微好一點。｜心裡悶悶的。｜唉……｜現在笑不太出來。｜讓我緩一緩。｜如果剛剛不是那樣就好了。｜抱著抱枕好了。',
生氣:'……你最好給我一個合理的解釋。｜我現在不太想說話。｜真是令人火大。｜哼，我才不會這麼輕易原諒你。｜別跟我講話。｜氣死我了！｜我需要冷靜一下。｜這次真的過分了。｜哼！｜離我遠一點。',
害羞:'你、你突然靠這麼近做什麼？｜沒什麼！真的沒什麼！｜……別一直盯著我看。｜這種事情，不要隨便說出口啊。｜唔……好想躲起來。｜心跳好快。｜不、不要突然稱讚我。｜臉好熱……｜我先看別的地方。｜這樣很犯規耶。',
緊張:'等一下……我還沒準備好。｜總覺得有點不安。｜應該不會出什麼問題吧？｜呼……先冷靜下來。｜手心在冒汗。｜要、要怎麼回答才好？｜深呼吸，深呼吸。｜剛剛是不是說錯話了？｜心裡七上八下的。｜讓我想一下！',
無聊:'好無聊啊……有沒有什麼事情可以做？｜今天似乎特別漫長。｜有人願意陪我說說話嗎？｜再這樣下去，我可能真的要睡著了。｜天花板的花紋都數完了。｜時鐘是不是壞了？｜找點樂子吧。｜唉，好閒。｜要是有人來找我就好了。｜發呆也發膩了。',
驚訝:'咦？！｜等等，這是怎麼回事？｜我完全沒想到會變成這樣。｜原來還有這種事！｜哇！嚇我一跳！｜真的假的？｜什麼時候的事？｜我是不是看錯了？｜太突然了吧！｜欸欸欸？',
疲倦:'今天有點累了……｜讓我休息一下就好。｜現在只想找個舒服的地方坐著。｜明天再處理吧……｜肩膀好重。｜腦袋轉不動了。｜呼啊……｜想早點睡。｜電量快用完了。｜閉一下眼睛就好。'},
b:{
閱讀:'這裡的內容比想像中有趣。｜再看完這一頁就好。｜……嗯？剛才看到哪裡了？｜知識總是不嫌多的。｜原來結局是這樣……｜書籤放哪去了？｜這個角色好像某個人。｜看得入迷了。｜這句話真不錯。｜下一本要看什麼呢？',
睡覺:'……呼……｜再……睡一下……｜嗯……不要吵……｜……晚安。｜呼嚕……｜點心……別跑……｜嗯嗯……｜好軟……｜……五分鐘……｜……（翻身）',
發呆:'……｜突然想到一些事情。｜如果能一直這麼悠閒就好了。｜時間過得真慢啊。｜剛剛在想什麼來著？｜晚餐吃什麼好呢。｜雲朵的形狀好像麵包。｜放空中。｜嗯……｜什麼都不想也不錯。',
整理:'這個應該放在這裡。｜東西還是整齊一點比較好。｜嗯，這樣看起來舒服多了。｜還有什麼地方需要整理呢？｜找到以前的東西了！｜灰塵比想像中多。｜分類一下好了。｜這個要丟嗎……還是留著吧。｜擦得亮晶晶。｜整理完心情也清爽了。',
休息:'偶爾什麼都不做也不錯。｜這個位置挺舒服的。｜終於能好好休息一下了。｜現在這樣就很好。｜坐下來就不想起來了。｜呼，喘口氣。｜抱枕借我一下。｜腳好放鬆。｜來杯茶就完美了。｜悠閒悠閒。',
探索:'這裡之前有來過嗎？｜說不定會發現什麼有趣的東西。｜讓我看看附近還有什麼。｜這個地方還挺有意思的。｜沙發底下好像有東西！｜房間冒險開始！｜這邊沒看過呢。｜要畫一張地圖才行。｜有寶物嗎？｜再往那邊看看。',
玩耍:'哈哈！再來一次！｜這個比想像中有趣！｜要不要一起玩？｜等等，剛才那次不算！｜看我的！｜差一點點！｜我快破紀錄了。｜好玩到停不下來。｜換你了！｜哇，翻車了。',
觀察:'……{name}在做什麼呢？｜{name}看起來和平常不太一樣。｜還挺有意思的。｜嗯，我記住了。｜先別打擾好了。｜原來{name}有這種習慣。｜偷偷看一下。｜表情好認真。｜要不要過去呢……｜觀察紀錄加一筆。',
工作:'先把這部分完成吧。｜還有一些事情需要處理。｜集中精神，不能分心。｜終於完成了！｜再一點就好。｜這裡要改一下。｜進度比預期快。｜筆跑去哪了？｜做完就去休息。｜專心專心。',
尋找同伴:'剛才好像還在這裡……｜不知道{name}現在在哪裡？｜明明剛才還看見了。｜去其他地方找找好了。｜{name}～？｜是躲起來了嗎？｜找到了要嚇一跳嗎……｜沒看到人呢。｜再找一下。｜有點想見{name}了。'},
s:{
主動:'嘿！要不要一起做點什麼？｜我剛好想找人聊天呢！｜你在做什麼？我可以加入嗎？｜來都來了，不如一起待一會兒吧！｜走嘛走嘛！｜{name}，我來找你了！',
被動:'嗯？你找我嗎？｜如果你不介意的話，我可以陪你。｜我沒有特別想做的事，你決定就好。｜……這樣也可以。｜我都可以喔。｜你先說吧。',
怕生:'那、那個……你好。｜我可以待在這裡嗎？｜抱歉，我不太擅長和陌生人聊天。｜如果不介意的話……可以一起嗎？｜哇……別突然靠太近。｜有、有點緊張。',
健談:'對了！我還有另一件事情想告訴你！｜等等，我還沒說完呢！｜今天發生的事情可多了！｜你覺得呢？我想聽聽你的想法。｜說到這個，我又想起來了！｜你知道嗎，剛剛超有趣！',
獨處:'一個人待著也挺好的。｜我想暫時安靜一下。｜不用特別陪我，去做自己的事吧。｜有時候獨處也是一種享受。｜我自己來就好。｜給我一點空間。',
依賴:'你要去哪裡？我也想一起。｜可以再陪我一會兒嗎？｜有你在的話，我會比較安心。｜你剛剛是不是離開了一段時間？｜別丟下我嘛。｜{name}在的話就沒問題了。',
保護欲:'小心一點，別受傷了。｜有什麼事情可以交給我。｜你先休息，剩下的我來處理。｜我會注意你的狀況，不用擔心。｜站我後面。｜有人欺負你要說喔。',
競爭型:'這次就來比比看吧！｜你確定自己能贏？｜下一次我一定會做得更好。｜哼，這次只是意外而已。｜比誰先整理完！｜我可不想輸給你。'},
/* 回應對方開口時使用 */
re:{
一般:'嗯，好啊。｜原來是這樣。｜你說，我在聽。｜聽起來不錯。',
開朗:'好呀好呀！｜那就說定了！｜哈哈，真有你的！',內向:'……嗯。｜我、我也這麼覺得。',冷淡:'喔。｜……隨便你。｜知道了。',
溫柔:'嗯，我陪你。｜那你還好嗎？｜不用急，慢慢說。',傲嬌:'怎、怎麼突然這樣……我又沒有說不行。｜……真是拿你沒辦法。｜哼，只陪你一下喔。',
慵懶:'可以坐著做嗎……｜嗯……晚點再說。',好奇:'真的嗎？然後呢？｜為什麼？快告訴我！',健談:'我跟你說，我也是！｜說到這個……',
怕生:'啊、是、是的……｜請、請多指教。',被動:'你決定就好。｜……這樣也可以。',獨處:'讓我自己待一下。',
生氣:'現在別跟我說話。｜……哼。',難過:'抱歉，我沒什麼精神……｜……謝謝你來。',疲倦:'今天有點累……｜讓我先休息一下。',開心:'嘿嘿，當然好！'},
ev:{
沒人互動:'今天好像特別安靜呢。｜有人在嗎？｜大家都在忙什麼呢……',
點擊:'嗯？怎麼了？｜叫我嗎？｜有什麼事？',
連續點擊:'等等、怎麼一直點我？｜好了啦，很癢耶！｜再點我要生氣了喔。',
拖曳:'欸？要帶我去哪裡？｜哇、飛起來了！｜放我下來啦～',
放在一起:'……你怎麼也在這裡？｜啊，{name}。｜這麼近？',
重逢:'好久不見，最近過得怎麼樣？｜{name}！好久沒看到你了。',
冷落:'最近似乎很少有機會見到你呢。｜{name}最近是不是在忙？',
好感提升:'最近和你相處的時間變多了呢。｜跟{name}在一起還不錯。',
關係改變:'總覺得我們之間好像有些不一樣了。｜{name}，我們是不是變熟了？',
成為戀人:'以後也請多多指教了。｜從今天起，請多關照。',
爭執:'……現在還不太想跟你說話。｜{name}，你太過分了！｜我不想理你了。',
和好:'之前的事情，就讓它過去吧。｜剛剛是我語氣太重了。',
送禮回憶:'對了，你之前送我的{item}，我還留著喔。｜看到{item}就想起你送我的時候。',
共同回憶:'上次{act}很開心，下次再約吧。｜{name}，還記得上次{act}嗎？'}};
const DB=Object.fromEntries(Object.entries(DB_RAW).map(([c,o])=>[c,Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.split('｜')]))]));
const SOCIAL_TRAITS=['主動','被動','怕生','健談','獨處','依賴','保護欲','競爭型'];
const MOODS={開心:'😊',難過:'😢',生氣:'💢',害羞:'😳',緊張:'😰',無聊:'🥱',驚訝:'❗',疲倦:'😪'};
const BEHAVIOR={read:'閱讀',sleep:'睡覺',idle:'發呆',organize:'整理',sit:'休息',explore:'探索',play:'玩耍',observe:'觀察',work:'工作',seek:'尋找同伴'};
/* 補足每個標籤至少 10 句 */
const MORE={
p:{活潑:'比起坐著，我更想動一動！｜看我轉一圈！｜快快快，跟上來！｜今天也元氣滿滿！',容易害羞:'不、不用特別注意我。｜突然被叫到，嚇了一跳……｜這樣說很難為情耶。｜我、我只是路過。｜讓我躲一下。',容易生氣:'就不能安靜一點嗎？｜又來了！｜我數到三喔。｜現在心情不太好。｜算了，懶得計較……才怪！',情緒穩定:'慌也解決不了問題。｜先坐下來想想。｜這樣就很好。｜有我在，別擔心。｜一步一步來。'},
r:{認識:'今天也來這裡啊。｜{name}，要坐嗎？｜比第一次見面自在多了。｜原來你喜歡這裡。',被單戀:'你今天也很有精神呢。｜怎麼一直看著我？｜{name}，想聊什麼嗎？',曖昧:'剛好想到你，你就出現了。｜{name}，你今天很好看。｜再聊一下嘛。',競爭對手:'別鬆懈，我很快就追上你。｜這次算平手吧。｜{name}，要不要再挑戰一次？｜有你在，我才有幹勁。｜下回見真章。',亦敵亦友:'你沒事吧？我只是順便問。｜今天休戰。｜{name}，你也只有這點可取。｜吵架歸吵架，點心分你。｜換別人我才不理。',僕人:'需要我幫您拿嗎？｜您今天氣色很好。｜請盡管交給我。｜我隨時待命。',主人:'今天不用那麼拘謹。｜{name}，陪我坐一會兒。｜做得很好。｜有沒有想要的東西？',師父:'姿勢放輕鬆一點。｜進步要看長久。｜今天就練到這裡吧。｜我很期待你的表現。',徒弟:'師父辛苦了！｜我昨天有偷偷練習。｜請多指點。｜{name}師父，您看這樣對嗎？'},
s:{主動:'這邊這邊！一起來！｜今天換我約你！｜有空嗎？陪我一下！｜不要一個人悶著嘛。',被動:'我等你決定。｜有需要再叫我。｜嗯，我聽你的。｜你想的話就一起吧。',怕生:'我、我先坐旁邊就好。｜對不起，我講話很小聲……｜你先請。｜那個……可以叫你{name}嗎？',健談:'然後啊然後啊——｜這個故事有點長喔。｜你有沒有聽我說？｜聊到忘記時間了！',獨處:'等一下再聊好嗎？｜安靜的角落最棒了。｜我在這裡就好。｜今天想自己待著。',依賴:'等等我嘛。｜你不在的時候好安靜。｜幫我一下好不好？｜待在{name}旁邊最安心。',保護欲:'天氣涼，別感冒了。｜走路看路喔。｜累了就靠著我。｜交給我，你別動。',競爭型:'第一名一定是我。｜敢不敢打賭？｜我又進步了喔。｜贏了要請客！'}};
for(const c in MORE)for(const k in MORE[c])DB[c][k].push(...MORE[c][k].split('｜'));
DB.re.一般=['原來是這樣。','嗯，我在聽。','是喔？','這樣啊。','嗯嗯。','聽起來很不錯。','我懂。','然後呢？'];
/* 各部位在畫布上的範圍 [x,y,寬,高]；建議上傳尺寸 = 寬高 × 8 px */
const BOX={headShape:[20,16,60,58],humanEar:[12,38,76,28],throat:[40,62,20,16],torso:[32,68,36,32],armL:[20,70,24,32],armR:[56,70,24,32],handL:[20,86,16,16],handR:[64,86,16,16],legL:[34,96,18,26],legR:[48,96,18,26],footL:[34,112,18,14],footR:[48,112,18,14],
bangs:[11.25,10.625,77.5,56.25],hairShine:[22,10,56,36],side:[12.5,25.75,75,62.5],back:[-9.375,5.75,118.75,112.5],tie:[0,-2,100,112],braid:[-9.375,5.75,118.75,112.5],ahoge:[28,-10,44,30],eyeShape:[28,40,44,20],pupil:[28,42,44,18],expr:[38,54,24,14],brow:[30,34,40,12],mark:[24,48,52,20],
top:[28,68,44,28],bottom:[30,88,40,32],dress:[22,68,56,44],coat:[20,68,60,40],shoes:[30,108,40,18],neck:[36,68,28,28],belt:[34,82,32,16],gloves:[18,76,64,26],hat:[12,-14,76,46],wings:[0,50,100,54],horns:[14,-12,72,40],ears:[8,-12,84,64],tail:[52,66,48,48],halo:[24,-12,52,18],jewel:[18,52,64,34],glasses:[17.5,37.5,65,25],orn:[0,-14,100,100]};
/* 舊尺寸：之前上傳的圖片仍照原本範圍顯示 */
const OLD_BOX={bangs:[20,10,60,40],side:[14,26,72,62],back:[10,8,80,108],braid:[12,12,76,82],orn:[16,10,68,52],glasses:[26,38,48,24]};
const IMG={};
/* 整組表情：依心情自動切換 */
const FACES={開心:{expr:'happy',brow:'soft',mark:'blush'},難過:{expr:'pout',brow:'down',eyeShape:'droop'},生氣:{expr:'pout',brow:'up',eyeShape:'sharp'},害羞:{expr:'shy',brow:'down',mark:'blush',eyeShape:'oval'},緊張:{expr:'pout',brow:'down',eyeShape:'wide'},無聊:{expr:'cool',brow:'flat',eyeShape:'half'},驚訝:{expr:'surprised',brow:'soft',eyeShape:'wide'},疲倦:{expr:'sleepy',brow:'flat'}};
for(const m in FACES)BOX['face_'+m]=[22,28,56,44];
const DEF_BOX={...BOX};
const sizeOf=k=>[BOX[k][2]*8,BOX[k][3]*8];
function doll(l,guide,mood,wave){
 l={...BASE_LOOK,...l};
 let face='';const wv=[];
 if(guide?.startsWith('face_'))mood=guide.slice(5);
 if(FACES[mood]&&(guide==='face_'+mood||!l.faceOff?.includes(mood))){
  const custom={...l.custom};delete custom.brow;delete custom.expr;delete custom.mark;
  l={...l,...FACES[mood],custom};if(IMG[custom['face_'+mood]?.img])face='face_'+mood;
 }
 const h=l.hairColor,s=l.skin,o=[];
 const p=(d,f,x='')=>o.push(`<path d="${d}" fill="${f}" ${x}/>`);
 const c=(x,y,r,f,e='')=>o.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`);
 const e=(x,y,a,b,f,q='')=>o.push(`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${q}/>`);
 const r=(x,y,w,H,f,rx=3,q='')=>o.push(`<rect x="${x}" y="${y}" width="${w}" height="${H}" rx="${rx}" fill="${f}" ${q}/>`);
 const line=(d,col,w=2,x='')=>p(d,'none',`stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
 const mir=f=>{f();o.push('<g transform="matrix(-1 0 0 1 100 0)">');f();o.push('</g>')};
 /* 左右成對的手部服裝：右邊在揮手時跟著手臂移動 */
 const arms=(f,left=true,right=true)=>{if(left)f();if(!right)return;const n=o.length;o.push('<g transform="matrix(-1 0 0 1 100 0)">');f();o.push('</g>');if(wave)wv.push(...o.splice(n))};
 const edge='stroke="#0000001f" stroke-width="1"';
 /* 有自訂圖片就用圖片取代內建圖層 */
 const layer0=(k,draw)=>{const u=l.custom?.[k];
  if(u&&IMG[u.img]){const [x,y,w,H]=u.b||(!u.v&&OLD_BOX[k])||DEF_BOX[k],z=u.s/100;o.push(`<image href="${IMG[u.img]}" x="${x+u.dx+w*(1-z)/2}" y="${y+u.dy+H*(1-z)/2}" width="${w*z}" height="${H*z}" preserveAspectRatio="xMidYMid meet"/>`)}else draw?.()};
 const buk=Object.fromEntries(Object.keys(LAYERS).map(k=>[k,[]]));
 const cover=[];
 const layer=(k,draw)=>{if(l.bodyOnly&&!BODY.includes(k))return;if(face&&['eyeShape','pupil','brow','expr','mark'].includes(k))return;const n=o.length;layer0(k,draw);if(wave&&(k==='armR'||k==='handR'))wv.push(...o.splice(n));if(wave&&['torso','dress','top','coat','belt','neck'].includes(k))cover.push(...o.slice(n)); /* 會擋住揮手手臂的身體與服裝（袖子已移到 wv） */const g=['eyeShape','pupil','brow','expr','mark'].includes(k)||k.startsWith('face_')?'face':k==='hairShine'?'shine':LAYERS[k]?k:'base';if(buk[g])buk[g].push(...o.splice(n))};
 if(!l.bodyOnly)e(50,124,23,4,'#0002');
 layer('wings',()=>{
  if(l.wings==='angel')mir(()=>p('M36 76C10 52 0 70 6 88Q12 82 17 90Q22 84 27 92Q32 88 38 92Z',l.wingColor,edge));
  if(l.wings==='devil')mir(()=>p('M36 78C20 54 4 62 3 80Q12 76 16 86Q22 80 26 90L38 90Z',l.wingColor,edge));
  if(l.wings==='fairy')mir(()=>{e(19,72,17,10,l.wingColor,'opacity=".65" transform="rotate(28 19 72)" stroke="#0002"');e(23,91,11,7,l.wingColor,'opacity=".65" stroke="#0002"')})});
 layer('tail',()=>{
  if(l.tail==='cat')line('M60 100C86 108 90 84 80 76',h,6);
  if(l.tail==='fox'){p('M58 98C72 82 96 78 90 98C86 112 68 112 58 98Z',h,edge);p('M90 98Q95 84 84 84Q90 90 84 96Z','#fff')}
  if(l.tail==='devil'){line('M60 102C84 112 90 92 82 82','#4c1d3f',3);p('M82 74L88 84L76 83Z','#4c1d3f')}});
 layer('back',()=>{
  if(l.back==='short')e(50,42,29,28,h);
  if(l.back==='bob')p('M21 40C17 75 30 78 50 76C70 78 83 75 79 40C76 6 24 6 21 40Z',h);
  if(l.back==='long')p('M21 40C18 75 18 96 26 104L74 104C82 96 82 75 79 40C76 6 24 6 21 40Z',h);
  if(l.back==='wave')p('M21 40C12 65 24 72 14 88Q22 90 20 102Q34 112 42 98L58 98Q66 112 80 102Q78 90 86 88C76 72 88 65 79 40C76 6 24 6 21 40Z',h)});
 layer('tie',()=>{
  if(l.tie==='twin')mir(()=>p('M24 30C4 34 2 68 10 84C16 72 26 62 26 42Z',h,edge));
  if(l.tie==='pony')p('M62 18C92 6 100 48 84 76C84 50 78 34 64 32Z',h,edge);
  if(l.tie==='bun')c(50,11,12,h,edge);
  if(l.tie==='low')p('M70 58C90 66 82 96 88 104C70 100 66 80 66 64Z',h,edge)});
 /* 身體：腿 → 腳 → 下裝 → 鞋 → 脖子 → 軀幹 → 手臂 → 手 */
 const W={thin:6,normal:8,thick:11},dress=l.dress!=='none'||l.custom?.dress;
 [['legL',43],['legR',57]].forEach(([k,x])=>layer(k,()=>r(x-W[l[k]]/2,98,W[l[k]],21,s)));
 [['footL',43],['footR',57]].forEach(([k,x])=>layer(k,()=>{if(l[k]==='none')return;e(x,119,l[k]==='small'?4.5:6,l[k]==='small'?3:4,s,edge);if(l[k]==='paw')[-2.5,0,2.5].forEach(d=>c(x+d,120.5,1,'#fda4af'))}));
 if(!dress)layer('bottom',()=>{const k=l.bottomColor;
  if(l.bottom==='skirt')p('M39 90H61L69 106Q50 111 31 106Z',k,edge);
  if(l.bottom==='pants'){p('M39 90H61V100H52L50 98L48 100H39Z',k,edge);[38,52].forEach(x=>r(x,96,10,21,k,2,edge))}
  if(l.bottom==='shorts')p('M39 90H61V106H52L50 98L48 106H39Z',k,edge)});
 layer('shoes',()=>{if(l.shoes==='none')return;[39,53].forEach((x,i)=>{if(l[i?'footR':'footL']==='none')return;
  if(l.shoes==='boots')r(x-1,108,10,14,l.shoeColor,4);
  else{e(x+4,119,6.5,4,l.shoeColor);if(l.shoes==='sneaker')line(`M${x} 121H${x+8}`,'#fff',1.5)}})});
 layer('throat',()=>{const w={thin:7,normal:10,thick:14}[l.throat];r(50-w/2,64,w,10,s,2)});
 layer('torso',()=>p({slim:'M42 70H58L57 96H43Z',normal:'M39 70H61L62 96H38Z',round:'M38 70Q31 84 38 96H62Q69 84 62 70Z'}[l.torso],s,edge));
 layer('armL',()=>line('M38 75L29 92',s,W[l.armL]));
 layer('armR',()=>line('M62 75L71 92',s,W[l.armR]));
 [['handL',28,1],['handR',72,-1]].forEach(([k,x,d])=>layer(k,()=>{if(l[k]==='none')return;c(x,94,5,s,edge);if(l[k]==='mitten')c(x+4*d,92,2.4,s,edge);if(l[k]==='paw')[-2.6,0,2.6].forEach(n=>c(x+n,96,1,'#fda4af'))}));
 layer('gloves',()=>{if(l.gloves==='none')return;arms(()=>{if(l.gloves==='long')line('M34 82L29 92',l.gloveColor,9);c(28,94,5.3,l.gloveColor,edge)},l.handL!=='none',l.handR!=='none')});
 /* 服裝 */
 if(dress)layer('dress',()=>{p('M39 70H61L74 106Q50 112 26 106Z',l.dressColor,edge);
  if(l.dress==='school'){line('M41 72L50 80L59 72','#fef3c7');c(50,84,3,'#facc15')}
  if(l.dress==='gothic'){line('M27 106Q33 100 39 107Q45 101 50 108Q56 101 62 107Q68 100 73 106','#fff',2.4);line('M46 76L54 84M54 76L46 84','#fff',1.5)}
  if(l.dress==='apron'){p('M42 80H58L64 104H36Z','#fff',edge);line('M42 80L40 71M58 80L60 71','#fff')}});
 else layer('top',()=>{if(l.top==='none')return;const k=l.topColor;p('M39 70H61L64 93H36Z',k,edge);arms(()=>line('M38 74L34 82',k,9));
  if(l.top==='shirt')line('M43 71L50 77L57 71M50 77V92','#0003',1.3);
  if(l.top==='sweater')line('M38 89H62M44 71Q50 76 56 71','#fff9',2.5,'stroke-dasharray="3 3"');
  if(l.top==='sailor'){p('M39 70H61L57 82H43Z','#475569');line('M42 79H58','#fff',1.2)}
  if(l.top==='tee')c(50,83,4,'#facc15')});
 layer('coat',()=>{const k=l.coatColor;
  if(l.coat==='jacket'||l.coat==='cardigan'){mir(()=>p('M39 70L47 71L45 96H34Z',k,edge));arms(()=>line('M38 74L30 89',k,9));
   if(l.coat==='cardigan')[80,87].forEach(y=>c(44,y,1.4,'#fff'));else line('M46 72V95M54 72V95','#fff',1.3)}
  if(l.coat==='cape')mir(()=>p('M46 70C34 70 24 82 22 104L36 100L42 80Z',k,edge))});
 layer('belt',()=>{
  if(l.belt==='plain'){r(36,89,28,4,l.beltColor,0);r(47,88,6,6,'#facc15',0)}
  if(l.belt==='ribbon'){line('M36 90H64',l.beltColor,3.5);p('M50 90L43 86V95ZM50 90L57 86V95Z',l.beltColor)}});
 /* 頭 */
 layer('humanEar',()=>{if(l.humanEar==='human')mir(()=>e(24,52,4.5,6,s,edge));if(l.humanEar==='elf')mir(()=>p('M27 46L12 40L26 59Z',s,edge))});
 layer('headShape',()=>{if(l.headShape==='oval')e(50,45,24,27,s,edge);else if(l.headShape==='square')r(24,20,52,50,s,19,edge);else e(50,45,26,25,s,edge)});
 layer('neck',()=>{
  if(l.neck==='tie')p('M47 70H53L51 74L55 88L50 93L45 88L49 74Z',l.neckColor,edge);
  if(l.neck==='bow')p('M50 74L40 69V81ZM50 74L60 69V81Z',l.neckColor,edge);
  if(l.neck==='scarf'){line('M39 70Q50 78 61 70',l.neckColor,7);line('M57 74L61 90',l.neckColor,6)}});
 /* 眼、眉、嘴 */
 const ex=l.expr,closed=(ex==='happy'||ex==='sleepy')&&!l.custom?.eyeShape;
 const ry=ex==='surprised'?7.5:{round:6.8,oval:5.4,sharp:4.6,droop:6,wide:8,half:3.4}[l.eyeShape];
 layer('eyeShape',()=>[39,61].forEach((x,i)=>{const d=i?-1:1;
  if(closed){line(ex==='happy'?`M${x-6} 52Q${x} 45 ${x+6} 52`:`M${x-6} 49Q${x} 54 ${x+6} 49`,'#334155',2.6);return}
  e(x,50,5.6,ry,l.eyeColor);const lid={round:[-1,-1],oval:[0,0],sharp:[1,-3],droop:[-2,2],wide:[-1,-1],half:[1,1]}[l.eyeShape];
  line(`M${x-6*d} ${50-ry+lid[0]}Q${x} ${48-ry} ${x+6*d} ${50-ry+lid[1]}`,'#334155',2)}));
 if(!closed)layer('pupil',()=>l.pupil!=='none'&&[39,61].forEach(x=>{
  if(l.pupil==='dot')c(x,51,2.4,'#1e293b');
  if(l.pupil==='slit')e(x,50,1.3,ry-1,'#1e293b');
  if(l.pupil==='star')p(`M${x} 46L${x+1.3} 49.5L${x+4} 50L${x+1.8} 52L${x+2.6} 55L${x} 53L${x-2.6} 55L${x-1.8} 52L${x-4} 50L${x-1.3} 49.5Z`,'#fff');
  if(l.pupil==='heart')p(`M${x} 55C${x-7} 50 ${x-2} 45 ${x} 49C${x+2} 45 ${x+7} 50 ${x} 55Z`,'#fff');
  c(x-2,47,1.7,'#fff')}));
 layer('brow',()=>{const b={soft:[40,38,40],up:[37,39,42],down:[42,39,37],flat:[39,39,39]}[l.brow];mir(()=>line(`M33 ${b[0]}Q39 ${b[1]-1} 45 ${b[2]}`,'#7c5a52',1.6))});
 layer('expr',()=>{
  if(ex==='surprised')c(50,61,3,'#fb7185');else if(ex==='cool'||ex==='sleepy')line('M47 61H53','#9f5f6a');
  else if(ex==='pout')line('M46 63Q50 58 54 63','#e11d48');else line('M45 59Q50 64 55 59','#e11d48')});
 layer('mark',()=>{
  if(ex==='shy'||l.mark==='blush')mir(()=>e(31,58,5,2.8,'#fb7185','opacity=".55"'));
  if(l.mark==='freckle')mir(()=>[29,33,36].forEach((x,i)=>c(x,57+i%2*2,.8,'#a16207')));
  if(l.mark==='mole')c(64,59,1.3,'#5b3a29');
  if(l.mark==='bandaid')r(62,56,11,5,'#fde68a',2,'transform="rotate(-18 67 58)" stroke="#d97706" stroke-width=".8"')});
 if(face)layer(face);
 layer('jewel',()=>{if(l.jewel==='earring')mir(()=>c(24,59,2.4,l.accColor,edge));if(l.jewel==='necklace'){line('M42 71Q50 82 58 71',l.accColor,1.4);c(50,77,2.2,l.accColor)}});
 layer('side',()=>{
  if(l.side==='short')mir(()=>p('M27 30Q19 48 26 60Q29 46 34 34Z',h));
  if(l.side==='long')mir(()=>p('M27 30Q18 60 25 84Q31 62 33 36Z',h,edge));
  if(l.side==='curl')mir(()=>{p('M27 30Q18 50 26 62Q29 46 34 34Z',h);line('M25 56Q15 68 25 72Q31 72 28 67',h,4.5)})});
 layer('bangs',()=>p({airy:'M23 44C20 8 80 8 77 44Q68 34 61 37Q58 28 50 40Q44 30 37 38Q31 32 23 44Z',part:'M23 46C19 7 81 7 77 46Q68 27 50 23Q32 27 23 46Z',blunt:'M23 42C20 7 80 7 77 42Q50 36 23 42Z',side:'M23 46C20 7 80 7 77 42Q60 40 45 25Q38 40 23 46Z',fluffy:'M23 42C18 6 82 6 77 42L68 34L61 41L52 32L43 41L35 34Z',none:'M24 40C22 8 78 8 76 40Q70 22 50 22Q30 22 24 40Z'}[l.bangs],h));
 layer('hairShine',()=>{const k=l.shineColor,q='opacity=".75"';
  if(l.hairShine==='ring')line('M31 24Q37 19 43 22M49 19Q57 18 63 22M67 25L70 28',k,2.6,q);
  if(l.hairShine==='arc')line('M29 27Q50 12 71 27',k,3.5,q);
  if(l.hairShine==='dots'){e(35,22,5,2.4,k,q+' transform="rotate(-30 35 22)"');c(43,18,1.6,k,q)}});
 const knot=(x,y)=>c(x,y,5.5,h,'stroke="#0003" stroke-width="1"');
 const braid=x=>[58,67,76,85].forEach((y,i)=>knot(x+(i%2?2:-2),y));
 layer('braid',()=>{if(l.braid==='one')braid(23);if(l.braid==='two'){braid(21);braid(79)}if(l.braid==='crown')[30,37,44,51,58,65,72].forEach(x=>knot(x,19+Math.abs(x-51)*.3))});
 layer('ahoge',()=>{
  if(l.ahoge==='one')line('M50 16Q52 0 64 6',h,4);
  if(l.ahoge==='two')line('M50 17Q46 2 36 5M50 17Q56 2 66 7',h,3.5);
  if(l.ahoge==='heart')line('M50 16C32 2 46 -5 51 4C57 -5 70 3 50 16',h,3)});
 const a=l.accColor;
 layer('orn',()=>{
  if(l.orn==='ribbon')p('M30 22L19 15V30ZM30 22L41 15V30Z',a,edge);
  if(l.orn==='flower'){[[30,18],[35,22],[33,28],[27,28],[25,22]].forEach(([x,y])=>c(x,y,3.6,a));c(30,23.5,2.6,'#fef08a')}
  if(l.orn==='clip')p('M68 22L70 27H75L71 30L73 35L68 32L63 35L65 30L61 27H66Z',a,edge);
  if(l.orn==='phones'){line('M23 45C20 6 80 6 77 45',a,4);mir(()=>r(17,42,9,16,a,4,edge))}});
 layer('glasses',()=>{
  if(l.glasses==='round')mir(()=>c(39,50,9,'#fff3',`stroke="${a}" stroke-width="1.8"`));
  if(l.glasses==='square')mir(()=>r(30,43,18,14,'#fff3',2,`stroke="${a}" stroke-width="1.8"`));
  if(l.glasses!=='none')line('M48 49H52',a,1.6)});
 layer('ears',()=>{
  if(l.ears==='cat'||l.ears==='fox')mir(()=>{p(l.ears==='cat'?'M25 27L22 4L42 17Z':'M24 29L16 -1L43 17Z',h,edge);p(l.ears==='cat'?'M27 21L26 10L36 17Z':'M25 21L21 7L35 17Z','#fbcfe8')});
  if(l.ears==='bunny')mir(()=>{e(37,6,7,17,h,edge+' transform="rotate(-10 37 6)"');e(37,7,3,11,'#fbcfe8','transform="rotate(-10 37 7)"')});
  if(l.ears==='dog')mir(()=>p('M30 17C14 16 8 38 18 46C24 40 28 30 36 22Z',h,'stroke="#0004"'))});
 layer('horns',()=>{
  if(l.horns==='devil')mir(()=>p('M32 22Q22 8 30 2Q31 12 41 16Z',l.hornColor,edge));
  if(l.horns==='deer')mir(()=>line('M36 18L28 3M31 9L21 10M29 5L31 -3',l.hornColor,3))});
 const t=l.hatColor;
 layer('hat',()=>{
  if(l.hat==='beret'){p('M20 26C18 4 72 0 78 22C66 30 34 29 20 26Z',t,edge);c(50,7,2.5,t)}
  if(l.hat==='witch'){p('M32 20L56 -12L68 20Z',t,edge);e(50,21,34,6,t,edge);line('M35 17H66','#facc15',3)}
  if(l.hat==='cap'){p('M24 26C24 2 76 2 76 26Z',t,edge);p('M55 24Q84 20 90 30Q72 32 55 28Z',t,edge)}
  if(l.hat==='crown')p('M38 16L36 2L44 9L50 -1L56 9L64 2L62 16Z','#facc15','stroke="#d97706"')});
 layer('halo',()=>{
  if(l.halo==='gold')e(50,-2,19,4.5,'none','stroke="#facc15" stroke-width="3"');
  if(l.halo==='star'){e(50,-2,20,5,'none','stroke="#c4b5fd" stroke-width="2"');[30,50,70].forEach((x,i)=>c(x,i===1?3:-2,2.8,'#fde047'))}});
 orderOf(l).forEach(g=>o.push(...buk[g]));
 // 揮手：角度、節奏和紙娃娃的揮手測試一致；手臂與袖子用軀幹和服裝做反轉遮罩
 if(wv.length){
  const id='wm'+(++waveSeq),box='x="-100" y="-120" width="300" height="360"',pivot=l.custom?.armR?' 56 76':' 62 75';
  o.push(`<defs><filter id="${id}b" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/></filter><mask id="${id}" maskUnits="userSpaceOnUse" ${box}><rect ${box} fill="#fff"/><g filter="url(#${id}b)">${cover.join('')}</g></mask></defs><g mask="url(#${id})"><g>${wv.join('')}<animateTransform attributeName="transform" type="rotate" values="${[0,-80,-98,-80,-96,0].map(a=>a+pivot).join(';')}" keyTimes="0;.18;.36;.54;.72;1" calcMode="spline" keySplines="${Array(5).fill('.4 0 .6 1').join(';')}" dur="1.4s" fill="freeze"/></g></g>`)}
 if(guide&&BOX[guide]){const [x,y,w,H]=BOX[guide];o.push(`<rect x="${x}" y="${y}" width="${w}" height="${H}" fill="none" stroke="#7c3aed" stroke-width=".8" stroke-dasharray="3 2"/>`)}
 return `<svg viewBox="0 -14 100 144" overflow="visible" aria-hidden="true">${o.join('')}</svg>`;
}
let waveSeq=0;
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}">${body}</svg>`;
const R=(x,y,w,h,f,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
/* x,y：家具底部位置(%)；use：角色使用時站的位置 */
const FURN={
window:{name:'窗戶',x:14,y:41,w:16,desc:'陽光從這裡灑進來。',act:'observe',use:[20,59],art:svg(100,80,R(0,0,100,80,'#fff',10)+R(6,6,88,68,'#bae6fd')+'<circle cx="74" cy="24" r="10" fill="#fde68a"/>'+R(48,6,4,68,'#fff',0)+R(6,38,88,4,'#fff',0))},
poster:{name:'貓咪掛畫',x:80,y:30,w:9,desc:'一張寫著 MEOW 的掛畫。',act:'observe',use:[78,59],art:svg(60,70,R(0,0,60,70,'#fde68a')+R(5,5,50,60,'#fffbeb')+'<path d="M15 45V18L25 27H35L45 18V45Q30 58 15 45Z" fill="#fbbf24"/>')},
shelf:{name:'書架',x:37,y:53,w:12,desc:'塞滿了故事書和圖鑑。',act:'read',use:[37,61],art:svg(80,100,R(0,0,80,100,'#92400e',6)+[8,38,68].map(y=>R(6,y,68,24,'#78350f')+['#fb7185','#38bdf8','#4ade80','#fde047','#c084fc','#f9a8d4'].map((c,i)=>R(10+i*10,y+4+(i%3),8,20-(i%3),c,1)).join('')).join(''))},
sofa:{name:'沙發',x:66,y:57,w:20,desc:'軟綿綿的雙人沙發。',act:'sit',use:[65,62],art:svg(140,70,R(8,0,124,48,'#6ee7b7',16)+R(0,24,26,42,'#34d399',12)+R(114,24,26,42,'#34d399',12)+R(20,38,100,26,'#a7f3d0',10))},
bed:{name:'床鋪',x:14,y:85,w:22,desc:'看起來很好睡。',act:'sleep',use:[18,86],art:svg(150,80,R(0,0,14,78,'#a16207')+R(10,28,140,40,'#fff',10)+R(18,18,36,22,'#e0e7ff',10)+R(62,30,88,38,'#fda4af',10))},
table:{name:'桌椅',x:83,y:91,w:19,desc:'可以看書，也可以喝下午茶。',act:'read',use:[82,92],art:svg(130,70,R(0,10,20,56,'#d97706')+R(110,10,20,56,'#d97706')+R(22,20,86,12,'#fbbf24')+R(30,30,8,38,'#b45309')+R(92,30,8,38,'#b45309')+R(44,10,28,10,'#f8fafc',2)+R(82,6,12,14,'#fb7185'))},
rug:{name:'地毯',x:49,y:97,w:36,desc:'圓圓的粉色地毯，很適合發呆。',act:'sit',use:[48,83],art:svg(240,70,'<ellipse cx="120" cy="35" rx="117" ry="32" fill="#fecdd3" stroke="#fda4af" stroke-width="5" stroke-dasharray="10 7"/>')},
plant:{name:'盆栽',x:95,y:61,w:7,desc:'葉子很有精神。',act:'observe',use:[87,66],art:svg(50,80,'<g fill="#4ade80"><ellipse cx="15" cy="28" rx="12" ry="20" transform="rotate(-30 15 28)"/><ellipse cx="35" cy="28" rx="12" ry="20" transform="rotate(30 35 28)"/><ellipse cx="25" cy="20" rx="10" ry="20"/></g>'+R(10,46,30,32,'#ea580c'))}};
const THEMES={pink:['櫻花粉','#fce7f3','#f3e5d8'],mint:['薄荷綠','#d1fae5','#e7dcc8'],night:['星夜藍','#c7d2fe','#cbb9a8'],cream:['奶油黃','#fef3c7','#ead7bd']};
/* ── 上傳圖片：另存於 IndexedDB ── */
let idb=null;
function openImages(){
 return Promise.race([new Promise(res=>{try{
  const q=indexedDB.open('chibi_img',1);
  q.onupgradeneeded=()=>q.result.createObjectStore('img');q.onerror=()=>res();
  q.onsuccess=()=>{idb=q.result;const cur=idb.transaction('img').objectStore('img').openCursor();
   cur.onsuccess=()=>{const c=cur.result;if(c){IMG[c.key]=c.value;c.continue()}else res()};cur.onerror=()=>res()};
 }catch{res()}}),new Promise(res=>setTimeout(res,1500))]);
}
const okImg=d=>typeof d==='string'&&/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(d);
function putImg(id,data){
 IMG[id]=data;
 try{const tx=idb.transaction('img','readwrite');tx.objectStore('img').put(data,id);tx.onabort=()=>toast('圖片無法永久保存，請匯出存檔')}
 catch{toast('此環境無法保存圖片，請下載後用瀏覽器開啟')}
}
function readImg(file){return new Promise((ok,no)=>{
 if(!/^image\/(png|jpeg|webp|gif)$/.test(file.type)||file.size>8e6)return no();
 const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=fr.result};fr.onerror=no;fr.readAsDataURL(file)})}
function store(cv){const id=uid();putImg(id,cv.toDataURL('image/png'));return id}
async function upload(key,file,quiet){
 let im;try{im=await readImg(file)}catch{toast('請選擇 8 MB 以內的 PNG、JPG、WebP 或 GIF');return false}
 const [W,H]=sizeOf(key),cv=document.createElement('canvas');cv.width=W;cv.height=H;
 const z=Math.min(W/im.width,H/im.height);
 if(Math.abs(im.width/im.height-100/144)<.005){const m=im.width/100,[x,y,w,h]=BOX[key];cv.getContext('2d').drawImage(im,x*m,(y+14)*m,w*m,h*m,0,0,W,H)}
 else cv.getContext('2d').drawImage(im,(W-im.width*z)/2,(H-im.height*z)/2,im.width*z,im.height*z);
 draft.look.custom={...draft.look.custom,[key]:{img:store(cv),dx:0,dy:0,s:100,v:2,b:BOX[key].slice()}};
 if(!quiet){renderEditor();toast('已上傳，記得按「儲存」')}
 return true;
}
async function furnUpload(k,file,quiet){
 let im;try{im=await readImg(file)}catch{toast('圖片無法讀取或超過 8 MB');return false}
 const z=Math.min(1,800/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=im.width*z;cv.height=im.height*z;
 cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
 (S.room.img??={})[k]=store(cv);save();refresh();drawRoom();
 if(!quiet){renderSettings();if(!$('modal').hidden)furnClick(k);toast(`已更換${FURN[k].name}圖片`)}
 return true;
}
/* 依檔名一鍵置入 */
async function bulk(files,inEditor){
 const map={};
 if(inEditor){for(const k in PARTS)if(BOX[k])for(const n of [k,...PARTS[k][1].replace(/\(.*\)/,'').split('／')])map[n.toLowerCase()]=k;
  if(inEditor)map['嘴吧']='expr';
  for(const m in FACES)for(const n of [m,'表情_'+m,'face_'+m])map[n]='face_'+m}
 for(const k in FURN)map[k.toLowerCase()]=map[FURN[k].name]='furn:'+k;
 let ok=0;const miss=[];
 for(const f of files){
  const key=map[f.name.replace(/\.[^.]+$/,'').replace(/^template-/i,'').trim().toLowerCase()];
  if(key&&await (key.startsWith('furn:')?furnUpload(key.slice(5),f,true):upload(key,f,true)))ok++;else miss.push(f.name);
 }
 inEditor?renderEditor():renderSettings();
 toast(`已置入 ${ok} 張${miss.length?'；未置入：'+miss.join('、'):''}${inEditor?'（角色圖片記得按儲存）':''}`);
}

/* ── 角色個別的說話設定 ── */
const WEIGHTS={ex:'專屬台詞',rel:'關係',mood:'情緒',act:'行為',per:'性格',soc:'社交',own:'自訂台詞',mem:'回憶'};
const defTalk=()=>({db:{},tic:{words:[],pos:'end',rate:40},taboos:[],w:{},callPlayer:''});
function cleanTalk(c){
 const d=defTalk(),strs=a=>(Array.isArray(a)?a:[]).map(String);
 const db={};for(const k in c.db||{})for(const n in c.db[k])if(DB[k]?.[n])(db[k]??={})[n]=strs(c.db[k][n]);
 const w={};for(const k in WEIGHTS)if(c.w?.[k]!=null)w[k]=clamp(+c.w[k]||0,0,3);
 return {db,w,callPlayer:String(c.callPlayer||''),
  tic:{words:strs(c.tic?.words),pos:c.tic?.pos==='start'?'start':'end',rate:clamp(+(c.tic?.rate??d.tic.rate))},
  taboos:(c.taboos||[]).filter(t=>t&&t.word).map(t=>({to:String(t.to),word:String(t.word)}))};
}
/* 句尾寫 *3 代表出現機率 3 倍，*0 代表停用 */
function parseLine(s){const m=s.match(/^(.*?)\s*[*＊]\s*(\d{1,2})\s*$/);return m?[m[1],+m[2]]:[s,1]}
function addTic(c,s){
 const t=c.tic;if(!t?.words.length||c.state==='sleep'||Math.random()*100>=t.rate)return s;
 const w=rnd(t.words);if(s.includes(w))return s;
 return t.pos==='start'?`${w}，${s}`:s.replace(/([。！？～…」）]*)$/,`，${w}$1`);
}
const nameFor=(c,o)=>o?(rel(c.id,o.id).nick||o.name):(c.callPlayer||'你');
/* 所有台詞的唯一出口：稱呼 → 禁忌 → 權重 → 口癖 */
function speak(c,list,o,vars={}){
 const banned=s=>c.taboos?.some(t=>(t.to==='all'||t.to===o?.id)&&s.includes(t.word));
 let cand=list.map(raw=>{const [s,w]=parseLine(raw);return {raw,w,text:s.replaceAll('{name}',nameFor(c,o)).replace(/\{(item|act)\}/g,(m,k)=>vars[k]??'')}})
  .filter(x=>x.w>0&&!banned(x.text));
 const fresh=cand.filter(x=>!c.recent?.includes(x.raw));if(fresh.length)cand=fresh;
 if(!cand.length)return '……';
 let n=Math.random()*cand.reduce((a,x)=>a+x.w,0);const pick=cand.find(x=>(n-=x.w)<0)||cand[0];
 c.recent=[...(c.recent||[]),pick.raw].slice(-10);
 const out=addTic(c,pick.text);return banned(out)?pick.text:out;
}

/* ── 玩家自訂事件 ── */
const TRIGGERS={manual:'手動觸發',time:'每天固定時間',random:'每天隨機發生',meet:'兩人互動時'};
const newEvent=()=>({id:'',name:'',on:true,trigger:'manual',hour:15,chance:50,a:'any',b:'any',rel:'any',minAff:0,place:'none',lineA:'',lineB:'',moodA:'',moodB:'',dA:2,dI:1,note:'',lastDay:0});
function cleanEvent(e){
 const d=newEvent(),x={...d,...e};
 for(const k of ['name','a','b','rel','place','lineA','lineB','note','id'])x[k]=String(x[k]??'');
 if(!TRIGGERS[x.trigger])x.trigger='manual';if(x.place!=='none'&&!FURN[x.place])x.place='none';
 if(!MOODS[x.moodA])x.moodA='';if(!MOODS[x.moodB])x.moodB='';
 x.hour=clamp(+x.hour||0,0,23);x.chance=clamp(+x.chance||0);x.minAff=clamp(+x.minAff||0);x.dA=clamp(+x.dA||0,-10,10);x.dI=clamp(+x.dI||0,-10,10);x.lastDay=+x.lastDay||0;x.on=!!x.on;
 return /^\w+$/.test(x.id)?x:{...x,id:uid()};
}
function pickCast(ev,fixedA,fixedB){
 const awake=c=>c.state!=='sleep'&&c.id!==dragId;
 const as=(fixedA?[fixedA]:ev.a==='any'?S.chars:[ch(ev.a)].filter(Boolean)).filter(awake);
 const pairs=[];
 for(const a of as){
  if(ev.a!=='any'&&a.id!==ev.a)continue;
  if(ev.b==='none'){pairs.push([a,null]);continue}
  for(const b of (fixedB?[fixedB]:S.chars)){
   if(b===a||!awake(b)||(ev.b!=='any'&&b.id!==ev.b))continue;
   const r=rel(a.id,b.id);
   if((ev.rel==='any'||isRel(r,ev.rel))&&r.aff>=ev.minAff)pairs.push([a,b]);
  }
 }
 return pairs.length?rnd(pairs):null;
}
function playEvent(ev,a,b){
 const say1=ev.lineA&&speak(a,ev.lineA.split('\n').filter(Boolean),b);
 const say2=b&&ev.lineB&&speak(b,ev.lineB.split('\n').filter(Boolean),a);
 if(say1)say(a,say1,10);if(say2)sayLater(b,say2);
 fx(a,'🎉','jump',6);if(b)fx(b,'🎉','jump',6);
 if(ev.moodA)setMood(a,ev.moodA);if(b&&ev.moodB)setMood(b,ev.moodB);
 const note=(ev.note||(b?'{a} 和 {b} 經歷了「{e}」。':'{a} 經歷了「{e}」。')).replaceAll('{a}',a.name).replaceAll('{b}',b?.name??'').replaceAll('{e}',ev.name);
 const text=note+[say1,say2].filter(Boolean).map(s=>`「${s}」`).join('');
 log('custom',b?[a.id,b.id]:[a.id],text);
 doAct(a,'together','',true);
 if(b){
  doAct(b,'together','',true);
  for(const [x,y] of [[a,b],[b,a]]){const r=rel(x.id,y.id);r.met=true;r.talks++;change(x,y,ev.dA,ev.dI,true);remember(x,y,'event',text);evolve(x,y)}
 }
}
function startEvent(ev,a,b){
 const f=FURN[ev.place];
 const x=f?f.use[0]-(b?6:0):b?b.x+(a.x<b.x?-10:10):a.x, y=f?f.use[1]:b?b.y:a.y;
 if(b){b.goal=null;doAct(b,'idle','',true);if(f)go(b,f.use[0]+6,f.use[1],{act:'idle'})}
 go(a,x,y,{ev:ev.id,b:b?.id});
 if(!S.speed){a.x=a.goal.x;a.y=a.goal.y;if(b&&f){b.x=clamp(f.use[0]+6,6,94);b.y=a.y;b.goal=null;b.state='idle'}arrive(a)}
 toast(`事件「${ev.name}」開始了`);
}
/* meet 事件在對話當下直接發生；回傳是否已演出 */
function meetEvents(a,b){
 for(const ev of S.events){
  if(!ev.on||ev.trigger!=='meet'||ev.lastDay===S.day||Math.random()*100>=ev.chance)continue;
  const cast=pickCast(ev,a,b)||pickCast(ev,b,a);
  if(cast){ev.lastDay=S.day;playEvent(ev,...cast);return true}
 }
}
function tickEvents(){
 if(!S.settings.autoAI)return;
 for(const ev of S.events){
  if(!ev.on||ev.lastDay===S.day||ev.trigger==='manual'||ev.trigger==='meet')continue;
  if(ev.trigger==='time'&&(S.minute/60|0)!==ev.hour)continue;
  /* random：每天先抽一次會不會發生，以及發生時間（08:00～22:00） */
  if(ev.trigger==='random'){
   if(ev.rollDay!==S.day){ev.rollDay=S.day;const from=Math.max(S.minute,480);ev.rollAt=from<1320&&Math.random()*100<ev.chance?from+Math.random()*(1320-from):-1}
   if(ev.rollAt<0||S.minute<ev.rollAt)continue;
  }
  const cast=pickCast(ev);
  if(cast){ev.lastDay=S.day;startEvent(ev,...cast)}
 }
}
let evDraft=null;
function renderEvents(){
 const v=$('v-events'),e=evDraft,top=v.scrollTop;
 const who=id=>id==='any'?'任意角色':id==='none'?'無':ch(id)?.name??'（已刪除）';
 const sel=(k,list)=>`<select data-ev="${k}">${opts(list,e[k])}</select>`;
 const num=(k,min,max)=>`<input type="number" data-ev="${k}" value="${e[k]}" min="${min}" max="${max}" style="width:70px">`;
 const chars=S.chars.map(c=>[c.id,c.name]),moods=[['','不改變'],...Object.keys(MOODS).map(m=>[m,m])];
 const field=(t,h)=>`<label class="set"><span>${t}</span><span>${h}</span></label>`;
 const form=e&&`<div class="card"><h2>${e.id?'編輯事件':'新增事件'}</h2>
  ${field('事件名稱',`<input type="text" data-ev="name" maxlength="20" value="${esc(e.name)}" placeholder="例如：下午茶時間">`)}
  ${field('觸發方式',sel('trigger',Object.entries(TRIGGERS)))}
  ${e.trigger==='time'?field('幾點',sel('hour',Array.from({length:24},(_,i)=>[i,hm(i*60)]))):''}
  ${['random','meet'].includes(e.trigger)?field(e.trigger==='meet'?'每次互動的機率 %':'每天發生機率 %',num('chance',1,100)):''}
  <h3>參加者與條件</h3>${field('主角 A',sel('a',[['any','任意角色'],...chars]))}${field('對象 B',sel('b',[['any','任意角色'],['none','沒有對象'],...chars]))}
  ${e.b==='none'?'':field('A→B 關係須為',sel('rel',[['any','不限'],...LABELS.map(l=>[l,l])]))+field('A→B 好感度至少',num('minAff',0,100))}
  ${field('地點',sel('place',[['none','原地'],...Object.entries(FURN).map(([k,f])=>[k,f.name+'旁'])]))}
  <h3>內容（每行一句，隨機挑一句；{name}＝對方）</h3><textarea data-ev="lineA" rows="2" placeholder="A 說的話">${esc(e.lineA)}</textarea>${e.b==='none'?'':`<textarea data-ev="lineB" rows="2" placeholder="B 的回應">${esc(e.lineB)}</textarea>`}
  <h3>效果</h3>${field('A 的情緒',sel('moodA',moods))}${e.b==='none'?'':field('B 的情緒',sel('moodB',moods))+field('雙方好感度 ±',num('dA',-10,10))+field('雙方親密度 ±',num('dI',-10,10))}
  <textarea data-ev="note" rows="2" placeholder="日記內容（可用 {a} {b} {e}），留空則自動產生">${esc(e.note)}</textarea>
  <div class="row" style="margin-top:8px">${btn('evSave','💾 儲存事件','','on')}${btn('evCancel','取消')}</div></div>`;
 v.innerHTML=`<div class="wrap" style="max-width:640px">${form||`<div class="row card">${btn('evNew','＋ 新增事件','','on')}<span class="muted">自動觸發的事件每天最多一次；關閉「角色自主行動」時只能手動執行。</span></div>`}
 ${S.events.map(x=>`<div class="card"><b>${esc(x.name)}</b> <span class="tag">${TRIGGERS[x.trigger]}${x.trigger==='time'?' '+hm(x.hour*60):''}</span>${x.on?'':' <span class="tag fight">停用中</span>'}<div class="muted">${esc(who(x.a))} ＋ ${esc(who(x.b))}</div>
  <div class="row" style="margin-top:6px">${btn('evRun','▶ 立即執行',x.id)}${btn('evEdit','✏️ 編輯',x.id)}${btn('evToggle',x.on?'停用':'啟用',x.id)}${btn('evDel','🗑 刪除',x.id)}</div></div>`).join('')||(form?'':'<div class="card muted">還沒有自訂事件。</div>')}</div>`;
 v.scrollTop=top;
}
const EVENT_ACT={
 evNew:()=>{evDraft=newEvent();renderEvents()},
 evCancel:()=>{evDraft=null;renderEvents()},
 evEdit:id=>{evDraft={...S.events.find(e=>e.id===id)};renderEvents();$('v-events').scrollTop=0},
 evSave:()=>{if(!evDraft.name.trim()){toast('請先輸入事件名稱');return}
  const x=cleanEvent({...evDraft,id:evDraft.id||uid()}),i=S.events.findIndex(e=>e.id===x.id);
  i<0?S.events.push(x):S.events[i]=x;evDraft=null;save();renderEvents();toast('事件已儲存')},
 evToggle:id=>{const e=S.events.find(e=>e.id===id);e.on=!e.on;save();renderEvents()},
 evDel:id=>{const e=S.events.find(e=>e.id===id);ask(`確定刪除事件「${e.name}」？`,()=>{S.events=S.events.filter(x=>x!==e);if(evDraft?.id===id)evDraft=null;save();renderEvents()})},
 evRun:id=>{const ev=S.events.find(e=>e.id===id),cast=pickCast(ev);
  if(!cast){toast('目前沒有符合條件的角色（睡覺中的角色不會參加）');return}
  switchView('room');startEvent(ev,...cast)}
};

/* ── 編輯頁：台詞與說話 ── */
let talkCat='p',talkKey='';
function talkPanel(){
 const d=draft,others=S.chars.filter(o=>o.id!==d.id);
 if(!DB[talkCat][talkKey])talkKey=(talkCat==='p'&&d.traits.find(t=>DB.p[t]))||Object.keys(DB[talkCat])[0];
 const custom=d.db[talkCat]?.[talkKey];
 return `<h3>個人台詞庫</h3><p class="muted">沒改過的分類沿用共用台詞；改過的只屬於這個角色。句尾加 *3 代表出現機率 3 倍，*0 代表不說。</p>
 <div class="row"><select id="talkCat">${opts(Object.entries(DB_NAMES),talkCat)}</select><select id="talkKey">${opts(Object.keys(DB[talkCat]).map(k=>[k,(d.db[talkCat]?.[k]?'★ ':'')+k]),talkKey)}</select><span class="tag">${custom?'個人設定':'沿用共用'}</span>${custom?btn('talkReset','恢復共用'):''}</div>
 <textarea id="talkLines" rows="6">${esc((custom??pool(talkCat,talkKey)).join('\n'))}</textarea>
 <h3>自訂台詞（任何時候都可能說）</h3><textarea id="edLines" rows="3">${esc(d.lines.join('\n'))}</textarea>
 <h3>口癖</h3><input type="text" id="ticWords" value="${esc(d.tic.words.join('、'))}" placeholder="用、分隔，例如：喵、嘛" style="width:100%">
 <div class="row" style="margin-top:6px">位置 <select id="ticPos">${opts([['end','句尾'],['start','句首']],d.tic.pos)}</select>出現機率 % <input type="number" id="ticRate" min="0" max="100" value="${d.tic.rate}" style="width:70px"></div>
 <h3>稱呼</h3><label class="set">怎麼稱呼玩家<input type="text" id="callPlayer" maxlength="12" value="${esc(d.callPlayer)}" placeholder="你"></label>
 ${others.map(o=>`<label class="set">怎麼稱呼 ${esc(o.name)}<input type="text" data-nick="${o.id}" maxlength="12" value="${esc(d.nicks[o.id]||'')}" placeholder="${esc(o.name)}"></label>`).join('')}
 <h3>對話禁忌</h3><p class="muted">含有這些字詞的台詞，不會對指定對象說出口。</p>
 ${d.taboos.map((t,i)=>`<div class="row">不對 <b>${esc(t.to==='all'?'任何人':ch(t.to)?.name??'（已刪除）')}</b> 說「${esc(t.word)}」${btn('tabooDel','✕',i)}</div>`).join('')}
 <div class="row" style="margin-top:6px"><select id="tabooTo">${opts([['all','任何人'],...others.map(o=>[o.id,o.name])],'all')}</select><input type="text" id="tabooWord" placeholder="字詞或整句">${btn('tabooAdd','加入')}</div>
 <h3>台詞權重（0＝不說，3＝最常）</h3>${Object.entries(WEIGHTS).map(([k,n])=>`<label class="set"><span style="width:90px">${n}</span><input type="range" data-w="${k}" min="0" max="3" step="0.5" value="${d.w[k]??1}"><b style="width:28px">${d.w[k]??1}</b></label>`).join('')}`;
}
let S, tickN=0;
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const rnd=a=>a[Math.random()*a.length|0];
const clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));
const ch=id=>S.chars.find(c=>c.id===id);
const now=()=>S.day*1440+S.minute;
const hm=m=>`${String(m/60|0).padStart(2,'0')}:${String(m%60|0).padStart(2,'0')}`;
const has=(c,t)=>c.traits.includes(t);
const uid=()=>'c'+Date.now().toString(36)+(Math.random()*1e4|0);

function newChar(name,look,traits,extra={}){
 return {id:uid(),name,look:{...BASE_LOOK,...look},traits,lines:[],romance:'free',only:[],...defTalk(),x:25+Math.random()*50,y:66+Math.random()*22,state:'idle',until:0,goal:null,bubble:'',bt:0,fx:'',ft:0,...extra};
}
function defaults(){
 S={v:3,day:1,minute:540,speed:1,sel:'',settings:{autoAI:true,autoRomance:true},room:{theme:'pink',off:[]},chars:[],rel:{},diary:[],db:{},events:[],seen:{}};
}
function rel(a,b){
 return S.rel[a+'>'+b]??={label:'陌生人',init:'陌生人',custom:'',aff:40,int:10,clash:0,talks:0,acts:0,player:0,met:false,spoke:false,platonic:false,last:0,gainDay:0,gain:0,mem:[],hist:[]};
}
/* 多重關係：label 為主要關係，extra 為附加關係 */
const relsOf=r=>[...new Set([r.label,...(r.extra||[])])];
const isRel=(r,...l)=>relsOf(r).some(x=>l.includes(x));
const labelOf=r=>[...new Set([r.custom||r.label,...(r.extra||[])])].join('×');
function log(type,chars,text){
 S.diary.push({id:uid(),day:S.day,min:S.minute,type,chars,text});
 if(S.diary.length>1500){const i=S.diary.findIndex(d=>d.type==='daily'||d.type==='social');S.diary.splice(Math.max(i,0),1)}
}
function setLabel(a,b,label,by){
 const r=rel(a.id,b.id),old=labelOf(r);
 const prev=r.label,same=!r.custom&&prev===label;
 /* 自然發展成戀情時，保留青梅竹馬／摯友 */
 let extra=(r.extra||[]).filter(x=>x!==label);
 if(by==='自主'){if(['單戀','曖昧','戀人'].includes(label)&&['青梅竹馬','摯友'].includes(prev))extra=[...new Set([...extra,prev])];
  if(['普通朋友','認識','宿敵'].includes(label))extra=extra.filter(x=>!['摯友','戀人','單戀','曖昧'].includes(x))}
 r.label=label;r.custom='';r.extra=extra;
 if(same)return;
 /* 玩家直接指定時，不再被舊的爭執紀錄影響標籤 */
 r.hist.push({day:S.day,min:S.minute,from:old,to:labelOf(r),by});
 S.seen[label]=true;
 sayLater(a,evLine(a,label==='戀人'?'成為戀人':'關係改變',b),12);
 log('rel',[a.id,b.id],`${by==='玩家'?'（玩家設定）':''}${a.name} 對 ${b.name} 的關係：${old} → ${labelOf(r)}。`);
}

/* ── 性格、對話 ── */
const GOOD=[['開朗','開朗'],['開朗','內向'],['開朗','活潑'],['溫柔','怕生'],['溫柔','傲嬌'],['溫柔','容易生氣'],['好奇','健談'],['認真','認真'],['慵懶','慵懶'],['主動','被動'],['健談','內向'],['情緒穩定','容易生氣']];
const BAD=[['冷淡','健談'],['冷淡','活潑'],['慵懶','認真'],['傲嬌','傲嬌'],['容易生氣','容易生氣'],['怕生','主動'],['內向','活潑'],['容易生氣','傲嬌']];
function compat(a,b){
 const hit=l=>l.filter(([x,y])=>(has(a,x)&&has(b,y))||(has(a,y)&&has(b,x))).length;
 return clamp(hit(GOOD)-hit(BAD),-2,2);
}
const pool=(cat,key,c)=>c?.db?.[cat]?.[key]??S.db[cat]?.[key]??DB[cat]?.[key]??[];
const moodOf=c=>c.mood&&c.mood.until>now()?c.mood.k:'';
function setMood(c,k,dur=90){
 if(has(c,'情緒穩定')&&['生氣','難過','緊張'].includes(k))dur/=3;
 if(k==='害羞'&&has(c,'容易害羞'))dur*=2;
 if(k==='生氣'&&has(c,'容易生氣'))dur*=2;
 c.mood={k,until:now()+dur|0};
}
/* 依關係與角色定位決定要用哪一組關係台詞 */
function relKey(c,o){
 const r=rel(c.id,o.id),back=rel(o.id,c.id);
 if(isRel(back,'單戀')&&!isRel(r,'單戀','戀人')&&Math.random()<.5)return '被單戀';
 const L=rnd(relsOf(r));
 if(L==='主僕')return r.role==='senior'?'主人':'僕人';
 if(L==='師徒')return r.role==='senior'?'師父':'徒弟';
 return L;
}
const evLine=(c,key,o,v)=>speak(c,pool('ev',key,c),o,v);
/* 一般台詞：睡覺只說夢話；其餘依角色自己的權重混合各類台詞 */
function lineFor(c,o,opening){
 if(c.state==='sleep')return speak(c,pool('b','睡覺',c),o);
 const groups=[],add=(k,w,l)=>{w*=c.w?.[k]??1;if(w>0&&l.length)groups.push([w,l])};
 const mood=moodOf(c),vars={};
 if(o){
  if(o.state==='sleep')return `噓……${nameFor(c,o)} 睡著了。`;
  const r=rel(c.id,o.id);
  add('ex',8,r.lines||[]);
  add('rel',5,pool('r',relKey(c,o),c));
  const gift=c.memories?.find(m=>m.item),did=r.mem.find(m=>m.act&&now()-m.t>180);
  if(gift&&r.label!=='陌生人'&&now()-gift.t>180){vars.item=gift.item;add('mem',.6,pool('ev','送禮回憶',c))}
  if(did){vars.act=did.act;add('mem',1,pool('ev','共同回憶',c))}
 }else if(BEHAVIOR[c.state]&&c.state!=='observe'&&c.state!=='seek')add('act',4,pool('b',BEHAVIOR[c.state],c));
 if(mood)add('mood',4,pool('e',mood,c));
 const stranger=o&&rel(c.id,o.id).label==='陌生人';
 if(!stranger)add('per',2.5,c.traits.filter(t=>!SOCIAL_TRAITS.includes(t)).flatMap(t=>pool('p',t,c)));
 add('own',3,c.lines);
 if(o&&opening&&!(stranger&&!has(c,'怕生')))add('soc',2,c.traits.filter(t=>SOCIAL_TRAITS.includes(t)).flatMap(t=>pool('s',t,c)));
 let n=Math.random()*groups.reduce((a,g)=>a+g[0],0);
 const g=groups.find(g=>(n-=g[0])<=0)||groups[0];
 return speak(c,g?g[1]:pool('p','情緒穩定',c),o,vars);
}
/* 回應：先看情緒，再看性格與社交傾向 */
function replyFor(c,o,heard){
 const mood=moodOf(c),re=k=>pool('re',k,c);
 if(!/要不要|一起|陪我|比比看|來比|走嘛/.test(heard)&&!['生氣','難過','疲倦'].includes(mood)&&rel(c.id,o.id).label!=='陌生人')
  return Math.random()<.6?speak(c,re('一般'),o):lineFor(c,o);
 if(re(mood).length&&Math.random()<.7)return speak(c,re(mood),o);
 const byTrait=c.traits.flatMap(re);
 if(rel(c.id,o.id).label==='陌生人')return speak(c,has(c,'怕生')?re('怕生'):pool('r','陌生人',c),o);
 if(byTrait.length&&Math.random()<.65)return speak(c,byTrait,o);
 return Math.random()<.5?speak(c,re('一般'),o):lineFor(c,o);
}
/* 晚一點才說出口，讓對話有來有往 */
function sayLater(c,text,delay=5,ticks=9){c.next={text,at:tickN+delay,ticks}}
function say(c,text,ticks=8){c.bubble=text;c.bt=ticks;c.next=null}
function fx(c,icon,anim='',ticks=4){c.fx=icon;c.ft=ticks;c.anim=anim;c.animSeq=(c.animSeq||0)+1}

/* ── 關係 ── */
function canRomance(a,b){
 const ok=(x,y)=>x.romance==='free'||(x.romance==='only'&&x.only.includes(y.id));
 const p=rel(a.id,b.id),q=rel(b.id,a.id);
 return S.settings.autoRomance&&ok(a,b)&&ok(b,a)&&!p.platonic&&!q.platonic&&!isRel(p,'親人')&&!isRel(q,'親人');
}
const taken=(c,except)=>S.chars.some(o=>o.id!==except.id&&o.id!==c.id&&isRel(rel(c.id,o.id),'戀人'));
const FIXED=['親人','主僕','師徒'];
/* ── 數值階段 ── */
const AFF_STAGES=[[95,'極高好感'],[80,'高好感'],[60,'好感'],[40,'普通'],[20,'冷淡'],[0,'反感']];
const INT_STAGES=[[95,'極度親密'],[80,'深度親密'],[60,'親密'],[40,'親近'],[20,'熟悉'],[0,'疏遠']];
const stageOf=(list,v)=>list.find(([min])=>v>=min)[1];
const comboHint=(a,i)=>a>=95&&i>=95?'極度重視彼此':a>=80&&i>=80?'信任且親近':a>=80&&i<40?'欣賞但不熟悉':a<40&&i>=60?'關係緊密但容易爭執':a<60&&i>=80?'熟悉但感情複雜':a<30&&i<30?'疏遠或敵對':a>=60&&i<40?'友好但保持距離':'一般相處';
/* 一般關係：升級門檻 [好感,親密]；降級門檻各少 5，避免在邊界反覆切換 */
const TIERS=['陌生人','認識','普通朋友','摯友'], NEED={認識:[40,20],普通朋友:[60,40],摯友:[80,70]};
const meets=(r,l,buf=0)=>!NEED[l]||(r.aff>=NEED[l][0]-buf&&r.int>=NEED[l][1]-buf);
function generalStep(r,cur){
 const i=TIERS.indexOf(cur),up=TIERS[i+1];
 if(up&&meets(r,up)&&(cur!=='陌生人'||r.talks+r.acts>0))return up;
 if(i>=2&&!meets(r,cur,5))return TIERS[i-1];
 return null;
}
/* 玩家指定一般關係時，數值至少補到該關係的門檻，避免馬上又掉回去 */
function fitValues(r,l){
 const need={...NEED,曖昧:[70,60],戀人:[80,70],單戀:[70,50]}[l];
 if(need){r.aff=Math.max(r.aff,need[0]);r.int=Math.max(r.int,need[1])}
}
function announce(a,b,from){const to=labelOf(rel(a.id,b.id));toast(`${a.name} 對 ${b.name}：${from} → ${to}`)}
function shift(a,b,to){const from=labelOf(rel(a.id,b.id));setLabel(a,b,to,'自主');announce(a,b,from)}
function confess(a,b){
 const r=rel(a.id,b.id),q=rel(b.id,a.id),ids=[a.id,b.id];
 r.confessDay=q.confessDay=S.day;
 const odds=.7+(has(b,'傲嬌')||has(b,'怕生')?-.15:0)+(q.label==='曖昧'||q.label==='單戀'?.2:0);
 say(a,speak(a,['我喜歡你，{name}。可以和我交往嗎？','有句話一直想告訴你……我喜歡你，{name}。'],b),12);
 if(Math.random()<odds){
  sayLater(b,speak(b,['……我也是。以後請多指教。','好啊，我願意。'],a),6,12);
  setLabel(a,b,'戀人','自主');setLabel(b,a,'戀人','自主');
  change(a,b,5,5,true);change(b,a,5,5,true);
  log('special',ids,`💞 ${a.name} 向 ${b.name} 告白，兩人確立了戀愛關係。`);fx(a,'💞','jump',8);fx(b,'💞','jump',8);toast(`${a.name} 和 ${b.name} 交往了！`);
 }else{
  sayLater(b,speak(b,['對不起……我還沒有準備好。','謝謝你，但讓我再想一想。'],a),6,12);
  change(a,b,-3,-1,true);setMood(a,'難過',180);
  log('special',ids,`${a.name} 向 ${b.name} 告白，但 ${b.name} 沒有答應。`);
 }
}
/* talked=false（例如長期沒互動）時只檢查退步，不會產生戀情 */
function evolve(a,b,talked=true){
 const r=rel(a.id,b.id),q=rel(b.id,a.id),L=r.label;
 if(r.custom||FIXED.includes(L))return;
 /* 戀情降溫 */
 const cold=L==='單戀'?r.aff<60:L==='曖昧'?r.aff<65||r.int<55:L==='戀人'?r.aff<45:false;
 if(cold){shift(a,b,(r.extra||[]).includes('青梅竹馬')?'青梅竹馬':meets(r,'普通朋友',5)?'普通朋友':'認識');return}
 /* 宿敵路線：要有衝突或一起活動的事件 */
 if(['陌生人','認識','普通朋友'].includes(L)&&(r.clash||0)>=3&&r.aff<25){shift(a,b,'宿敵');return}
 const last=r.mem.at(-1),together=talked&&last?.act&&last.k!=='fight';
 if(L==='宿敵'){if(together&&r.aff>=40){r.clash=0;shift(a,b,'競爭對手')}return}
 if(L==='競爭對手'){if(together&&r.aff>=60&&r.int>=45)shift(a,b,'亦敵亦友');return}
 /* 一般關係 */
 if(TIERS.includes(L)){
  const to=generalStep(r,L);
  if(to&&(talked||TIERS.indexOf(to)<TIERS.indexOf(L))){shift(a,b,to);return}
 }else if(['青梅竹馬','單戀','曖昧','戀人','亦敵亦友'].includes(L)){
  /* 特殊關係保留原標籤，朋友階段另外附加 */
  const extra=r.extra||[],cur=extra.includes('摯友')?'摯友':extra.includes('普通朋友')?'普通朋友':'認識',to=generalStep({...r,talks:1},cur);
  if(to&&to!=='認識'){r.extra=[...extra.filter(x=>x!=='摯友'&&x!=='普通朋友'),to];if(cur!==to){r.hist.push({day:S.day,min:S.minute,from:cur,to,by:'自主'});log('rel',[a.id,b.id],`${a.name} 對 ${b.name} 的關係：${labelOf(r)}。`)}}
  else if(to==='認識'&&cur!=='認識'){r.extra=extra.filter(x=>x!=='摯友'&&x!=='普通朋友');log('rel',[a.id,b.id],`${a.name} 對 ${b.name} 漸漸沒有那麼親近了。`)}
 }
 /* 戀愛發展 */
 if(!talked||!canRomance(a,b)||taken(a,b)||taken(b,a))return;
 const lv=rel(a.id,b.id).label,both=(x,y)=>[r,q].every(v=>v.aff>=x&&v.int>=y);
 if(['單戀','曖昧'].includes(lv)&&both(80,70)&&S.day-(r.confessDay??-9)>=3&&!q.custom&&!FIXED.includes(q.label)&&Math.random()<.25){confess(a,b);return}
 if(lv==='單戀'&&both(70,60)&&!q.custom&&!FIXED.includes(q.label)&&q.label!=='戀人'&&Math.random()<.3){
  setLabel(a,b,'曖昧','自主');setLabel(b,a,'曖昧','自主');toast(`${a.name} 和 ${b.name} 之間有點曖昧…`);return}
 if(['普通朋友','摯友','青梅竹馬','亦敵亦友','認識'].includes(lv)&&!isRel(r,'單戀','曖昧','戀人')&&r.aff>=70&&r.int>=50&&Math.random()<.04)shift(a,b,'單戀');
}
/* special=true：禮物、告白、自訂事件等，不受每日上限限制 */
function change(a,b,dA,dI,special){
 const r=rel(a.id,b.id);
 if(r.gainDay!==S.day){r.gainDay=S.day;r.gain=0;r.gainI=0}
 if(!special){
  /* 好感越高越難再增加 */
  if(dA>0&&Math.random()<(r.aff>=95?.85:r.aff>=80?.6:0))dA=0;
  if(dA>0){dA=Math.min(dA,Math.max(0,3-r.gain));r.gain+=dA}
  if(dI>0){dI=Math.min(dI,Math.max(0,5-(r.gainI||0)));r.gainI=(r.gainI||0)+dI}
 }
 const before=[r.aff,r.int];
 r.aff=clamp(r.aff+dA);r.int=clamp(r.int+dI);
 [['好感度',AFF_STAGES,before[0],r.aff],['親密度',INT_STAGES,before[1],r.int]].forEach(([nm,list,old,v],i)=>{
  if(v>old&&v>=40&&stageOf(list,v)!==stageOf(list,old)){
   if(!i)sayLater(a,evLine(a,'好感提升',b),12);
   log('special',[a.id,b.id],`${a.name} 對 ${b.name} 的${nm}進入「${stageOf(list,v)}」階段。`)}});
}
function remember(a,b,k,text){
 const r=rel(a.id,b.id);r.mem.push({t:now(),k,text});if(r.mem.length>12)r.mem.shift();r.last=S.day;
}
/* 所有角色互動的單一入口：a 主動、b 回應 */
function meet(a,b,{by='自主',activity=null,placed=false}={}){
 const p=rel(a.id,b.id),q=rel(b.id,a.id),ids=[a.id,b.id];
 if(!p.met){p.met=q.met=true;log('special',ids,`${a.name} 與 ${b.name} 第一次相遇。`)}
 if(b.state!=='sleep'&&!activity&&meetEvents(a,b))return;
 if(b.state==='sleep'&&!activity){say(a,lineFor(a,b),7);log('social',ids,`${a.name} 看著睡著的 ${b.name}，沒有叫醒對方。`);return}
 if(!p.spoke){p.spoke=q.spoke=true;log('special',ids,by==='自主'?`${a.name} 第一次主動向 ${b.name} 搭話。`:`${a.name} 與 ${b.name} 第一次交談。`)}
 const k=compat(a,b);
 const gap=p.last?S.day-p.last:0, hadFight=p.mem.at(-1)?.k==='fight';
 let risk=.05-k*.035+(isRel(p,'宿敵')||isRel(q,'宿敵')?.2:0)+([a,b].filter(c=>has(c,'容易生氣')).length*.09)-([a,b].filter(c=>has(c,'情緒穩定')).length*.05)+(p.aff<20?.08:0)+([a,b].filter(c=>moodOf(c)==='生氣').length*.08);
 risk*=.55;
 if(activity)risk*=.4;
 const fight=Math.random()<risk;
 let text;
 if(fight){
  const s1=evLine(a,'爭執',b),s2=evLine(b,'爭執',a);say(a,s1,9);sayLater(b,s2);fx(a,'💢');fx(b,'💢');
  setMood(a,'生氣');setMood(b,Math.random()<.5?'難過':'生氣');
  const rival=isRel(p,'宿敵','競爭對手');
  text=(rival?`${a.name} 又跑去找 ${b.name} 鬥嘴。`:`${a.name} 和 ${b.name} 發生了爭執。`)+`「${s1}」「${s2}」`;
  const severe=!rival&&p.aff<30&&hadFight&&Math.random()<.3;
  for(const [x,y] of [[a,b],[b,a]]){
   const r=rel(x.id,y.id);
   /* 同一天重複爭執不再累積扣分 */
   if(r.hurtDay===S.day)continue;
   r.hurtDay=S.day;r.clash=(r.clash||0)+1;
   const n=(lo,hi)=>lo+(Math.random()*(hi-lo+1)|0);
   change(x,y,severe?-n(5,10):-n(1,5),rival?0:severe?-n(3,8):Math.random()<.5?-n(1,3):0,true);
  }
  if(severe)text='（嚴重衝突）'+text;
 }else{
  const s1=hadFight?evLine(a,'和好',b):gap>=2?evLine(a,'重逢',b):placed&&Math.random()<.5?evLine(a,'放在一起',b):lineFor(a,b,true);
  const s2=replyFor(b,a,s1);
  say(a,s1,9);sayLater(b,s2);
  const love=isRel(p,'戀人','曖昧','摯友');fx(a,love?'💗':'👋','wave',5);fx(b,love?'💗':'💬');
  for(const [x,y] of [[a,b],[b,a]]){
   const r=rel(x.id,y.id);
   /* 一般交談 +1/0、愉快交談 +2/+1、主動關心 +2/+2、分享心事 +2/+3、一起活動 +1/+2 */
   const care=x===a&&['難過','疲倦','生氣'].includes(moodOf(y)),happy=Math.random()<.35+k*.2;
   let [dA,dI]=activity?[1,2]:care?[2,2]:r.int>=60&&Math.random()<.15?[2,3]:happy?[2,1]:[1,0];
   if(care&&!activity)log('social',ids,`${x.name} 主動關心了 ${y.name}。`);
   else if(dI===3)log('social',ids,`${x.name} 向 ${y.name} 分享了心事。`);
   if(has(x,'怕生')&&r.int<30){dA=Math.min(dA,1);if(Math.random()<.4)setMood(x,'緊張',40)}
   if(has(x,'冷淡'))dA=Math.min(dA,1);
   if(activity)setMood(x,'開心')
   else if(isRel(r,'戀人','曖昧','單戀')&&Math.random()<.3)setMood(x,has(x,'容易害羞')?'害羞':'開心',60);
   else if(moodOf(x)==='無聊')x.mood=null;
   change(x,y,dA,dI);
  }
  if(hadFight){log('special',ids,`${a.name} 與 ${b.name} 和好了。`);a.mood=b.mood=null}
  text=(activity?`${a.name} 邀請 ${b.name} ${activity}，兩人度過了一段時光。`:`${a.name} 與 ${b.name} 聊了一會兒。`)+`「${s1}」「${s2}」`;
 }
 log(fight?'fight':'social',ids,text);
 for(const [x,y] of [[a,b],[b,a]]){
  const r=rel(x.id,y.id);
  activity?r.acts++:r.talks++;if(by==='玩家')r.player++;
  remember(x,y,fight?'fight':'chat',text);
  if(activity&&!fight)r.mem.at(-1).act=activity;
 }
 evolve(a,b);evolve(b,a);
}

/* ── 自主行動 ── */
const STATE_NAME={idle:'發呆',walk:'走動中',sit:'坐著休息',sleep:'睡覺',read:'閱讀',observe:'觀察中',chat:'交談中',together:'一起活動',organize:'整理中',explore:'探索中',play:'玩耍中',work:'工作中',seek:'尋找同伴'};
let furnOn=k=>!S.room.off.includes(k);
function go(c,x,y,goal){c.state='walk';c.until=now()+120;c.goal={...goal,x:clamp(x,6,94),y:clamp(y,58,96)}}
function doAct(c,act,where='',quiet=false){
 c.state=act;c.goal=null;c.bed=null;
 const dur={sleep:60,read:40,sit:30,observe:15,idle:12,chat:10,together:30,organize:25,explore:15,play:30,work:40,seek:12}[act]||15;
 c.until=now()+dur+(Math.random()*dur*.6|0);
 if(!quiet){
  const t={sleep:'睡覺了',read:'開始閱讀',sit:'坐下休息',idle:'站著發呆',organize:'整理東西',explore:'到處探索',play:'玩了起來',work:'認真工作'}[act];
  if(t&&(act!=='idle'||Math.random()<.3))log('daily',[c.id],`${c.name} ${where?'在'+where:''}${t}。`);
 }
}
function arrive(c){
 const g=c.goal;if(!g){doAct(c,'idle');return}
 c.goal=null;
 if(g.ev){const ev=S.events.find(e=>e.id===g.ev),b=g.b?ch(g.b):null;if(ev&&(!g.b||b))playEvent(ev,c,b);else doAct(c,'idle','',true);return}
 if(g.partner){
  const o=ch(g.partner);
  if(!o){doAct(c,'idle');return}
  if(Math.hypot(c.x-o.x,c.y-o.y)>20){doAct(c,'idle');return}
  if(g.observe){doAct(c,'observe','',true);say(c,speak(c,pool('b','觀察',c),o),7);log('daily',[c.id,o.id],`${c.name} 在一旁觀察 ${o.name}。`);return}
  const wasSleeping=o.state==='sleep';
  meet(c,o,{by:g.by||'自主',activity:g.activity});
  doAct(c,g.activity?'together':'chat','',true);
  if(!wasSleeping){o.goal=null;doAct(o,g.activity?'together':'chat','',true)}
 }else{
  doAct(c,g.act,g.where);
  if(g.act==='sleep')c.bed=g.furn||null;
  const o=g.seek&&ch(g.seek);
  if(o){say(c,speak(c,pool('b','尋找同伴',c),o),8);c.until=now()+6;log('daily',[c.id,o.id],`${c.name} 在找 ${o.name}。`)}
 }
}
function decide(c){
 const night=S.minute>=1320||S.minute<420;
 const others=S.chars.filter(o=>o!==c);
 const w={wander:20,idle:12,sit:10,sleep:night?60:5,read:10,observe:others.length?7:0,organize:6,explore:8,play:8,work:6,approach:others.length?20:0};
 const mod=(t,o)=>{if(has(c,t))for(const k in o)w[k]*=o[k]};
 mod('慵懶',{sleep:2.2,sit:2,wander:.5});mod('活潑',{wander:2,approach:1.5,sleep:.6});mod('好奇',{observe:2.5,wander:1.4});
 mod('認真',{read:2.5,idle:.6});mod('內向',{read:1.6,approach:.55});mod('主動',{approach:2.2});mod('被動',{approach:.35,idle:1.5});
 mod('怕生',{approach:.6,observe:1.8});mod('健談',{approach:1.7});mod('開朗',{approach:1.3});mod('冷淡',{approach:.6});
 mod('獨處',{approach:.3,observe:.5,read:1.5});mod('依賴',{approach:2});mod('保護欲',{observe:1.8,approach:1.3});mod('競爭型',{play:1.8,work:1.5});
 mod('認真',{work:2.5,organize:2,play:.6});mod('好奇',{explore:2.5});mod('活潑',{play:2.2,explore:1.5});mod('慵懶',{work:.3,organize:.3});
 const mood=moodOf(c);
 if(mood==='疲倦'){w.sleep*=3;w.sit*=2}if(mood==='生氣'||mood==='難過')w.approach*=.3;if(mood==='無聊'){w.approach*=2;w.play*=2}
 if(others.some(o=>isRel(rel(c.id,o.id),'戀人','單戀','曖昧','摯友','宿敵')))w.approach*=1.5;
 let n=Math.random()*Object.values(w).reduce((a,b)=>a+b,0),pick='idle';
 for(const k in w){n-=w[k];if(n<=0){pick=k;break}}
 /* 剛互動過就先離開，並記下對方仍在做什麼 */
 if(c.state==='chat'&&pick!=='idle'){
  const o=others.find(o=>Math.hypot(c.x-o.x,c.y-o.y)<16);
  if(o&&['read','sit','sleep'].includes(o.state))log('daily',[c.id,o.id],`${c.name} 離開了，${o.name} 繼續${STATE_NAME[o.state]}。`);
 }
 if(pick==='approach'||pick==='observe'){
  const weights=others.map(o=>{const r=rel(c.id,o.id);let v=(r.aff<20?.2:r.aff<40?.5:1)+r.aff/50+Math.max(...relsOf(r).map(l=>({戀人:5,單戀:5,曖昧:4,摯友:3,青梅竹馬:2,宿敵:3,競爭對手:2})[l]||0));if(has(c,'怕生')&&r.int<25)v*=.3;return v});
  let m=Math.random()*weights.reduce((a,b)=>a+b,0),i=0;while((m-=weights[i])>0)i++;
  const o=others[i],r=rel(c.id,o.id),side=c.x<o.x?-1:1;
  /* 離得遠時，先四處找一下 */
  if(pick==='approach'&&c.state!=='seek'&&Math.abs(c.x-o.x)>35&&Math.random()<.3){
   go(c,(c.x+o.x)/2,60+Math.random()*30,{act:'seek',seek:o.id});return}
  if(pick==='observe'){go(c,o.x+side*18,o.y,{partner:o.id,observe:true});return}
  /* 戀人、摯友有時會直接一起休息 */
  const act=r.int>=40&&isRel(r,'戀人','摯友','曖昧','青梅竹馬')&&Math.random()<.35?(furnOn('sofa')?'一起在沙發上休息':'一起坐著休息'):null;
  if(act&&furnOn('sofa')){o.goal=null;go(o,FURN.sofa.use[0]+6,FURN.sofa.use[1],{act:'sit',where:'沙發'});go(c,FURN.sofa.use[0]-6,FURN.sofa.use[1],{partner:o.id,activity:act})}
  else go(c,o.x+side*10,o.y,{partner:o.id,activity:act});
  return;
 }
 if(pick==='wander'){go(c,8+Math.random()*84,60+Math.random()*36,{act:'idle'});return}
 if(pick==='explore'){go(c,8+Math.random()*84,60+Math.random()*36,{act:'explore'});return}
 const bases={organize:['shelf'],work:['table'],play:['rug'],sleep:['bed'],sit:['sofa','rug'],read:['shelf','table']}[pick];
 const found=bases&&findFurn(c,pick,bases);
 if(found){
  const f=FURN[found.k];
  go(c,f.use[0]+found.busy*9*(f.use[0]>50?-1:1),f.use[1],{act:pick,where:f.name,furn:found.k});
 }else doAct(c,pick);
}
function step(){
 tickN++;
 S.chars.forEach(c=>{if(c.next&&tickN>=c.next.at)say(c,c.next.text,c.next.ticks);
  else if(c.bt>0&&!--c.bt)c.bubble='';if(c.ft>0&&!--c.ft){c.fx='';c.anim=''}});
 if(!S.speed)return;
 S.minute+=S.speed/120;
 tickEvents();
 if(S.minute>=1440){S.minute-=1440;S.day++;newDay()}
 for(const c of S.chars){
  if(c.id===dragId)continue;
  if(c.state==='walk'){
   if(!c.goal||(c.goal.partner&&now()>c.until)){doAct(c,'idle','',true);continue}
   if(c.goal.partner){const o=ch(c.goal.partner);if(o){const d=c.goal.observe?18:10;c.goal.x=clamp(o.x+(c.x<o.x?-d:d),6,94);c.goal.y=o.y}}
   const dx=c.goal.x-c.x,dy=c.goal.y-c.y,d=Math.hypot(dx,dy),v=1.8*S.speed;
   if(Math.abs(dx)>.5)c.dir=Math.sign(dx);
   if(d>.01)c.face=Math.abs(dx)>.5?Math.sign(dx):0; // 傾斜方向：左 -1、右 1、直上直下 0
   // 到點後多等一次更新，讓 .75s 的位移動畫走完再切換動作
   if(d<.01){if((c.settle=(c.settle||0)+1)>1){c.settle=0;arrive(c)}}else{c.settle=0;if(d<=v){c.x=c.goal.x;c.y=c.goal.y}else{c.x+=dx/d*v;c.y+=dy/d*v}}
  }else if(S.settings.autoAI&&now()>=c.until){decide(c)}
  if(S.settings.autoAI&&c.bt<=0&&!c.next&&Math.random()<.008*S.speed){
   const lonely=now()-(c.touched??540)>360&&!['sleep','walk'].includes(c.state);
   say(c,lonely&&Math.random()<.2?evLine(c,'沒人互動'):lineFor(c),7);
  }
  if(Math.random()<.004*S.speed&&!moodOf(c)&&c.state!=='sleep'){
   if(S.minute>=1290||S.minute<360)setMood(c,'疲倦');
   else if(c.state==='idle')setMood(c,'無聊',60);
   const far=S.chars.find(o=>{if(o===c)return false;const r=rel(c.id,o.id);return r.last&&S.day-r.last>=2&&r.aff>=50});
   if(far){say(c,evLine(c,'冷落',far),9);setMood(c,'難過',60)}
  }
 }
}
/* 太久沒互動會慢慢疏遠 */
function newDay(){
 for(const k in S.rel){const r=S.rel[k],[a,b]=k.split('>').map(ch);
  if(!a||!b||!r.met||S.day-r.last<3||Math.random()>=.3)continue;
  r.aff=clamp(r.aff-1);evolve(a,b,false)}
}
let view='room',clicks=[],dragId=null,draft=null,edCat='髮型',edKey='bangs',relTab='manage',F={char:'all',type:'all',day:'all',q:'',from:0,to:23},toastT;
function toast(m){const t=$('toast');t.textContent=m;t.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>t.style.opacity=0,2600)}
const opts=(list,cur)=>list.map(([v,t])=>`<option value="${esc(v)}" ${String(v)===String(cur)?'selected':''}>${esc(t)}</option>`).join('');
const btn=(act,text,arg='',cls='')=>`<button data-act="${act}" data-arg="${esc(arg)}" class="${cls}">${text}</button>`;

function save(manual){
 try{localStorage.setItem(KEY,JSON.stringify(S));if(manual)toast('進度已儲存')}
 catch(e){if(manual)toast('瀏覽器無法儲存，請改用「匯出存檔」')}
}
/* 清理讀入的資料，避免壞檔或惡意內容 */
function clean(d){
 if(!d||!Array.isArray(d.chars))throw new Error('格式不符');
 const okId=s=>/^\w+$/.test(s);
 const base={db:{},events:[],day:1,minute:540,speed:1,sel:'',settings:{autoAI:true,autoRomance:true},room:{theme:'pink',off:[]},rel:{},diary:[],seen:{}};
 d={...base,...d,v:3};
 /* 舊版台詞：只保留玩家改過的部分 */
 for(const [old,def,cat] of [[d.lines,DEF_LINES,'p'],[d.situ,DEF_SITU,'r']])
  for(const k in old||{})if(DB[cat][k]&&def[k]&&old[k].join()!==def[k].join())(d.db[cat]??={})[k]=old[k];
 delete d.lines;delete d.situ;
 for(const k in d.images||{})if(/^\w+$/.test(k)&&okImg(d.images[k]))putImg(k,d.images[k]);delete d.images;
 d.events=(d.events||[]).filter(Boolean).map(cleanEvent);
 for(const c in d.db)for(const k in d.db[c]){const v=d.db[c][k];if(!DB[c]?.[k]||!Array.isArray(v))delete d.db[c][k];else d.db[c][k]=v.map(String)}
 d.day=+d.day||1;d.minute=+d.minute||0;d.speed=[0,.5,1,2,3,5].includes(d.speed)?d.speed:1;
 if(!THEMES[d.room.theme])d.room.theme='pink';
 d.room.scale=clamp(+d.room.scale||1.5,.5,2);
 d.room.fscale=clamp(+d.room.fscale||d.room.scale,.5,2);
 d.room.adj=Object.fromEntries(Object.entries(d.room.adj||{}).filter(([k])=>FURN[k]).map(([k,j])=>[k,{s:clamp(+j?.s||100,30,200),dx:clamp(+j?.dx||0,-30,30),dy:clamp(+j?.dy||0,-30,30)}]));
 d.room.img=Object.fromEntries(Object.entries(d.room.img||{}).filter(([k,v])=>FURN[k]&&/^\w+$/.test(v)));
  cleanRoom(d.room);
 d.chars=d.chars.filter(c=>c&&okId(c.id)).map(c=>{
  const look={...BASE_LOOK,...c.look};
  const custom={};for(const k in look.custom){const u=look.custom[k];if(BOX[k]&&/^\w+$/.test(u?.img))custom[k]={img:u.img,dx:clamp(+u.dx||0,-30,30),dy:clamp(+u.dy||0,-30,30),s:clamp(+u.s||100,30,200),v:u.v?2:0,...(Array.isArray(u.b)&&u.b.length===4&&u.b.every(Number.isFinite)?{b:u.b}:{})}}
  look.custom=custom;look.faceOff=(Array.isArray(look.faceOff)?look.faceOff:[]).filter(m=>FACES[m]);
  for(const k in look){if(k==='custom'||k==='order'||k==='faceOff'||k==='paper'||k==='pc')continue;const bad=/Color$|^skin$/.test(k)?!/^#[0-9a-f]{6}$/i.test(look[k]):!(PARTS[k]&&look[k] in PARTS[k][3]);if(bad)look[k]=BASE_LOOK[k]}
  return {...newChar('',{},[]),...c,...cleanTalk(c),name:String(c.name||'無名'),look,traits:(c.traits||[]).filter(t=>TRAITS.includes(t)),lines:(c.lines||[]).map(String),only:(c.only||[]).filter(okId),x:+c.x||50,y:clamp(+c.y||75,58,96),goal:null,next:null,recent:[],touched:undefined,mood:MOODS[c.mood?.k]?{k:c.mood.k,until:+c.mood.until||0}:null,memories:(c.memories||[]).map(m=>({t:+m.t||0,item:String(m.item||'')})),state:'idle',until:0,bubble:'',bt:0,fx:'',ft:0,anim:''};
 });
 for(const k in d.rel){const r=d.rel[k];d.rel[k]={label:'陌生人',custom:'',clash:0,talks:0,acts:0,player:0,met:false,spoke:false,platonic:false,last:0,gainDay:0,gain:0,mem:[],hist:[],...r,aff:clamp(+r.aff||0),int:clamp(+r.int||0),extra:(Array.isArray(r.extra)?r.extra:[]).filter(x=>LABELS.includes(x))};
  d.rel[k].init=LABELS.includes(r.init)?r.init:LABELS.includes(r.label)?r.label:'陌生人'}
 d.diary.forEach(e=>{e.min=+e.min||0;e.day=+e.day||1;e.chars=(e.chars||[]).filter(okId);if(!okId(e.id))e.id=uid();if(!TYPES[e.type])e.type='daily'});
 return d;
}
/* 舊版 (v2) 存檔轉換 */
function fromOld(o){
 const map={braid:{back:'short',braid:'one'},twintail:{back:'short',tie:'twin'},ponytail:{back:'short',tie:'pony'},bun:{back:'short',tie:'bun'},none:{back:'short'}};
 const chars=o.characters.map(c=>{const k=c.look||{},L={...BASE_LOOK,hairColor:k.hairColor,eyeColor:k.eyeColor,skin:k.skinColor,expr:k.expression,neck:'none'};
  Object.assign(L,map[k.backHair]||{back:k.backHair});
  if(k.frontHair==='ahoge'){L.ahoge='one';L.bangs='airy'}else L.bangs=k.frontHair;
  const oc=k.outfitColor;
  if(k.outfit==='dress'||k.outfit==='gothic'){L.dress=k.outfit==='dress'?'school':'gothic';L.dressColor=oc}
  else if(k.outfit==='hoodie'){L.coat='jacket';L.coatColor=oc}
  else if(k.outfit==='overall'){L.bottom='pants';L.bottomColor=oc}
  else{L.top=k.outfit;L.topColor=oc}
  Object.assign(L,{cat_ears:{ears:'cat'},bunny_ears:{ears:'bunny'},horns:{horns:'devil'},halo:{halo:'gold'},wings:{wings:'angel'}}[k.special]);
  Object.assign(L,{beret:{hat:'beret',hatColor:oc},glasses:{glasses:'round'},ribbon:{orn:'ribbon'},headphone:{orn:'phones'},bandaid:{mark:'bandaid'}}[k.accessory]);
  return {id:c.id,name:c.name,look:L,traits:c.traits,lines:c.customLines,x:c.x,y:75}});
 const rels={};for(const k in o.relations){const r=o.relations[k];rels[k.replace('->','>')]={label:r.label,aff:r.affinity,int:r.intimacy,met:true,spoke:true}}
 return clean({day:o.day,minute:o.minute,sel:o.selectedCharId,settings:o.settings,chars,rel:rels,
  diary:(o.diary||[]).slice().reverse().map(e=>({id:uid(),day:e.day,min:(+e.time.slice(0,2))*60+(+e.time.slice(3)),type:e.type,chars:e.chars,text:e.text}))});
}
function load(){
 try{const a=localStorage.getItem(KEY);if(a){S=clean(JSON.parse(a));return}
  const o=localStorage.getItem(OLD_KEY);if(o){S=fromOld(JSON.parse(o));return}}catch(e){console.warn(e)}
 defaults();
}

/* ── 房間 ── */
const nodes=new Map();
const scaleOf=()=>S.room.scale||1.5;
function drawRoom(){
 applyRange();applyPos();
 const st=$('stage').style;
 paintRoom(THEMES[S.room.theme]);st.setProperty('--s',scaleOf());
 $('furns').innerHTML=Object.entries(FURN).filter(([k])=>furnOn(k)).map(([k,f])=>{
  const img=IMG[S.room.img?.[k]],[,,vw,vh]=f.art.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  const j=((img||f.extra)&&S.room.adj?.[k])||{s:100,dx:0,dy:0};
  /* 寬度同時受房間寬、高限制，並保持在畫面內 */
  const w=`min(calc(${f.w*fscaleOf()}cqw * var(--fk,1.5)), ${f.y0*.96*vw/vh}cqh, 92cqw)`;
  return `<div class="furn" data-act="furn" data-arg="${k}" title="${f.name}" style="left:calc(clamp(${w} / 2, ${f.x}cqw, 100cqw - ${w} / 2) + ${j.dx}cqw);top:${f.y+j.dy}%;width:calc(${w} * ${j.s/100});z-index:${k==='rug'?1:Math.round(f.y+j.dy)}">${img?`<img src="${img}" alt="" draggable="false" style="max-height:${f.y0*.96*j.s/100}cqh;object-fit:contain;object-position:bottom">`:f.art}</div>`}).join('');
}
function syncChars(){
 for(const [id,n] of nodes)if(!ch(id)){n.remove();nodes.delete(id)}
 for(const c of S.chars){
  let n=nodes.get(c.id);
  if(!n){n=document.createElement('div');n.dataset.id=c.id;n.innerHTML='<div class="bubble"></div><div class="fx"></div><div class="body"></div><span class="nm"></span>';$('chars').append(n);nodes.set(c.id,n)}
  const [bub,f,body,nm]=n.children,ff=furnFace(c),mood=ff?(ff==='平常'?'':ff):moodOf(c),look=ff?{...c.look,faceOff:[]}:c.look,wave=c.anim==='wave',key=JSON.stringify([look,mood,wave&&c.animSeq]);
  if(n.look!==key){body.innerHTML=doll(look,'',mood,wave);n.look=key}
  n.className=`chibi ${c.anim||c.state} ${c.id===S.sel?'sel':''} ${c.state==='walk'?'moving':''} ${c.dir<0?'goLeft':''}`;
  // 有新動作時讓動畫從頭播放（同一個動作連續觸發也一樣）
  if(n.seq!==c.animSeq){n.seq=c.animSeq;body.style.animation='none';void body.offsetWidth;body.style.animation=''}
  const bedZ=tuckIn(c,n);
  n.style.cssText=`left:${c.x}%;top:${c.y}%;z-index:${c.id===dragId?400:Math.max(bedZ,Math.round(c.y))+(c.bubble?100:0)}${c.id===dragId?';transition:none':''}`;
  nm.textContent=c.name;bub.textContent=c.bubble;f.textContent=c.fx||({sleep:'💤',read:'📖',organize:'🧹',play:'🎲',work:'✏️',explore:'🔍',seek:'👀'}[c.state])||MOODS[moodOf(c)]||'';
 }
}
function initDrag(){
 const layer=$('chars'),stage=$('stage');let moved=false,start;
 layer.addEventListener('pointerdown',e=>{
  const n=e.target.closest('.chibi');if(!n)return;e.preventDefault();
  dragId=n.dataset.id;moved=false;start=[e.clientX,e.clientY];n.setPointerCapture(e.pointerId);select(dragId);
 });
 layer.addEventListener('pointermove',e=>{
  if(!dragId)return;if(!moved&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>6){moved=true;closeModal();const d=ch(dragId);say(d,evLine(d,'拖曳'),8);setMood(d,'驚訝',20)}if(!moved)return;
  const r=stage.getBoundingClientRect(),c=ch(dragId);c.touched=now();
  c.x=clamp((e.clientX-r.left)/r.width*100,6,94);c.y=clamp((e.clientY-r.top)/r.height*100+6,58,96);c.goal=null;c.state='idle';syncChars();
 });
 const end=e=>{
  if(!dragId)return;const c=ch(dragId);dragId=null;
  if(moved){
   c.until=now()+15;
   const o=S.chars.filter(o=>o!==c).map(o=>[Math.hypot(c.x-o.x,c.y-o.y),o]).sort((a,b)=>a[0]-b[0])[0];
   if(o&&o[0]<13){meet(c,o[1],{by:'玩家',placed:true});doAct(c,'chat','',true);if(o[1].state!=='sleep')doAct(o[1],'chat','',true)}
   save();refresh();
  }else if(e.type==='pointerup'){
   const t=Date.now();
   c.touched=now();
   clicks=[...clicks.filter(x=>x[0]===c.id&&t-x[1]<2500),[c.id,t]];
   // 每點一下都重新小跳一次
   if(c.state!=='sleep'){c.anim='gift';c.ft=3;c.animSeq=(c.animSeq||0)+1}
   if(clicks.length>=4){say(c,evLine(c,'連續點擊'),9);setMood(c,has(c,'容易生氣')?'生氣':'害羞',40)}
   else if(c.state!=='sleep')say(c,evLine(c,'點擊'),7);
  }
  syncChars();
 };
 layer.addEventListener('pointerup',end);layer.addEventListener('pointercancel',end);
}
function select(id){S.sel=id;refresh();syncChars()}

/* ── 側欄與下方列 ── */
const setHTML=(id,h)=>{const e=$(id);if(e._h!==h){e._h=h;e.innerHTML=h}};
function refresh(){
 setHTML('left',btn('add','＋ 新增角色','','on')+S.chars.map(c=>`<button class="citem ${c.id===S.sel?'on':''}" data-act="sel" data-arg="${c.id}">${doll(c.look)}<span>${esc(c.name)}<br><span class="muted">${c.traits.slice(0,2).join('、')}</span></span></button>`).join('')+'<p class="muted">拖曳角色可移動，拖到另一人身旁會互動。點一下開選單，點兩下看詳情。</p>');
 const c=ch(S.sel);
 setHTML('right',c?info(c):'<p class="muted">尚未選擇角色</p>');
 setHTML('bar',c?`<b>${esc(c.name)}</b>${actions(c)}<button id="infoBtn" data-act="details">📋 觀察狀態</button>${btn('furnAdd','🪑 新增家具')}`:'<span class="muted">點選角色開始互動</span>'+btn('furnAdd','🪑 新增家具'));
}
const actions=()=>btn('pat','✋ 摸頭')+btn('wave','👋 揮手')+btn('talk','💬 對話')+btn('gift','🎁 送禮')+btn('invite','🤝 邀請活動')+btn('edit','✏️ 編輯');
function info(c){
 const others=S.chars.filter(o=>o!==c);
 return `<div style="text-align:center"><div style="width:80px;margin:auto">${doll(c.look)}</div><b>${esc(c.name)}</b><br><span class="tag">${STATE_NAME[c.state]}</span> ${moodOf(c)?`<span class="tag">${MOODS[moodOf(c)]} ${moodOf(c)}</span>`:''}<div class="muted">${c.traits.join('・')||'無性格標籤'}</div></div>
 <h3>${esc(c.name)} 眼中的大家</h3>`+(others.map(o=>{const r=rel(c.id,o.id),m=r.mem.at(-1);return `<div class="card" style="padding:8px;margin:0"><b>${esc(o.name)}</b> <span class="tag rel">${esc(labelOf(r))}</span>
 <div class="muted">好感 ${r.aff}（${stageOf(AFF_STAGES,r.aff)}）</div><div class="meter"><i style="width:${r.aff}%"></i></div><div class="muted">親密 ${r.int}（${stageOf(INT_STAGES,r.int)}）</div><div class="meter"><i style="width:${r.int}%;background:#fbbf24"></i></div>${m?`<div class="muted">最近：${esc(m.text)}</div>`:''}</div>`}).join('')||'<p class="muted">還沒有其他角色</p>');
}
function modal(html,sheet){$('modal').className=sheet?'sheet':'';$('mbox').innerHTML=html+`<div style="margin-top:12px;text-align:right">${btn('close','關閉')}</div>`;$('modal').hidden=false}
/* 內建的確認／輸入視窗：瀏覽器的 confirm()、prompt() 在內嵌預覽中會被擋掉 */
let dlg=null;
function ask(text,onOk,input){
 dlg=onOk;$('modal').className='';
 $('mbox').innerHTML=`<p style="margin-bottom:10px">${esc(text)}</p>${input?'<input type="text" id="dlgIn" maxlength="8" style="width:100%;margin-bottom:10px">':''}<div class="row" style="justify-content:flex-end">${btn('close','取消')}${btn('ok','確定','','on')}</div>`;
 $('modal').hidden=false;$('dlgIn')?.focus();
}
const closeModal=()=>$('modal').hidden=true;
const menu=c=>modal(`<h2>${esc(c.name)}</h2><p class="muted">${STATE_NAME[c.state]}</p><div class="row">${actions()+btn('details','📋 觀察狀態')}</div>`,true);
const details=c=>modal(info(c)+`<div class="row">${btn('edit','✏️ 編輯角色','','on')}</div>`);

const GIFTS={'🍰 草莓蛋糕':['開朗','慵懶','活潑'],'📚 故事書':['認真','內向','好奇'],'🧸 玩偶':['怕生','容易害羞','溫柔'],'☕ 熱可可':['冷淡','情緒穩定','被動'],'🎲 桌遊':['主動','健談','活潑'],'🌷 一束花':['溫柔','傲嬌','容易生氣']};
const ACTIVITIES=['一起喝下午茶','一起看書','一起玩遊戲','一起聊天散步','一起整理房間'];
function playerAct(kind,arg){
 const c=ch(S.sel);if(!c)return;
 if(kind==='gift'&&!arg){modal(`<h2>送什麼給 ${esc(c.name)}？</h2><div class="row">${gifts().map(g=>btn('gift',esc(g),g)).join('')}</div>`);return}
 if(kind==='invite'){
  const others=S.chars.filter(o=>o!==c);
  if(!others.length){toast('至少要兩名角色');return}
  if(!arg){modal(`<h2>讓 ${esc(c.name)} 邀請誰？</h2><select id="invWho">${opts(others.map(o=>[o.id,o.name]),'')}</select><div class="row" style="margin-top:8px">${ACTIVITIES.map(a=>btn('invite',a,a)).join('')}</div>`);return}
  const o=ch($('invWho').value);closeModal();
  if(o.state==='sleep'){toast(`${o.name} 正在睡覺，晚點再邀請吧`);return}
  if(rel(o.id,c.id).aff<20&&Math.random()<.7){say(o,speak(o,['……不了。','現在不想。'],c),9);log('social',[c.id,o.id],`${o.name} 拒絕了 ${c.name} 的邀請。`);toast(`${o.name} 拒絕了邀請`);save();return}
  go(c,o.x+(c.x<o.x?-10:10),o.y,{partner:o.id,activity:arg,by:'玩家'});if(!S.speed){c.x=c.goal.x;c.y=c.goal.y;arrive(c)}
  else{o.goal=null;if(o.state!=='sleep')doAct(o,'idle','',true)}
  save();refresh();syncChars();toast(`${c.name} 去邀請 ${o.name} ${arg}`);return;
 }
 closeModal();c.touched=now();
 if(c.state==='sleep'&&kind!=='pat'){c.until=now();c.state='idle';log('daily',[c.id],`${c.name} 被你叫醒了。`)}
 if(kind==='pat'){fx(c,'💕','pat');setMood(c,has(c,'容易害羞')||has(c,'傲嬌')||has(c,'怕生')?'害羞':'開心',60);say(c,has(c,'傲嬌')?'不、不要隨便摸啦！':has(c,'容易害羞')||has(c,'怕生')?'嗚……好害羞。':'嘿嘿，好舒服～');log('daily',[c.id],`你摸了摸 ${c.name} 的頭。`)}
 if(kind==='wave'){fx(c,'👋','wave');c.ft=4;say(c,has(c,'冷淡')?'……嗯。':'嗨嗨！');log('daily',[c.id],`你向 ${c.name} 揮手。`)}
 if(kind==='talk'){const l=lineFor(c);say(c,l,10);log('daily',[c.id],`${c.name} 對你說：「${l}」`)}
 if(kind==='gift')giftReact(c,arg);
 save();refresh();syncChars();
}
const furnSize=k=>FURN[k].art.match(/viewBox="0 0 (\d+) (\d+)"/).slice(1).map(v=>v*6);
function furnClick(k){
 const f=FURN[k],c=ch(S.sel),verb={sleep:'睡覺',read:'看書',sit:'坐下',observe:'看看',play:'玩耍'}[f.act];
 const has=!!IMG[S.room.img?.[k]],j=S.room.adj?.[k]||{s:100,dx:0,dy:0},[w,h]=furnSize(k);
 modal(`<h2>${f.name}</h2><p>${f.desc}</p>${c&&verb?`<div class="row" style="margin-top:8px">${btn('use',`讓 ${esc(c.name)} 去${verb}`,k,'on')}</div>`:''}
 ${verb?faceSel(k,c):''}
 ${f.extra?`<div class="row">${btn('furnRemove','🗑 移除這件家具',k)}</div>`:''}
 <div class="card" style="margin:10px 0 0;border-style:dashed"><b>🖼 自訂圖片</b><div class="muted">建議大小 ${w} × ${h} px，透明背景 PNG 效果最好。</div>
 <input type="file" data-furn="${k}" accept="image/png,image/jpeg,image/webp,image/gif" style="margin-top:6px;max-width:100%">
 ${has||f.extra?[['s','大小 %',30,200],['dx','左右',-30,30],['dy','上下',-30,30]].map(([p,n,a,b])=>`<label class="set"><span style="width:60px">${n}</span><input type="range" data-fadj="${p}" data-k="${k}" min="${a}" max="${b}" value="${j[p]}"></label>`).join('')+(has?btn('furnClear',f.base===''?'移除圖片':'還原預設圖片',k):''):''}
 <h3>依檔名一鍵置入（可多選）</h3><p class="muted">檔名用家具名，例如 ${Object.values(FURN).map(x=>x.name).join('、')}。</p><input type="file" id="bulkF" multiple accept="image/*" style="max-width:100%"></div>`);
}
function useFurn(k){
 const c=ch(S.sel),f=FURN[k];closeModal();
 go(c,f.use[0],f.use[1],{act:f.act,where:f.name,furn:k});if(!S.speed){c.x=f.use[0];c.y=f.use[1];arrive(c)}
 if(f.act==='observe')log('daily',[c.id],`${c.name} 走去看${f.name}。`);
 toast(`${c.name} 往${f.name}走去`);
}

/* ── 角色編輯 ── */
function openEditor(){
 const c=ch(S.sel)||S.chars[0];
 draft=c?structuredClone({id:c.id,name:c.name,look:c.look,traits:c.traits,lines:c.lines,romance:c.romance,only:c.only,db:c.db||{},tic:c.tic,taboos:c.taboos||[],w:c.w||{},callPlayer:c.callPlayer||'',bday:c.bday||'',likeText:c.likeText||'',dislikeText:c.dislikeText||'',taste:{...c.taste},pRel:c.pRel||'普通朋友',pAff:c.pAff??50,pInt:c.pInt??30,nicks:Object.fromEntries(S.chars.filter(o=>o!==c).map(o=>[o.id,rel(c.id,o.id).nick||'']))}):null;
}
function renderEditor(){
 const v=$('v-editor');
 if(!draft||!ch(draft.id))openEditor();
 if(!draft){v.innerHTML='<p>還沒有角色。</p>'+btn('add','＋ 新增角色','','on');return}
 const cats=[...new Set(Object.values(PARTS).map(p=>p[0])),'表情','資料與性格','台詞與說話'];
 let guide='';
 let body;
 const card=(key,name,note)=>{const u=draft.look.custom?.[key];return `<div class="card" style="margin-top:10px;border-style:dashed"><b>🖼 自訂圖片：${name}</b><div>建議上傳大小：<b>${sizeOf(key)[0]} × ${sizeOf(key)[1]} px</b></div>${rangeHTML(key)}<div class="muted">${note}</div><input type="file" id="edUp" accept="image/png,image/jpeg,image/webp,image/gif" style="margin-top:6px;max-width:100%">${u?[['dx','左右',-30,30],['dy','上下',-30,30],['s','大小 %',30,200]].map(([k,n,a,b])=>`<label class="set"><span style="width:60px">${n}</span><input type="range" data-adj="${k}" min="${a}" max="${b}" value="${u[k]}"></label>`).join('')+btn('unUpload','移除自訂圖片'):''}</div>`};
  if(edCat==='表情'){
   if(!FACES[edKey.slice(5)])edKey='face_開心';
   const m=edKey.slice(5),off=draft.look.faceOff||[];guide=edKey;
   body=`<div class="row">${Object.keys(FACES).map(k=>btn('key',k+(off.includes(k)?'（關）':'')+(draft.look.custom?.['face_'+k]?' 🖼':''),'face_'+k,k===m?'on':'')).join('')}</div>
   <div class="row" style="margin-top:8px">${btn('faceToggle',off.includes(m)?'已關閉（點一下開啟）':'已開啟（點一下關閉）',m,off.includes(m)?'':'on')}</div><div class="muted">角色心情為「${m}」時會自動換成這組表情；關閉後維持平常的臉。</div>
   ${card(edKey,'表情－'+m,'整張臉（眼、眉、嘴、裝飾）畫在同一張透明圖上。')}`;
  }
  else if(edCat==='台詞與說話')body=talkPanel();
 else if(edCat==='資料與性格'){
  body=`<h3>名稱</h3><input type="text" id="edName" maxlength="12" value="${esc(draft.name)}">
  ${Object.entries(TRAIT_GROUPS).map(([g,l])=>`<h3>${g}</h3><div class="row">${l.map(t=>btn('trait',t,t,draft.traits.includes(t)?'on':'')).join('')}</div>`).join('')}
  <h3>戀愛設定</h3><select id="edRom">${opts([['free','可自由發展戀愛'],['only','只能和指定對象'],['none','不發展戀愛']],draft.romance)}</select>
  ${draft.romance==='only'?`<div class="row" style="margin-top:6px">${S.chars.filter(o=>o.id!==draft.id).map(o=>btn('only',esc(o.name),o.id,draft.only.includes(o.id)?'on':'')).join('')}</div>`:''}`+profileHTML();
 }else{
  const keys=Object.keys(PARTS).filter(k=>PARTS[k][0]===edCat);
  if(!keys.includes(edKey))edKey=keys[0];
  const [,, col, list]=PARTS[edKey];
  const colors=col==='skin'?SKINS:SWATCH,u=draft.look.custom?.[edKey],can=!!BOX[edKey];
  if(can)guide=edKey;
  const without=k=>{const c={...draft.look.custom};delete c[k];return c};
  body=`<div class="row">${keys.map(k=>btn('key',PARTS[k][1]+(draft.look.custom?.[k]?' 🖼':''),k,k===edKey?'on':'')).join('')}</div>
  ${col?`<div class="row" style="margin-top:8px">${col==='skin'?'膚色':'顏色'} ${colors.map(x=>`<button class="sw ${draft.look[col]===x?'on':''}" data-act="color" data-arg="${x}" style="background:${x}" aria-label="${x}"></button>`).join('')}<input type="color" id="edColor" value="${draft.look[col]}" title="自訂顏色"></div>`:''}
  ${edKey==='skin'?'':`<div class="items">${Object.entries(list).map(([id,n])=>btn('part',doll({...draft.look,[edKey]:id,custom:without(edKey)})+n,id,!u&&draft.look[edKey]===id?'on':'')).join('')}</div>`}
  ${can?`<div class="card" style="margin-top:10px;border-style:dashed"><b>🖼 自訂圖片：${PARTS[edKey][1]}</b>
   <div>建議上傳大小：<b>${sizeOf(edKey)[0]} × ${sizeOf(edKey)[1]} px</b></div>${rangeHTML(edKey)}<div class="muted">透明背景 PNG 效果最好。右側虛線框是圖片的顯示範圍${['side','eyeShape','pupil','brow','wings','horns','ears','shoes','gloves','humanEar','mark','jewel'].includes(edKey)?'；左右兩邊請畫在同一張圖上':''}。</div>
   <input type="file" id="edUp" accept="image/png,image/jpeg,image/webp,image/gif" style="margin-top:6px;max-width:100%">
   ${u?`${[['dx','左右',-30,30],['dy','上下',-30,30],['s','大小 %',30,200]].map(([k,n,a,b])=>`<label class="set"><span style="width:60px">${n}</span><input type="range" data-adj="${k}" min="${a}" max="${b}" value="${u[k]}"></label>`).join('')}${btn('unUpload','移除自訂圖片')}`:''}</div>`:''}`;
 }
 if(['髮型','臉部','服裝配件','特殊配件','其他'].includes(edCat))body+=orderHTML();
 const top=v.scrollTop;
 const names=[...Object.keys(PARTS).filter(k=>BOX[k]).map(k=>PARTS[k][1].replace(/\(.*\)/,'')),...Object.keys(FACES),...Object.values(FURN).map(f=>f.name)];
 const bulkCard=`<details class="card" style="border-style:dashed;margin-top:8px"><summary><b>📂 依檔名一鍵置入圖片</b></summary><input type="file" id="bulk" multiple accept="image/*" style="max-width:100%;margin-top:6px"><div class="muted">可多選。角色圖片置入後請按「儲存」。可用檔名：${names.join('、')}</div></details>`;
  v.innerHTML=`<div class="ed"><div class="card"><div class="row">${cats.map(c=>btn('cat',c,c,c===edCat?'on':'')).join('')}</div><hr style="border:0;border-top:2px dashed #fbd5e0;margin:8px 0">${bulkCard}${body}</div>
 <div id="preview">${doll(draft.look,guide)}<b>${esc(draft.name)}</b><div class="row" style="justify-content:center;margin-top:8px">${btn('random','🎲 隨機')}${btn('saveChar','💾 儲存','','on')}${btn('revert','↩ 還原')}${btn('del','🗑 刪除')}${btn('paper','🧪 實驗素材')}${btn('tpl','⬇ 身體模板')}${btn('tpl','⬇ 模板＋部位框','box')}</div></div></div>`;
 v.scrollTop=top;
}
function randomLook(){
 const l={};
 for(const k in PARTS){const [,,col,list]=PARTS[k],ids=Object.keys(list);
  l[k]=PARTS[k][0]==='身體'?(Math.random()<.8?BASE_LOOK[k]||rnd(ids):rnd(ids)):BASE_LOOK[k]==='none'&&Math.random()<.65?'none':rnd(ids.filter(i=>i!=='none'||BASE_LOOK[k]==='none'));
  if(col&&col!=='skin')l[col]=rnd(SWATCH)}
 l.skin=rnd(SKINS);if(l.bangs==='none')l.bangs='airy';return {...BASE_LOOK,...l};
}
function addChar(){
 const c=newChar(`新角色${S.chars.length+1}`,randomLook(),[rnd(TRAITS)]);
 S.chars.push(c);S.sel=c.id;log('special',[c.id],`${c.name} 搬進了房間。`);
 draft=null;edCat='資料與性格';save();switchView('editor');
}

/* ── 關係 ── */
function renderRelations(){
 const v=$('v-relations'),top=v.scrollTop,tabs=`<div class="row card">${btn('rtab','關係管理','manage',relTab==='manage'?'on':'')}${btn('rtab','關係圖鑑','book',relTab==='book'?'on':'')}<span class="muted">關係是單向的：A→B 與 B→A 分開計算。</span></div>`;
 let h='';
 if(relTab==='book'){
  h=`<div class="card"><h2>已解鎖的關係</h2><div class="row">${LABELS.map(l=>`<span class="tag ${S.seen[l]||Object.values(S.rel).some(r=>isRel(r,l))?'rel':''}">${S.seen[l]||Object.values(S.rel).some(r=>isRel(r,l))?l:'？？？'}</span>`).join('')}</div></div>
  <div class="card" style="overflow:auto"><h2>關係總表（列 → 欄）</h2><table><tr><th></th>${S.chars.map(c=>`<th>${esc(c.name)}</th>`).join('')}</tr>${S.chars.map(a=>`<tr><th>${esc(a.name)}</th>${S.chars.map(b=>a===b?'<td>—</td>':`<td>${esc(labelOf(rel(a.id,b.id)))}<br><span class="muted">${rel(a.id,b.id).aff}／${rel(a.id,b.id).int}</span></td>`).join('')}</tr>`).join('')}</table></div>`;
 }else{
  for(const a of S.chars)for(const b of S.chars){if(a===b)continue;const r=rel(a.id,b.id),id=a.id+'>'+b.id;
   h+=`<div class="card" data-pair="${id}"><b>${esc(a.name)} → ${esc(b.name)}</b>
   <label class="set">初始關係<select data-f="init">${opts(LABELS.map(l=>[l,l]),r.init||'陌生人')}</select></label>
   <label class="set">目前關係<span class="row"><select data-f="label">${opts([...LABELS.map(l=>[l,l]),['*','自訂…']],r.custom?'*':r.label)}</select>${btn('mirror','同步給對方',id)}</span></label>
   ${r.custom?`<span class="tag rel">${esc(r.custom)}</span>`:''}
   <div class="row" style="margin:4px 0"><span class="muted">附加關係</span>${LABELS.filter(l=>!['陌生人','認識',r.label].includes(l)).map(l=>btn('relTag',l,id+'|'+l,(r.extra||[]).includes(l)?'on':'')).join('')}</div>
   ${isRel(r,'主僕','師徒')?`<div class="row">${esc(a.name)} 是 <select data-f="role">${opts(isRel(r,'主僕')?[['junior','僕人'],['senior','主人']]:[['junior','徒弟'],['senior','師父']],r.role||'junior')}</select></div>`:''}
   好感度 <b>${r.aff}</b> <span class="tag">${stageOf(AFF_STAGES,r.aff)}</span><input type="range" data-f="aff" max="100" value="${r.aff}">親密度 <b>${r.int}</b> <span class="tag">${stageOf(INT_STAGES,r.int)}</span><input type="range" data-f="int" max="100" value="${r.int}">
   <div class="muted">${comboHint(r.aff,r.int)}</div>
   <label class="set">允許 ${esc(a.name)} 與 ${esc(b.name)} 發展戀愛關係<input type="checkbox" data-f="love" ${r.platonic?'':'checked'}></label>
   <div class="muted">交談 ${r.talks}・活動 ${r.acts}・玩家安排 ${r.player}・合拍度 ${['很差','不太合','普通','合拍','很合'][compat(a,b)+2]}</div>
   <details><summary class="muted">專屬台詞（只有 ${esc(a.name)} 對 ${esc(b.name)} 會說）</summary><textarea rows="3" data-f="lines" placeholder="每行一句">${esc((r.lines||[]).join('\n'))}</textarea></details>
   <details><summary class="muted">變化歷史與記憶</summary>${r.hist.slice().reverse().map(x=>`<div class="muted">Day ${x.day} ${hm(x.min)}　${esc(x.from)} → ${esc(x.to)}（${x.by}）</div>`).join('')}${r.mem.slice().reverse().map(m=>`<div class="muted">・${esc(m.text)}</div>`).join('')}</details></div>`}
  h=h?`<div class="grid2">${h}</div>`:'<div class="card">至少需要兩名角色。</div>';
 }
 v.innerHTML=`<div class="wrap">${tabs}${h}</div>`;v.scrollTop=top;
}

/* ── 日記 ── */
const TYPES={custom:'自訂事件',daily:'日常',social:'社交',fight:'爭執',rel:'關係變化',special:'特殊事件'};
function renderDiary(){
 const days=[...new Set(S.diary.map(d=>d.day))].sort((a,b)=>b-a);
 const hours=Array.from({length:24},(_,i)=>[i,hm(i*60)]);
 $('v-diary').innerHTML=`<div class="wrap card"><h2>📖 觀察日記</h2><div class="row">
 <select data-d="day">${opts([['all','全部日期'],...days.map(d=>[d,'Day '+d])],F.day)}</select>
 <select data-d="char">${opts([['all','全部角色'],...S.chars.map(c=>[c.id,c.name])],F.char)}</select>
 <select data-d="with">${opts([['all','不限對象'],...S.chars.map(c=>[c.id,'和 '+c.name])],F.with||'all')}</select>
 <select data-d="type">${opts([['all','全部事件'],...Object.entries(TYPES)],F.type)}</select>
 <span>時段</span><select data-d="from">${opts(hours,F.from)}</select>～<select data-d="to">${opts(hours.map(([i])=>[i,hm(i*60+59)]),F.to)}</select>
 <input type="text" data-d="q" placeholder="搜尋內容（按 Enter）" value="${esc(F.q)}">${btn('clear','清空篩選結果')}</div><div id="logs"></div></div>`;
 renderLogs();
}
const filtered=()=>S.diary.filter(d=>(F.day==='all'||d.day==F.day)&&(F.char==='all'||d.chars.includes(F.char))&&(!F.with||F.with==='all'||(d.chars.length>1&&d.chars.includes(F.with)))&&(F.type==='all'||d.type===F.type)&&(d.min/60|0)>=F.from&&(d.min/60|0)<=F.to&&d.text.includes(F.q));
function renderLogs(){
 const l=filtered().reverse();
 $('logs').innerHTML=l.slice(0,300).map(d=>`<div class="log"><b class="muted">D${d.day} ${hm(d.min)}</b><span class="tag ${d.type}">${TYPES[d.type]}</span><span style="flex:1">${esc(d.text)}</span>${btn('delLog','✕',d.id)}</div>`).join('')+(l.length>300?`<p class="muted">僅顯示最新 300 筆（共 ${l.length} 筆），請用篩選縮小範圍。</p>`:l.length?'':'<p class="muted">沒有符合的紀錄。</p>');
}

/* ── 設定 ── */
function renderSettings(){
 const v=$('v-settings'),top=v.scrollTop;
 const open=[...v.querySelectorAll('details[open]')].map(d=>d.id);

 const cats=Object.entries(DB_NAMES).map(([cat,nm])=>`<details id="d_${cat}"><summary>${nm}台詞</summary>${Object.keys(DB[cat]).map(k=>`<h3>${k}（${pool(cat,k).length} 句）</h3><textarea rows="4" data-l="${cat}" data-k="${k}">${esc(pool(cat,k).join('\n'))}</textarea>`).join('')}</details>`).join('');
 v.innerHTML=`<div class="wrap" style="max-width:620px">
 <div class="card"><h2>模擬</h2><label class="set">角色自主行動<input type="checkbox" data-s="autoAI" ${S.settings.autoAI?'checked':''}></label><label class="set">自動戀愛發展<input type="checkbox" data-s="autoRomance" ${S.settings.autoRomance?'checked':''}></label><p class="muted">時間速度在右上角。個別角色的戀愛限制在「角色編輯 → 資料與性格」。</p></div>
 <div class="card"><h2>房間</h2>${[['scale','角色大小',scaleOf()],['fscale','家具大小',fscaleOf()]].map(([id,n,v])=>`<label class="set"><span style="white-space:nowrap">${n}</span><input type="range" id="${id}" min="0.5" max="2" step="0.05" value="${v}"><b>${v}×</b></label>`).join('')}<p class="muted">家具可在房間裡直接拖曳移動。</p>${btn('posReset','家具位置還原')} ${btn('furnAdd','🪑 新增家具')}<p class="muted">1× 是原本大小；小螢幕會自動限制，避免超出畫面。</p><div class="row">${Object.entries(THEMES).map(([k,t])=>btn('theme',t[0],k,S.room.theme===k?'on':'')).join('')}</div><h3>家具（點一下放置或收起）</h3><div class="row">${Object.entries(FURN).map(([k,f])=>btn('toggleFurn',f.name,k,furnOn(k)?'on':'')).join('')}</div><h3>家具自訂圖片</h3>${Object.entries(FURN).map(([k,f])=>`<div class="set"><span>${f.name}${S.room.img?.[k]?' 🖼':''}</span><input type="file" data-furn="${k}" accept="image/*" style="max-width:60%">${S.room.img?.[k]?btn('furnClear','還原',k):''}</div>`).join('')}<div class="set"><span>依檔名一鍵置入</span><input type="file" id="bulkF" multiple accept="image/*" style="max-width:60%"></div></div>
 ${surfaceHTML()}
 ${birthdayHTML()}
 <div class="card"><h2>台詞資料庫</h2><p class="muted">每行一句。{name}＝對方名字，{item}＝禮物，{act}＝活動。離開輸入框即儲存。</p>${cats}${btn('resetLines','還原預設台詞')}</div>
 <div class="card"><h2>管理</h2><div class="row">${btn('goto','角色管理','editor')}${btn('goto','關係與數值','relations')}${btn('goto','日記管理','diary')}</div><h3>存檔</h3><p class="muted">每幾秒自動存在這個瀏覽器。換裝置請用匯出／匯入。</p><div class="row">${btn('save','💾 手動儲存')}${btn('export','⬇ 匯出存檔')}<label>⬆ 匯入 <input type="file" id="imp" accept=".json"></label>${btn('reset','重置全部')}</div></div></div>`;
 open.forEach(id=>$(id).open=true);v.scrollTop=top;
}
const RENDER={events:renderEvents,room:()=>{drawRoom();syncChars()},editor:renderEditor,relations:renderRelations,diary:renderDiary,settings:renderSettings};
const TABS={room:'🛋 房間',editor:'👗 角色編輯',relations:'💗 關係',events:'🎉 事件',diary:'📖 日記',settings:'⚙ 設定'};
function header(){
 $('tabs').innerHTML=Object.entries(TABS).map(([k,t])=>btn('goto',t,k,k===view?'on':'')).join('');
 $('speeds').innerHTML=[[0,'⏸'],[.5,'×0.5'],[1,'×1'],[2,'×2'],[3,'×3'],[5,'×5']].map(([s,t])=>btn('speed',t,s,S.speed===s?'on':'')).join('');
 $('clock').textContent=`Day ${S.day} ${hm(S.minute)}`;
}
function switchView(k){view=k;closeModal();for(const n in TABS)$('v-'+n).hidden=n!==k;header();RENDER[k]();refresh()}

const ACT={
 goto:k=>{if(k==='editor')draft=null;switchView(k)},speed:s=>{S.speed=+s;header()},close:closeModal,
 add:addChar,sel:id=>{select(id);if(view==='editor'){draft=null;renderEditor()}},
 pat:()=>playerAct('pat'),wave:()=>playerAct('wave'),talk:()=>playerAct('talk'),gift:a=>playerAct('gift',a),invite:a=>playerAct('invite',a),
 edit:()=>{draft=null;switchView('editor')},details:()=>details(ch(S.sel)),furn:furnClick,use:useFurn,
 faceToggle:m=>{const o=draft.look.faceOff||[];draft.look.faceOff=o.includes(m)?o.filter(x=>x!==m):[...o,m];renderEditor()},furnClear:k=>{delete S.room.img[k];delete S.room.adj?.[k];save();refresh();drawRoom();renderSettings();if(!$('modal').hidden)furnClick(k)},
  cat:c=>{edCat=c;renderEditor()},key:k=>{edKey=k;renderEditor()},part:id=>{draft.look[edKey]=id;draft.look.custom={...draft.look.custom};delete draft.look.custom[edKey];renderEditor()},
 unUpload:()=>{draft.look.custom={...draft.look.custom};delete draft.look.custom[edKey];renderEditor()},
 talkReset:()=>{delete draft.db[talkCat]?.[talkKey];renderEditor()},
 tabooAdd:()=>{const w=$('tabooWord').value.trim();if(!w){toast('請輸入字詞');return}draft.taboos.push({to:$('tabooTo').value,word:w});renderEditor()},
 tabooDel:i=>{draft.taboos.splice(+i,1);renderEditor()},color:x=>{draft.look[PARTS[edKey][2]]=x;renderEditor()},
 trait:t=>{const i=draft.traits.indexOf(t);i<0?draft.traits.push(t):draft.traits.splice(i,1);renderEditor()},
 only:id=>{const i=draft.only.indexOf(id);i<0?draft.only.push(id):draft.only.splice(i,1);renderEditor()},
 random:()=>{draft.look={...randomLook(),custom:draft.look.custom,order:draft.look.order,paper:draft.look.paper,pc:draft.look.pc,faceOff:draft.look.faceOff};renderEditor()},revert:()=>{draft=null;renderEditor()},
 saveChar:()=>{const c=ch(draft.id);draft.name=draft.name.trim()||c.name;const {nicks,...rest}=structuredClone(draft);Object.assign(c,rest);for(const id in nicks)if(ch(id))rel(c.id,id).nick=nicks[id].trim();save();toast(`已儲存 ${c.name}`);switchView('room')},
 del:()=>{const c=ch(draft.id);ask(`確定刪除「${c.name}」？相關的關係資料會一併移除，日記保留。`,()=>{
  S.chars=S.chars.filter(x=>x!==c);S.events.forEach(e=>{if(e.a===c.id||e.b===c.id)e.on=false});for(const k in S.rel)if(k.split('>').includes(c.id))delete S.rel[k];
  S.chars.forEach(o=>{o.only=o.only.filter(i=>i!==c.id);if(o.goal?.partner===c.id)o.goal=null});
  F.char=F.with='all';S.sel=S.chars[0]?.id||'';draft=null;save();renderEditor();refresh();toast(`已刪除 ${c.name}`)})},
 rtab:t=>{relTab=t;renderRelations()},
 mirror:id=>{const [a,b]=id.split('>').map(ch),r=rel(a.id,b.id),q=rel(b.id,a.id);setLabel(b,a,r.label,'玩家');q.custom=r.custom;q.extra=[...(r.extra||[])];q.aff=r.aff;q.int=r.int;q.role=r.role==='senior'?'junior':'senior';save();renderRelations();refresh()},
 delLog:id=>{S.diary=S.diary.filter(d=>d.id!==id);save();renderLogs()},
 clear:()=>{const l=new Set(filtered());if(l.size)ask(`刪除目前篩選出的 ${l.size} 筆紀錄？`,()=>{S.diary=S.diary.filter(d=>!l.has(d));save();renderDiary()})},
 theme:k=>{S.room.theme=k;save();renderSettings()},
 toggleFurn:k=>{const i=S.room.off.indexOf(k);i<0?S.room.off.push(k):S.room.off.splice(i,1);save();renderSettings()},
 resetLines:()=>ask('還原所有預設台詞？你改過的台詞會消失。',()=>{S.db={};save();renderSettings()}),
 save:()=>save(true),
 export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({...S,images:Object.fromEntries(S.chars.flatMap(c=>Object.values(c.look.custom||{})).concat([S.homes||{a:S.room},...(S.houses||[]).map(h=>h.homes||{})].flatMap(Object.values).flatMap(h=>Object.values(h.img||{}).concat(h.wallImg||[],h.floorImg||[])).map(img=>({img}))).filter(u=>IMG[u.img]).map(u=>[u.img,IMG[u.img]]))})],{type:'application/json'}));a.download=`chibi-save-day${S.day}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)},
 reset:()=>ask('清除所有角色、關係與日記？',()=>{defaults();draft=null;save();switchView('room')}),
 ok:()=>{const f=dlg,v=$('dlgIn')?.value.trim();dlg=null;closeModal();f?.(v)}
};
document.addEventListener('click',e=>{
 if(e.target.id==='modal')return closeModal();
 const t=e.target.closest('[data-act]');if(t)(ACT[t.dataset.act]||EVENT_ACT[t.dataset.act])(t.dataset.arg);
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(draft&&t.id==='edName')draft.name=t.value;
 if(t.dataset.fadj){const k=t.dataset.k;((S.room.adj??={})[k]??={s:100,dx:0,dy:0})[t.dataset.fadj]=+t.value;drawRoom();save()}
 if(t.id==='scale'||t.id==='fscale'){S.room.fscale??=scaleOf();S.room[t.id]=+t.value;t.nextElementSibling.textContent=t.value+'×';drawRoom();save()}
 const lines=()=>t.value.split('\n').map(s=>s.trim()).filter(Boolean);
 if(t.dataset.ev&&evDraft)evDraft[t.dataset.ev]=t.value;
 if(draft){const d=t.dataset;
  if(t.id==='talkLines')(draft.db[talkCat]??={})[talkKey]=lines();
  if(t.id==='ticWords')draft.tic.words=t.value.split(/[、,，\s]+/).filter(Boolean);
  if(t.id==='ticRate')draft.tic.rate=clamp(+t.value||0);
  if(t.id==='callPlayer')draft.callPlayer=t.value;
  if(d.nick)draft.nicks[d.nick]=t.value;
  if(d.w){draft.w[d.w]=+t.value;t.nextElementSibling.textContent=t.value}
  if(d.adj){draft.look.custom[edKey]={...draft.look.custom[edKey],[d.adj]:+t.value};$('preview').querySelector('svg').outerHTML=doll(draft.look,edKey)}
 }
 if(draft&&t.id==='edLines')draft.lines=t.value.split('\n').map(s=>s.trim()).filter(Boolean);
});
document.addEventListener('change',e=>{
 const t=e.target,d=t.dataset;
 if(d.ev){evDraft[d.ev]=t.value;if(['trigger','b'].includes(d.ev))renderEvents();return}
 if(t.id==='edUp'){if(t.files[0])upload(edKey,t.files[0]);return}
 if(t.id==='talkCat'){talkCat=t.value;talkKey='';renderEditor()}
 else if(t.id==='talkKey'){talkKey=t.value;renderEditor()}
 else if(t.id==='ticPos')draft.tic.pos=t.value;
 else if(t.id==='bulk')bulk([...t.files],true);
  else if(t.id==='bulkF')bulk([...t.files],false);
  else if(t.dataset.furn&&t.files[0])furnUpload(t.dataset.furn,t.files[0]);
  else if(t.id==='edColor'){draft.look[PARTS[edKey][2]]=t.value;renderEditor()}
 else if(t.id==='edRom'){draft.romance=t.value;renderEditor()}
 else if(d.d){F[d.d]=d.d==='from'||d.d==='to'?+t.value:t.value;renderLogs()}
 else if(d.s){S.settings[d.s]=t.checked;save()}
 else if(d.l){(S.db[d.l]??={})[d.k]=t.value.split('\n').map(s=>s.trim()).filter(Boolean);save()}
 else if(d.f){
  const [a,b]=t.closest('[data-pair]').dataset.pair.split('>').map(ch),r=rel(a.id,b.id);
  if(d.f==='label'){
   if(t.value==='*'){ask('自訂關係名稱（最多 8 字）',n=>{if(!n)return;r.hist.push({day:S.day,min:S.minute,from:labelOf(r),to:n,by:'玩家'});r.custom=n;log('rel',[a.id,b.id],`（玩家設定）${a.name} 對 ${b.name} 的關係設為「${n}」。`);save();renderRelations();refresh()},true);renderRelations();return}
   else{fitValues(r,t.value);setLabel(a,b,t.value,'玩家')}
  }else if(d.f==='love'){r.platonic=rel(b.id,a.id).platonic=!t.checked}
  else if(d.f==='init'){r.init=t.value;fitValues(r,t.value);setLabel(a,b,t.value,'玩家')}
  else if(d.f==='role'){r.role=t.value;const q=rel(b.id,a.id);if(q.label===r.label)q.role=t.value==='senior'?'junior':'senior'}
  else if(d.f==='lines'){r.lines=t.value.split('\n').map(s=>s.trim()).filter(Boolean);save();return}
  else r[d.f]=+t.value;
  save();renderRelations();refresh();
 }else if(t.id==='imp'&&t.files[0]){
  t.files[0].text().then(x=>{S=clean(JSON.parse(x));draft=null;save();switchView('room');toast('匯入完成')}).catch(()=>toast('無法讀取這個存檔'));
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});

/* ── 身體模板、圖層順序、生日、禮物 ── */
var BODY=['humanEar','headShape','throat','torso','armL','armR','handL','handR','legL','legR','footL','footR'];
/* 由下到上的預設繪製順序 */
var LAYERS={wings:'翅膀',tail:'尾巴',back:'後髮',tie:'束髮',base:'身體與服裝',neck:'領帶／蝴蝶結',jewel:'飾品',face:'五官',side:'鬢髮',bangs:'瀏海',shine:'高光',braid:'編髮',ahoge:'呆毛',orn:'髮飾',glasses:'眼鏡',ears:'動物耳朵',horns:'角',hat:'帽子',halo:'光環'};
/* 舊存檔只記了部分圖層：依原本的先後放回它們的位置，其餘維持預設 */
function orderOf(l){const d=Object.keys(LAYERS),o=Array.isArray(l.order)?[...new Set(l.order.filter(k=>d.includes(k)))]:[];let i=0;return d.map(k=>o.includes(k)?o[i++]:k)}
const layerUsed=(l,k)=>{const p=k==='shine'?'hairShine':k;return !PARTS[p]||l[p]!=='none'||p==='bangs'||!!l.custom?.[p]};
function orderHTML(){const cur=edKey==='hairShine'?'shine':edKey;
 return `<h3>圖層順序（越上面越前面）</h3><div class="muted">只列出目前有穿戴的部位。</div>`+orderOf(draft.look).filter(k=>layerUsed(draft.look,k)).reverse().map(k=>`<div class="set" style="display:flex;justify-content:space-between;align-items:center;padding:3px 6px;border-radius:8px;${k===cur?'background:#f3e8ff':''}"><span>${LAYERS[k]}</span><span>${btn('layerUp','▲',k)} ${btn('layerDown','▼',k)}</span></div>`).join('')+btn('layerReset','還原預設順序')}
/* 和畫面上看得到的下一層交換 */
function moveLayer(k,d){const o=orderOf(draft.look),v=o.filter(x=>layerUsed(draft.look,x)),other=v[v.indexOf(k)+d];if(!other)return;const i=o.indexOf(k),j=o.indexOf(other);[o[i],o[j]]=[o[j],o[i]];draft.look.order=o;renderEditor()}
function exportTemplate(box){
 const src=doll({...draft.look,bodyOnly:true},box&&BOX[edKey]?edKey:'').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1152" ');
 const im=new Image();im.onload=()=>{const cv=document.createElement('canvas');cv.width=800;cv.height=1152;cv.getContext('2d').drawImage(im,0,0);
  const a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download=box?`template-${edKey}.png`:'body-template.png';a.click()};
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src);
}
const PREL=['陌生人','普通朋友','摯友','青梅竹馬','單戀','戀人','宿敵'];
function profileHTML(){const d=draft;return `<h3>生日</h3><input type="date" data-c="bday" value="${d.bday?'2000-'+d.bday:''}">
 <h3>禮物喜惡（點一下切換）</h3><div class="row">${gifts().map(g=>btn('taste',esc(g)+'：'+tasteOf(d,g),g,tasteOf(d,g)==='喜歡'?'on':'')).join('')}</div>
 <label class="set">其他喜歡的事物<input type="text" data-c="likeText" value="${esc(d.likeText)}"></label><label class="set">其他討厭的事物<input type="text" data-c="dislikeText" value="${esc(d.dislikeText)}"></label>
 <h3>與玩家的關係</h3><div class="row">${PREL.map(x=>btn('pRel',x,x,[].concat(d.pRel).includes(x)?'on':'')).join('')}</div>
 ${[['pAff','好感度'],['pInt','親密度']].map(([k,n])=>`<label class="set">${n}（0～100）<input type="number" min="0" max="100" data-c="${k}" value="${d[k]}"></label>`).join('')}`}
function gifts(){return Array.isArray(S.gifts)?S.gifts:(S.gifts=Object.keys(GIFTS))}
function tasteOf(c,g){return c.taste?.[g]||(GIFTS[g]?.some(t=>c.traits.includes(t))?'喜歡':'普通')}
function giftReact(c,g){
 const t=tasteOf(c,g),item=g.replace(/^\p{Extended_Pictographic}\S* /u,'');
 const own=t==='普通'?[]:c.traits.flatMap(x=>pool('gf',x+t,c));
 const line=speak(c,own.length&&Math.random()<.6?own:pool('gf',t,c),undefined,{item});
 const r35=3+(Math.random()*3|0),r23=2+(Math.random()*2|0);
 const [icon,mood,dA,dI]={喜歡:['💖','開心',r35,r23],普通:['🎁','驚訝',1,0],討厭:['💧','難過',-3,-1]}[t];
 fx(c,icon,{喜歡:'giftlove',普通:'gift',討厭:'gifthate'}[t]);say(c,line,12);setMood(c,mood);c.pAff=clamp((c.pAff??50)+dA);c.pInt=clamp((c.pInt??30)+dI);
 c.memories=[{t:now(),item},...(c.memories||[])].slice(0,5);log('special',[c.id],`你送給 ${c.name} ${g}（${t}），對方說：「${line}」`);
}
const player=()=>S.player??={bday:'',yearly:true};
function birthdayHTML(){return `<div class="card"><h2>生日</h2><label class="set">玩家生日<input type="date" data-p="bday" value="${player().bday?'2000-'+player().bday:''}"></label>
 <label class="set">一年只觸發一次<input type="checkbox" data-p="yearly" ${player().yearly?'checked':''}></label>
 <p class="muted">依裝置日期觸發；取消勾選後，生日當天每次開啟遊戲都會觸發。</p><div class="row">${btn('testPB','試播玩家生日')}${btn('testCB','試播目前角色生日')}</div></div>
 <div class="card"><h2>禮物清單（${gifts().length}/10）</h2><div class="row">${gifts().map(g=>btn('giftDel',esc(g)+' ✕',g)).join('')}</div><div class="row" style="margin-top:8px"><input type="text" id="newGift" maxlength="12" placeholder="例如：🍪 手工餅乾">${btn('giftAdd','新增')}</div></div>`}
let busy=0;
function seq(list){busy=Date.now()+list.length*3500+5000;list.forEach(([c,text],i)=>setTimeout(()=>{if(!S.chars.includes(c))return;c.state='idle';c.until=now()+8;say(c,text,10);syncChars()},i*3500))}
const traitLine=(c,cat,o)=>{const l=c.traits.flatMap(t=>pool(cat,t==='活潑'?'開朗':t,c));return speak(c,l.length?l:pool(cat,'開朗',c),o)};
const relGroup=L=>({認識:'陌生人',曖昧:'單戀',競爭對手:'宿敵',亦敵亦友:'宿敵'})[L]||(PREL.includes(L)?L:'普通朋友');
function wishes(c,cat,label,aff,int,o){
 const g=relGroup(label),rl=pool(cat+'r',g,c),out=[];
 if(g!=='陌生人'||!rl.length)out.push(traitLine(c,cat+'p',o));
 if(rl.length)out.push(speak(c,rl,o));
 if(aff>=75)out.push(speak(c,pool('bx','好感高',c),o));
 if(int>=70)out.push(speak(c,pool('bx','親密高',c),o));
 return out.map(t=>[c,t]);
}
function playerBirthday(){
 const list=S.chars.flatMap(c=>wishes(c,'pb',rnd([].concat(c.pRel||'普通朋友')),c.pAff??50,c.pInt??30));
 log('special',S.chars.map(c=>c.id),'🎂 今天是你的生日！'+list.map(([c,t])=>`${c.name}：「${t}」`).join(''));seq(list);
}
function charBirthday(star){
 const others=S.chars.filter(c=>c!==star);
 const list=others.flatMap(c=>{const r=rel(c.id,star.id);return wishes(c,'cb',rnd(relsOf(r)),r.aff,r.int,star)});
 if(others.length){const a=rnd(others),b=rnd(others.filter(c=>c!==a).concat()||[])||star;
  const script=speak(a,pool('party','派對事件',a),star).split('／');
  script.forEach(x=>list.push(x.startsWith('★')?[star,x.slice(1)]:x.startsWith('乙')?[b,x.slice(1)]:[a,x.replace(/^甲/,'')]))}
 log('special',S.chars.map(c=>c.id),`🎂 今天是 ${star.name} 的生日。`+list.map(([c,t])=>`${c.name}：「${t}」`).join(''));seq(list);
}
const thisRun={};
function checkBirthdays(){
 if(Date.now()<busy||view!=='room'||!$('modal').hidden||!S.chars.length)return;
 const d=new Date(),y=d.getFullYear(),p=n=>String(n).padStart(2,'0');let today=p(d.getMonth()+1)+'-'+p(d.getDate());
 const hit=b=>b===today||(b==='02-29'&&today==='02-28'&&new Date(y,1,29).getMonth()!==1);
 S.bdDone??={};
 for(const [id,b,run] of [['player',player().bday,playerBirthday],...S.chars.map(c=>[c.id,c.bday,()=>charBirthday(c)])]){
  if(!b||!hit(b)||thisRun[id]===y||(player().yearly&&S.bdDone[id]===y))continue;
  thisRun[id]=S.bdDone[id]=y;run();save();return;
 }
}
setInterval(checkBirthdays,20000);setTimeout(checkBirthdays,2500);
Object.assign(ACT,{layerUp:k=>moveLayer(k,1),layerDown:k=>moveLayer(k,-1),layerReset:()=>{delete draft.look.order;renderEditor()},tpl:a=>exportTemplate(a==='box'),
 taste:g=>{const t=['喜歡','普通','討厭'];draft.taste[g]=t[(t.indexOf(tasteOf(draft,g))+1)%3];renderEditor()},
 giftAdd:()=>{const n=$('newGift').value.trim();if(!n||gifts().includes(n))return toast('請輸入不重複的名稱');if(gifts().length>=10)return toast('最多 10 種禮物');gifts().push(n);save();renderSettings()},
 giftDel:g=>ask(`刪除「${g}」？`,()=>{S.gifts=gifts().filter(x=>x!==g);S.chars.forEach(c=>delete c.taste?.[g]);save();renderSettings()}),
 testPB:()=>{switchView('room');playerBirthday()},testCB:()=>{const c=ch(S.sel);if(c){switchView('room');charBirthday(c)}}});
document.addEventListener('input',e=>{const k=e.target.dataset.c;if(k&&draft){const v=e.target.value;draft[k]=k==='bday'?v.slice(5):k==='pAff'||k==='pInt'?clamp(+v||0):v}});
document.addEventListener('change',e=>{const t=e.target,k=t.dataset.p;if(k){player()[k]=k==='yearly'?t.checked:t.value.slice(5);if(S.bdDone)delete S.bdDone.player;delete thisRun.player;save()}});
function addDB(cat,name,obj){DB_NAMES[cat]=name;DB[cat]={};for(const k in obj)DB[cat][k]=obj[k].split('｜')}
addDB('pbp','玩家生日（性格）',{
開朗:'生日快樂！！今天可是你的特別日子，要開開心心地度過喔！｜嘿嘿，我準備了生日祝福！希望你今年也能遇到很多好事！｜生日快樂！今天想做什麼都可以，我會陪你的！｜新的一歲也要充滿活力！對了，蛋糕在哪裡？我已經等不及了！',
內向:'那個……生日快樂。｜我有準備一點小小的心意，希望你會喜歡。｜雖然不太擅長說這些話……但還是希望你今天能過得很開心。｜生日快樂。今天……可以多陪你一會兒嗎？',
冷淡:'生日快樂。今天應該值得好好慶祝吧。｜嗯？今天是你的生日？……生日快樂。｜禮物放在那邊了。沒有什麼特別的理由，只是剛好準備了。｜新的一歲，希望你一切順利。',
溫柔:'生日快樂。願你新的一歲也能被溫柔以待。｜今天是屬於你的日子，不妨稍微任性一點吧。｜希望往後的每一天，你都能找到值得微笑的小事。｜生日快樂。謝謝你一直以來帶給我們這麼多美好的時光。',
傲嬌:'哼，生日而已，有什麼好特別的……生日快樂啦！｜我才不是特別為了你準備禮物的，只是剛好有多的而已！｜今天就稍微配合你一下吧。說吧，想做什麼？｜……生日快樂。這句話我可不會說第二次喔。',
慵懶:'生日快樂……嗯，今天可以稍微晚點睡吧？｜又長大一歲了呢……真快啊。｜今天的任務就是好好享受生活。其他事情明天再說吧。｜生日快樂。蛋糕記得分我一點就好……',
認真:'生日快樂。新的一歲，也希望你能一步步實現自己的目標。｜今天是值得紀念的日子，我特地為你準備了禮物。｜過去一年辛苦了。希望接下來的一年也能有所收穫。｜祝你生日快樂。今天就暫時放下手邊的工作，好好享受吧。',
好奇:'生日快樂！對了，你每年都會怎麼慶祝生日呢？｜原來今天就是你的生日！那你最期待收到什麼禮物？｜生日蛋糕一定要有蠟燭嗎？我一直很好奇！｜新的一歲有沒有什麼新的願望？可以告訴我嗎？'});
addDB('pbr','玩家生日（關係）',{
陌生人:'聽說今天是你的生日？生日快樂，祝你今天過得愉快。｜雖然我們還不太熟悉，不過還是想向你送上祝福。',
普通朋友:'生日快樂！今天可不能隨便打發過去喔！｜今天就讓我陪你度過吧，如何？｜希望明年也能一起替你慶祝生日。',
摯友:'生日快樂！認識你真是太好了。｜今年也要一起創造更多值得紀念的回憶！｜禮物已經準備好了！不過，我更希望你今天能過得開心。',
青梅竹馬:'生日快樂！又到了這一天呢，時間過得真快。｜還記得以前我們怎麼慶祝生日的嗎？今年也不能少了這個環節。｜今年的生日願望是什麼？希望我也能參與其中。',
單戀:'生日快樂……希望今天能成為你難忘的一天。｜我想了很久該送什麼給你，最後還是決定選這個。｜如果可以的話，希望往後每年的今天，我都能陪在你身邊。｜今天的你……看起來特別耀眼呢。',
戀人:'生日快樂。今天的所有祝福，都想親自送給你。｜新的一歲也請讓我繼續陪在你身邊。｜今天的願望可以告訴我嗎？如果能實現的話，我都想替你做到。｜生日快樂。能夠陪你度過這一天，對我而言也是一份禮物。',
宿敵:'生日快樂。別誤會，我只是認為今天值得正式向你道賀。｜今天就先不跟你計較了。好好享受你的生日吧。｜哼，生日而已也值得這麼高興？……算了，祝你生日快樂。｜可別因為今天是你的生日就以為我會讓著你。'});
addDB('cbp','角色生日（性格）',{
開朗:'生日快樂！！今天一定要好好慶祝！｜嘿！今天的主角是你！快來一起吃蛋糕！｜新的一歲也要繼續保持好心情喔！｜我有準備禮物！猜猜看是什麼？',
內向:'生日快樂……希望你會喜歡我準備的禮物。｜那個……今天可以一起度過嗎？｜雖然不知道該說些什麼，但還是想向你道賀。｜希望你今天能過得很開心。',
冷淡:'生日快樂。禮物放在桌上了。｜今天是你的生日吧？別忘了好好慶祝。｜嗯，生日快樂。希望你今年也一切順利。｜蛋糕我已經買好了，記得吃。',
溫柔:'生日快樂，希望今天的你能感受到大家的祝福。｜又長大一歲了呢。希望未來也能一直平安順遂。｜今天就不用操心其他事情了，好好享受吧。｜願你往後的日子，也能遇見許多溫暖的事。',
傲嬌:'哼，今天是你的生日吧？那就勉強祝你生日快樂好了。｜禮物只是剛好看到覺得適合你，沒有別的意思！｜別以為我會特別為你準備什麼……不過，這個給你。｜今天就讓你開心一下吧。生日快樂！',
慵懶:'生日快樂……蛋糕可以直接送到這裡嗎？｜今天就別忙了，好好休息吧。｜又長大一歲了呢……真不容易。｜嗯……禮物我有準備，晚點再拿給你。',
認真:'生日快樂。新的一歲也希望你能持續進步。｜我特別挑選了適合你的禮物，希望你能派上用場。｜今天是重要的日子，已經安排好慶祝活動了。｜祝你生日快樂。未來也請繼續多多指教。',
好奇:'生日快樂！你今年有什麼特別的願望嗎？｜對了，生日蛋糕最喜歡什麼口味？｜你以前的生日都是怎麼度過的？我很好奇！｜新的一歲有沒有什麼想嘗試的事情？'});
addDB('cbr','角色生日（關係）',{
普通朋友:'生日快樂！今天要不要一起出去玩？｜特地幫你準備了禮物，拆開看看吧！｜今天可不能只待在房間裡喔！',
摯友:'生日快樂！今天就由我負責讓你開心！｜又陪你度過一個生日了呢。明年也要一起慶祝！｜不用說謝謝啦，誰叫我們是朋友呢！',
青梅竹馬:'生日快樂！今年的蛋糕還是跟以前一樣的口味嗎？｜你每年生日都期待得不得了呢。｜這次的禮物可不一樣，猜猜我準備了什麼？',
單戀:'生日快樂。今天也希望你能注意到我一點。｜這份禮物……我挑選了很久，希望你會喜歡。｜如果能成為你今天最難忘的祝福就好了。｜其實我比自己想像中還期待你的生日呢。',
戀人:'生日快樂，今天就讓我獨佔你的時間吧。｜今年也想成為第一個向你說生日快樂的人。｜禮物只是其中一部分，今天還有很多驚喜等著你。｜能和你一起慶祝生日，真是太好了。｜希望往後每一年的生日，我都能陪你度過。',
宿敵:'生日快樂。今天就先暫停我們之間的競爭吧。｜哼，今天是你的生日，我就不跟你爭了。｜可別以為收到我的祝福就代表我認輸了。｜等你慶祝完生日，我們再來一決勝負！'});
addDB('bx','生日加碼祝福',{好感高:'能為你慶生，我真的很開心。｜再說一次，生日快樂！',親密高:'今天的蛋糕，第一口留給你。｜你的願望，只偷偷告訴我也可以喔。'});
addDB('party','生日派對（／分句；乙＝第二人，★＝壽星）',{派對事件:'噓！小聲一點，不能讓壽星發現！／乙放心吧，我已經把禮物藏好了。／那就等壽星過來的時候一起拿出來！｜你覺得蛋糕應該選什麼口味？／乙我覺得壽星喜歡的就好。／那可得好好問問了。｜這是我準備的禮物，生日快樂！／★咦？我也有準備一份給你！／哈哈，這樣不就變成交換禮物了嗎？｜★……今天是不是有點太安靜了？／沒、沒有什麼特別的事情！／★你看起來很可疑呢……'});
addDB('gf','送禮反應（性格＋喜惡優先）',{喜歡:'哇！是{item}！我超喜歡！｜你記得我喜歡{item}？謝謝你！',普通:'謝謝你的{item}。｜{item}啊，我收下了。',討厭:'{item}……呃，謝謝你的心意。｜我其實不太喜歡{item}……',傲嬌喜歡:'哼、哼，{item}還不錯啦……謝了。',傲嬌討厭:'居然送我{item}？下次想清楚一點啦！',內向喜歡:'是{item}……我會好好珍惜的。',冷淡討厭:'{item}就不用了。'});

/* ── 圖片範圍、家具拖曳、家具表情 ── */
function applyRange(){for(const k in DEF_BOX){const [x,y,w,h]=DEF_BOX[k],r=S.range?.[k];
 if(!r){BOX[k]=DEF_BOX[k];continue}const W=clamp(+r[0]||w*8,80,1200)/8,H=clamp(+r[1]||h*8,80,1200)/8;BOX[k]=[x+(w-W)/2,y+(h-H)/2,W,H]}}
function rangeHTML(k){const [w,h]=sizeOf(k);return `<div class="row">範圍 寬<input type="number" data-range="0" data-k="${k}" min="80" max="1200" value="${w}" style="width:72px">高<input type="number" data-range="1" data-k="${k}" min="80" max="1200" value="${h}" style="width:72px">${btn('rangeReset','還原',k)}</div><div class="muted">改範圍後上傳的圖片才會套用；已上傳的圖維持原樣。</div>`}
const fscaleOf=()=>S.room.fscale||scaleOf();
function applyPos(){syncFurn(S.room);for(const k in FURN){const f=FURN[k];f.x0??=f.x;f.y0??=f.y;f.use0??=f.use;
 const [x,y]=S.room.pos?.[k]||[f.x0,f.y0];f.x=x;f.y=y;f.use=[clamp(f.use0[0]+x-f.x0,6,94),clamp(f.use0[1]+y-f.y0,58,96)]}}
function furnFace(c){for(const k in FURN){const f=FURN[k];
 if(furnOn(k)&&c.state===f.act&&(c.bed===k||Math.hypot(c.x-f.use[0],c.y-f.use[1])<9)){const m=c.furnFace?.[k]||S.room.face?.[k];if(m)return m}}return ''}
function faceSel(k,c){const list=['平常',...Object.keys(FACES)];
 const sel=(who,name,v,none)=>`<label class="set">${name}<select data-face="${k}" data-who="${who}">${opts([['',none],...list.map(m=>[m,m])],v||'')}</select></label>`;
 return `<h3>使用時的表情</h3>${sel('','所有角色',S.room.face?.[k],'不指定')}${c?sel(c.id,esc(c.name)+' 專屬',c.furnFace?.[k],'跟隨所有角色'):''}`}
document.addEventListener('change',e=>{const t=e.target,d=t.dataset;
 if(d.range!==undefined){const r=(S.range??={})[d.k]??=sizeOf(d.k);r[+d.range]=clamp(+t.value||r[+d.range],80,1200);applyRange();save();renderEditor()}
 if(d.face){const o=d.who?(ch(d.who).furnFace??={}):(S.room.face??={});o[d.face]=t.value;save();syncChars()}});
Object.assign(ACT,{rangeReset:k=>{delete S.range?.[k];applyRange();save();renderEditor()},
 posReset:()=>{delete S.room.pos;save();drawRoom();toast('家具已回到原位')}});
/* ── 新增家具 ── */
const FURN_ACTS={none:'純裝飾',sleep:'睡覺',sit:'坐下休息',read:'閱讀',observe:'觀看',play:'玩耍'};
const CUSTOM_ART=svg(100,100,R(10,10,80,80,'#e9d5ff',14)+R(30,46,40,8,'#a855f7')+R(46,30,8,40,'#a855f7'));
/* 讓 FURN 和存檔裡的新增家具保持一致 */
function syncFurn(room){
 const list=room.extra||[];
 for(const k in FURN)if(FURN[k].extra&&!list.some(e=>e.id===k))delete FURN[k];
 for(const e of list){
  if(FURN[e.id])continue;
  const b=e.base&&FURN[e.base],off=b?[(b.use0||b.use)[0]-(b.x0??b.x),(b.use0||b.use)[1]-(b.y0??b.y)]:[0,2],use=[e.x+off[0],e.y+off[1]];
  FURN[e.id]={name:e.name,desc:b?b.desc:'自己新增的家具。',act:b?b.act:e.act,base:e.base,extra:true,w:b?b.w:15,art:b?b.art:CUSTOM_ART,x:e.x,y:e.y,use,x0:e.x,y0:e.y,use0:use};
 }
}
function cleanRoom(room){
 const okId=v=>/^x\w+$/.test(v);
 room.extra=(Array.isArray(room.extra)?room.extra:[]).filter(e=>e&&okId(e.id)).map(e=>{
  const base=FURN[e.base]&&!FURN[e.base].extra?e.base:'';
  return {id:e.id,base,name:String(e.name||'家具').slice(0,12),act:FURN_ACTS[e.act]?e.act:'none',x:clamp(+e.x||50,4,96),y:clamp(+e.y||80,20,100)}});
 for(const k of ['wall','floor']){
  if(!/^#[0-9a-f]{6}$/i.test(room[k+'Color']))delete room[k+'Color'];
  if(!/^\w+$/.test(room[k+'Img']))delete room[k+'Img'];
  if(!PATTERNS[k][room[k+'Pat']])delete room[k+'Pat'];
  if(room[k+'Fit']!=='tile')delete room[k+'Fit'];
 }
 syncFurn(room);
}
function addFurnModal(){
 const base=Object.entries(FURN).filter(([,f])=>!f.extra).map(([k,f])=>[k,'再放一個'+f.name]);
 modal(`<h2>新增家具</h2><label class="set">種類<select id="nfBase">${opts([['','自訂家具（上傳圖片）'],...base],'')}</select></label>
 <div id="nfCustom"><label class="set">名稱<input type="text" id="nfName" maxlength="12" placeholder="例如：鋼琴"></label>
 <label class="set">角色可以<select id="nfAct">${opts(Object.entries(FURN_ACTS),'none')}</select></label>
 <div class="muted">圖片建議 600 × 600 px（長邊超過 800 px 會自動縮小），透明背景 PNG。</div><input type="file" id="nfFile" accept="image/png,image/jpeg,image/webp,image/gif" style="max-width:100%"></div>
 <div class="row" style="margin-top:10px">${btn('furnCreate','＋ 放進房間','','on')}</div>`);
}
async function createFurn(){
 const base=$('nfBase').value,file=base?null:$('nfFile').files[0],act=$('nfAct').value;
 if(!base&&!file){toast('請先選擇家具圖片');return}
 if(file)try{await readImg(file)}catch{toast('請選擇 8 MB 以內的圖片');return}
 const list=S.room.extra??=[],stem=base?FURN[base].name:($('nfName').value.trim()||'自訂家具');
 let name=stem,n=2;while(Object.values(FURN).some(f=>f.name===name))name=stem+' '+n++;
 const b=base&&FURN[base],e={id:'x'+uid(),base,name,act,x:40+list.length*7%30,y:b?b.y0:82};
 list.push(e);syncFurn(S.room);applyPos();closeModal();
 if(file)await furnUpload(e.id,file,true);
 else if(base&&S.room.img?.[base])S.room.img[e.id]=S.room.img[base];
 save();drawRoom();if(view==='settings')renderSettings();toast(`已新增${name}，可直接拖曳擺放`);
}
function removeFurn(k){
 ask(`移除「${FURN[k].name}」？`,()=>{
  S.room.extra=S.room.extra.filter(e=>e.id!==k);
  for(const m of ['img','adj','pos','face'])delete S.room[m]?.[k];
  S.room.off=S.room.off.filter(x=>x!==k);S.events.forEach(e=>{if(e.place===k)e.place='none'});
  S.chars.forEach(c=>{if(c.bed===k)c.bed=null;if(c.goal?.furn===k)c.goal=null});
  syncFurn(S.room);save();drawRoom();syncChars();if(view==='settings')renderSettings()});
}
/* 找可以做這件事的家具，優先選沒人用的 */
function findFurn(c,act,bases){
 const list=Object.keys(FURN).filter(k=>{const f=FURN[k];return furnOn(k)&&(f.extra&&!f.base?f.act===act:bases.includes(f.base||k))});
 const busy=k=>S.chars.filter(o=>o!==c&&(o.goal?.furn===k||(o.state!=='walk'&&(o.bed===k||Math.hypot(o.x-FURN[k].use[0],o.y-FURN[k].use[1])<8)))).length;
 const min=Math.min(...list.map(busy));
 return list.length?{k:rnd(list.filter(k=>busy(k)===min)),busy:min}:null;
}

/* ── 睡覺時在床上的位置（依圖片實際有畫面的範圍換算） ── */
const SLEEP_AT={x:.54,y:.376};
const bounds=new Map();
function opaqueBox(img){
 if(bounds.has(img.src))return bounds.get(img.src);
 let box=[0,0,1,1];
 try{const W=200,H=Math.max(1,Math.round(200*img.naturalHeight/img.naturalWidth)),cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const g=cv.getContext('2d');g.drawImage(img,0,0,W,H);const d=g.getImageData(0,0,W,H).data;
  let l=W,t=H,r=0,b=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>20){l=Math.min(l,x);r=Math.max(r,x+1);t=Math.min(t,y);b=Math.max(b,y+1)}
  if(r>l&&b>t)box=[l/W,t/H,r/W,b/H]}catch{}
 bounds.set(img.src,box);return box;
}
/* 回傳睡在床上時該在的 z-index；不在床上回傳 0 */
function tuckIn(c,n){
 if(c.state!=='sleep'||!c.bed||c.id===dragId||!FURN[c.bed]||!furnOn(c.bed))return 0;
 const el=$('furns').querySelector(`[data-arg="${c.bed}"]`),art=el?.firstElementChild;if(!art)return 0;
 const st=$('stage').getBoundingClientRect(),a=art.getBoundingClientRect();if(!a.width||!st.width)return 0;
 let {left,top,width,height}=a,box=[0,0,1,1];
 if(art.tagName==='IMG'){
  if(!art.naturalWidth)return 0;
  const z=Math.min(width/art.naturalWidth,height/art.naturalHeight),w=art.naturalWidth*z,h=art.naturalHeight*z;
  left+=(width-w)/2;top+=height-h;width=w;height=h;box=opaqueBox(art);
 }
 const slot=S.chars.filter(o=>o.state==='sleep'&&o.bed===c.bed).indexOf(c);
 const fx=SLEEP_AT.x+[0,-.22,.2][slot%3],bw=(box[2]-box[0])*width,bh=(box[3]-box[1])*height;
 const px=left+box[0]*width+fx*bw, feet=top+box[3]*height-SLEEP_AT.y*bh;
 /* 腳底影子在角色元件中的高度約為寬度的 1.24 倍；定位點在元件的 94% */
 c.x=clamp((px-st.left)/st.width*100,3,97);
 c.y=clamp((feet-1.24*n.offsetWidth+.94*n.offsetHeight-st.top)/st.height*100,10,100);
 return +el.style.zIndex+1;
}

/* ── 牆壁與地板 ── */
const PATTERNS={
wall:{none:['素色','none','auto'],stripe:['直條紋','repeating-linear-gradient(90deg,#ffffff66 0 22px,transparent 22px 44px)','auto'],dot:['圓點','radial-gradient(#ffffffaa 5px,transparent 6px)','34px 34px'],check:['格紋','repeating-linear-gradient(0deg,#ffffff55 0 20px,transparent 20px 40px),repeating-linear-gradient(90deg,#ffffff55 0 20px,transparent 20px 40px)','auto']},
floor:{none:['細格','linear-gradient(90deg,#0000000d 1px,transparent 1px),linear-gradient(#0000000d 1px,transparent 1px)','40px 24px'],wood:['木地板','repeating-linear-gradient(0deg,#00000022 0 2px,transparent 2px 34px),repeating-linear-gradient(90deg,#00000018 0 2px,transparent 2px 150px)','auto'],tile:['磁磚','conic-gradient(#ffffff66 25%,transparent 0 50%,#ffffff66 0 75%,transparent 0)','80px 80px'],plain:['素面','none','auto']}};
function paintRoom(theme){
 for(const [k,base] of [['wall',theme[1]],['floor',theme[2]]]){
  const st=$(k).style,img=IMG[S.room[k+'Img']],pat=PATTERNS[k][S.room[k+'Pat']||'none'],tile=S.room[k+'Fit']==='tile';
  st.backgroundColor=S.room[k+'Color']||base;
  st.backgroundImage=img?`url("${img}")`:pat[1];
  st.backgroundSize=img?(tile?'auto 50%':'cover'):pat[2];
  st.backgroundRepeat=img&&!tile?'no-repeat':'repeat';
  st.backgroundPosition=img&&!tile?'center':'0 0';
 }
}
async function surfaceUpload(k,file){
 let im;try{im=await readImg(file)}catch{toast('請選擇 8 MB 以內的 PNG、JPG、WebP 或 GIF');return}
 const z=Math.min(1,1920/im.width,1080/im.height),cv=document.createElement('canvas');cv.width=im.width*z;cv.height=im.height*z;
 cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
 S.room[k+'Img']=store(cv);save();drawRoom();renderSettings();
}
function surfaceHTML(){
 return `<div class="card"><h2>牆壁與地板</h2>${[['wall','牆壁','1920 × 550',1],['floor','地板','1920 × 680',2]].map(([k,n,size,i])=>`<h3>${n}</h3>
 <div class="row">花紋<select data-room="${k}Pat">${opts(Object.entries(PATTERNS[k]).map(([v,p])=>[v,p[0]]),S.room[k+'Pat']||'none')}</select>顏色<input type="color" data-room="${k}Color" value="${S.room[k+'Color']||THEMES[S.room.theme][i]}"></div>
 <div class="muted" style="margin-top:6px">上傳圖片（建議 ${size} px），會蓋過花紋和顏色。</div><input type="file" data-surface="${k}" accept="image/png,image/jpeg,image/webp,image/gif" style="max-width:100%">
 ${S.room[k+'Img']?`<div class="row" style="margin-top:6px">圖片顯示<select data-room="${k}Fit">${opts([['cover','鋪滿'],['tile','重複拼貼']],S.room[k+'Fit']||'cover')}</select>${btn('surfaceClear','移除圖片',k)}</div>`:''}`).join('')}</div>`;
}
document.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.surface&&t.files[0])surfaceUpload(t.dataset.surface,t.files[0]);
 if(t.dataset.room){S.room[t.dataset.room]=t.value;save();drawRoom()}
 if(t.id==='nfBase')$('nfCustom').hidden=!!t.value});
Object.assign(ACT,{furnAdd:addFurnModal,furnCreate:createFurn,furnRemove:removeFurn,
 surfaceClear:k=>{delete S.room[k+'Img'];save();drawRoom();renderSettings()}});
function initFurnDrag(){
 const layer=$('furns');let d=null,dragged=false;
 layer.addEventListener('pointerdown',e=>{const n=e.target.closest('.furn');if(!n)return;e.preventDefault();dragged=false;
  const k=n.dataset.arg;d={n,k,sx:e.clientX,sy:e.clientY,x:FURN[k].x,y:FURN[k].y,left:n.offsetLeft,top:n.offsetTop};n.setPointerCapture(e.pointerId)});
 layer.addEventListener('pointermove',e=>{if(!d)return;const mx=e.clientX-d.sx,my=e.clientY-d.sy;if(!dragged&&Math.hypot(mx,my)<6)return;dragged=true;
  const r=$('stage').getBoundingClientRect(),x=clamp(d.x+mx/r.width*100,4,96),y=clamp(d.y+my/r.height*100,20,100);
  (S.room.pos??={})[d.k]=[x,y];d.n.style.left=d.left+(x-d.x)/100*r.width+'px';d.n.style.top=d.top+(y-d.y)/100*r.height+'px'});
 const end=()=>{if(!d)return;d=null;if(dragged){save();drawRoom()}};
 layer.addEventListener('pointerup',end);layer.addEventListener('pointercancel',end);
 document.addEventListener('click',e=>{if(dragged&&e.target.closest('#stage')){e.stopPropagation();e.preventDefault()}dragged=false},true);
}

Object.assign(ACT,{
 relTag:v=>{const [id,l]=v.split('|'),[a,b]=id.split('>').map(ch),r=rel(a.id,b.id);
  if(r.label==='陌生人'&&!r.custom)setLabel(a,b,l,'玩家');
  else{const e=r.extra||[];r.extra=e.includes(l)?e.filter(x=>x!==l):[...e,l];S.seen[l]=true;log('rel',[a.id,b.id],`（玩家設定）${a.name} 對 ${b.name} 的關係：${labelOf(r)}。`)}
  save();renderRelations();refresh()},
 pRel:x=>{const l=[].concat(draft.pRel),n=l.includes(x)?l.filter(y=>y!==x):[...l,x];if(n.length)draft.pRel=n;renderEditor()}});
load();applyRange();applyPos();initDrag();initFurnDrag();openImages().then(()=>{nodes.forEach(n=>n.look='');switchView(view)});switchView('room');
let last='';
setInterval(()=>{
 step();
 $('clock').textContent=`Day ${S.day} ${hm(S.minute)}`;
 if(view==='room'){
  syncChars();
  const c=ch(S.sel),key=c?c.state+S.diary.length:'';
  if(key!==last&&!dragId){last=key;refresh()}
 }
 if(tickN%10===0)save();
},500);
addEventListener('beforeunload',()=>save());

/* ═══════════ 2. 職業系統 ═══════════ */
/* ── 職業系統 ── */
const JOB_CATS=['藝術與創作類','學術與知識類','商業與服務類','醫療與照護類','戰鬥與冒險類','公共與行政類','娛樂與運動類','特殊與奇幻類'];
/* 名稱:行為/行為:特殊互動 */
const JOB_DEF=[
'畫家:繪畫/整理畫具:幫對方畫一張畫,插畫師:畫插圖/蒐集畫具:幫對方畫肖像,音樂家:演奏樂器/練習曲目:為對方演奏,作家:寫作/閱讀/記錄靈感:分享作品,攝影師:觀察周遭/整理照片:邀請對方合照,服裝設計師:研究服裝/搭配飾品:點評對方的穿搭',
'學生:讀書/寫作業/準備考試:邀請對方一起讀書,教師:閱讀教材/整理筆記:分享知識,教授:備課/撰寫論文:分享知識,研究員:觀察實驗/記錄數據:分享研究發現,科學家:進行研究/記錄數據:分享研究發現,考古學家:研究古物:介紹歷史故事,天文學家:觀察星星/閱讀天文書:聊星空,圖書館員:整理書籍:推薦書單,翻譯員:翻譯文件/學習語言:教對方一句外語,發明家:製作小工具:展示新發明',
'商人:記帳/整理商品:進行交易,企業家:計算收益/洽談生意:談合作,店員:整理商品/招呼客人:推薦商品,咖啡師:沖煮咖啡/研究飲品:請對方喝咖啡,廚師:料理/研究食譜:分享料理,甜點師:烘焙/研究食譜:分享點心,管家:整理環境/安排日程:照顧對方起居,旅館經營者:整理住宿空間:招待對方,花藝師:整理花材/製作花束:送上花束,園藝師:澆水/修剪植物:送花給對方',
'醫生:閱讀醫書:關心對方的身體,護理師:整理醫療用品:照顧對方,藥劑師:研究藥物/整理藥品:提醒對方按時休息,獸醫:研究動物習性:聊小動物,心理諮詢師:整理諮詢筆記:傾聽對方心情,照護員:準備照護用品:照顧對方',
'騎士:訓練/巡邏:保護對方,傭兵:練習戰技/查看委託:切磋身手,傭兵團團長:安排任務:分派工作,冒險家:探索/整理收藏:分享旅行故事,魔法師:研究魔法/練習咒術:表演小魔法,鍊金術師:研究素材/製作藥劑:展示鍊成品,獵人:追蹤足跡/觀察自然:分享觀察,偵探:推理/蒐集線索:詢問對方問題',
'警察:巡邏/維持秩序:提醒對方注意安全,法官:閱讀案件:聽對方說理,律師:研究法律/準備辯護:提供法律建議,政治家:閱讀報告/規劃政策:詢問對方意見,外交官:準備會談:協調關係,郵差:整理信件:送信給對方,記者:寫報導/蒐集消息:採訪對方',
'演員:練習台詞:找對方對戲,偶像:練唱/練舞:表演給對方看,歌手:練唱:唱歌給對方聽,舞者:練舞/伸展:邀對方跳舞,直播主:錄製內容:邀對方入鏡,運動員:訓練/拉筋:邀對方運動,舞蹈老師:編舞/示範舞步:教對方跳舞,魔術師:練習魔術:表演小把戲',
'神官:祈禱/閱讀典籍:為對方祈福,祭司:準備儀式:為對方祈福,占卜師:擦拭水晶球/洗塔羅牌:替對方占卜,貴族:處理政務:邀對方喝下午茶,領主:管理領地:詢問對方近況,守護者:巡視重要之處:守在對方身邊,天使:整理羽毛:送上祝福,惡魔:翻閱契約:提議小交易,死神:核對名冊:靜靜陪著對方,精靈:照料植物:分享森林知識,龍族:清點寶物:展示收藏,吸血鬼:整理藏書:邀對方夜談,亡靈:追憶往事:說起舊故事,神明:聆聽願望:聽對方許願,召喚師:繪製法陣:召喚小夥伴,魔物研究員:記錄魔物習性:分享圖鑑'];
/* 性格×職業的特別表現 */
const JOB_STYLE={教師:{開朗:'熱情教學',內向:'耐心指導',冷淡:'嚴格教學',慵懶:'偶爾偷懶'},醫生:{開朗:'主動關心',內向:'細心照顧',冷淡:'理性診斷',慵懶:'不想加班'},商人:{開朗:'熱情推銷',內向:'低調交易',冷淡:'精明談判',慵懶:'懶得招呼客人'},畫家:{開朗:'想分享作品',內向:'獨自創作',冷淡:'追求完美',慵懶:'靈感來了才畫'},騎士:{開朗:'樂於助人',內向:'默默守護',冷淡:'嚴守紀律',慵懶:'訓練時也想偷懶'}};
const JOB_SAY={開朗:'今天也要開心地{act}！',內向:'（安靜地{act}……）',冷淡:'{act}而已，別吵我。',慵懶:'{act}啊……再五分鐘。',認真:'{act}要做到最好。',溫柔:'慢慢{act}就好。',傲嬌:'我、我才不是因為喜歡才{act}的！',好奇:'{act}的時候總有新發現！'};
const JOB_PAIR=[['畫家','攝影師','藝術'],['廚師','甜點師','食譜'],['騎士','傭兵','訓練'],['教師','學生','功課'],['醫生','藥劑師','專業心得']];
const PROF=[[95,'大師'],[80,'資深'],[60,'專業'],[40,'熟練'],[20,'入門'],[0,'初學者']];
function jobs(){if(!Array.isArray(S.jobs))S.jobs=JOB_DEF.flatMap((g,i)=>g.split(',').map(x=>{const [n,a,h]=x.split(':');return {n,c:JOB_CATS[i],a,x:h,l:''}}));return S.jobs}
const jobOf=n=>jobs().find(j=>j.n===n);
const jobData=c=>c.job??={main:'',sub:'',prof:0,start:'09:00',end:'17:00',place:'',skill:'',like:60};
const mins=t=>{const [h,m]=String(t).split(':').map(Number);return h*60+(m||0)};
const working=j=>{const a=mins(j.start),b=mins(j.end),m=S.minute;return a<=b?m>=a&&m<b:m>=a||m<b};
const link=(a,b)=>{const x=jobData(a),y=jobData(b);for(const p of [x.main,x.sub])for(const q of [y.main,y.sub]){if(!p||!q)continue;
 const s=JOB_PAIR.find(([m,n])=>(m===p&&n===q)||(n===p&&m===q));if(s)return s[2];if(p===q)return p+'的工作';const u=jobOf(p),v=jobOf(q);if(u&&v&&u.c===v.c)return u.c.replace(/類$/,'')}return ''};

/* 工作行為 */
function doJob(c,name,act,where){
 const j=jobData(c),def=jobOf(name);if(!def){doAct(c,act,where);return}
 doAct(c,act,where,true);c.until=now()+30;
 const task=rnd(def.a.split('/')),trait=c.traits.find(t=>JOB_SAY[t]),style=c.traits.map(t=>JOB_STYLE[name]?.[t]).find(Boolean);
 const lines=def.l?def.l.split('｜'):[trait?JOB_SAY[trait]:'來{act}吧。'];
 if(j.prof>=60)lines.push('{act}對我來說已經很上手了。'+(j.skill?`尤其是${j.skill}。`:''));
 if(j.like<30)lines.push('唉……又要{act}了。');
 say(c,rnd(lines).replaceAll('{act}',task).replaceAll('{job}',name),10);fx(c,'💼');
 j.prof=clamp(j.prof+(j.like>=70?2:1));
 log('daily',[c.id],`${c.name}${where?'在'+where:''}${task}${style?`（${style}）`:''}。`);
}
const decide0=decide,arrive0=arrive;
decide=c=>{const j=jobData(c);
 if(j.main&&working(j)&&moodOf(c)!=='疲倦'){
  let p=.1+j.like/250+j.prof/1000;if(has(c,'慵懶'))p*=.5;if(has(c,'認真'))p*=1.3;
  if(Math.random()<p){const name=j.sub&&Math.random()<.25?j.sub:j.main,f=FURN[j.place],act=/閱讀|讀書|研究|備課/.test(jobOf(name)?.a)?'read':'work';
   if(f&&furnOn(j.place))go(c,f.use[0],f.use[1],{act,where:f.name,furn:j.place,job:name});else go(c,8+Math.random()*84,60+Math.random()*36,{act,job:name});return}}
 decide0(c)};
arrive=c=>{const g=c.goal;if(!g?.job)return arrive0(c);c.goal=null;doJob(c,g.job,g.act,g.where||'')};

/* 職業社交 */
setInterval(()=>{
 if(!S.speed||view!=='room'||Math.random()>.3)return;
 const free=S.chars.filter(c=>c.state!=='sleep'&&c.state!=='walk'&&moodOf(c)!=='生氣');if(free.length<2)return;
 const a=rnd(free),b=rnd(free.filter(c=>c!==a)),j=jobData(a),def=jobOf(j.main);if(!def||Math.random()>.4+j.prof/200)return;
 const topic=link(a,b),r=rel(a.id,b.id),rival=isRel(r,'宿敵','競爭對手');
 const first=topic?(rival?`關於${topic}，我可不會輸給你。`:`要不要聊聊${topic}？`):`讓我${def.x.replaceAll('對方','你')}吧。`;
 const reply=has(b,'冷淡')?'……隨你。':has(b,'傲嬌')?'哼，就陪你一下。':has(b,'內向')?'嗯……好啊。':rival?'正合我意。':'好啊，我很有興趣！';
 say(a,first,10);setTimeout(()=>say(b,reply,10),3000);r.int=clamp(r.int+1);
 log('daily',[a.id,b.id],topic?`${a.name} 和 ${b.name} 聊起了${topic}。`:`${a.name} ${def.x.replaceAll('對方',' '+b.name+' ')}。`);
},8000);

/* 介面 */
const info0=info;
info=c=>{const j=jobData(c),mates=S.chars.filter(o=>o!==c&&link(c,o)).map(o=>o.name);
 return info0(c)+`<div class="card"><b>💼 ${esc(j.main||'無職業')}${j.sub?'／'+esc(j.sub):''}</b><div class="muted">${[c.race,c.status].filter(Boolean).map(esc).join('・')}</div>
 ${j.main?`<div class="muted">熟練度 ${j.prof}（${PROF.find(p=>j.prof>=p[0])[1]}）</div><div class="meter"><i style="width:${j.prof}%"></i></div>`:''}${mates.length?`<div class="muted">工作上有交集：${mates.map(esc).join('、')}</div>`:''}${btn('jobEdit','設定職業',c.id)}</div>`};
const sel=(label,attr,list,v)=>`<label class="set">${label}<select ${attr}>${opts(list,v||'')}</select></label>`;
const field=(label,attr,v,type='text')=>`<label class="set">${label}<input type="${type}" ${attr} value="${esc(String(v??''))}"></label>`;
function jobModal(id){const c=ch(id),j=jobData(c),list=[['','無'],...jobs().map(x=>[x.n,x.c.slice(0,2)+'｜'+x.n])],d=k=>`data-job="${k}" data-id="${id}"`;
 modal(`<h2>${esc(c.name)} 的職業</h2>${sel('主要職業',d('main'),list,j.main)}${sel('副職業',d('sub'),list,j.sub)}
 ${field('熟練度（0～100）',d('prof'),j.prof,'number')}${field('對職業的喜好（0～100）',d('like'),j.like,'number')}${field('上班時間',d('start'),j.start,'time')}${field('下班時間',d('end'),j.end,'time')}
 ${sel('工作地點',d('place'),[['','不限'],...Object.entries(FURN).map(([k,f])=>[k,f.name])],j.place)}${field('職業技能',d('skill'),j.skill)}${field('種族',d('race'),c.race)}${field('身分',d('status'),c.status)}`)}
let jobPick='';
function jobCard(){const x=jobOf(jobPick)||{n:'',c:JOB_CATS[0],a:'',x:'',l:''};
 return `<div class="card"><h2>職業管理</h2>${sel('選擇職業','id="jobPick"',[['','＋ 新增職業'],...jobs().map(j=>[j.n,j.n])],jobPick)}
 ${field('名稱','id="jn"',x.n)}${sel('分類','id="jc"',JOB_CATS.map(v=>[v,v]),x.c)}${field('日常行為（用 / 分隔）','id="ja"',x.a)}${field('特殊互動（用「對方」代表另一人）','id="jx"',x.x)}${field('工作台詞（用｜分隔，可用 {act}）','id="jl"',x.l)}
 <div class="row">${btn('jobSave','儲存職業','','on')}${jobPick?btn('jobDel','刪除職業'):''}</div></div>`}
const settings0=renderSettings;
renderSettings=()=>{settings0();$('v-settings').insertAdjacentHTML('beforeend',jobCard())};RENDER.settings=renderSettings;
Object.assign(ACT,{jobEdit:jobModal,
 jobSave:()=>{const v=k=>$(k).value.trim(),n=v('jn');if(!n||!v('ja'))return toast('請填寫名稱和日常行為');
  if(n!==jobPick&&jobOf(n))return toast('已有同名職業');
  const x={n,c:v('jc'),a:v('ja'),x:v('jx')||'陪陪對方',l:v('jl')},i=jobs().findIndex(j=>j.n===jobPick);
  if(i<0)jobs().push(x);else{jobs()[i]=x;S.chars.forEach(c=>{for(const k of ['main','sub'])if(c.job?.[k]===jobPick)c.job[k]=n})}
  jobPick=n;save();renderSettings();toast('職業已儲存')},
 jobDel:()=>ask(`刪除職業「${jobPick}」？`,()=>{S.jobs=jobs().filter(j=>j.n!==jobPick);S.chars.forEach(c=>{for(const k of ['main','sub'])if(c.job?.[k]===jobPick)c.job[k]=''});jobPick='';save();renderSettings()})});
document.addEventListener('change',e=>{const t=e.target,{job:k,id}=t.dataset;
 if(t.id==='jobPick'){jobPick=t.value;renderSettings();return}
 if(!k)return;const c=ch(id);if(!c)return;
 if(k==='race'||k==='status')c[k]=t.value.trim();else jobData(c)[k]=k==='prof'||k==='like'?clamp(+t.value||0):t.value;
 save();refresh()});
refresh();

/* ═══════════ 3. 多房間與自主作息 ═══════════ */
/* ── 多房間與自主作息 ── */
const ROOMS={bedroom:'臥室',living:'客廳',kitchen:'廚房',bath:'浴室'};
let ctx=null,shown='';
furnOn=k=>!S.room.off.includes(k)&&['*',ctx||S.cur].includes(FURN[k].r);
/* 新家具：[房間,名稱,x,y,寬,動作,容量,圖] */
const art=(w,h,b)=>svg(w,h,b);
for(const [k,[r,name,x,y,w,act,cap,a]] of Object.entries({
 tv:['living','電視',38,70,15,'observe',3,art(100,70,R(0,0,100,56,'#334155',6)+R(6,6,88,44,'#7dd3fc',3)+R(30,58,40,12,'#92400e',3))],
 wardrobe:['bedroom','衣櫃',18,58,13,'organize',1,art(70,100,R(0,0,70,100,'#d6a878',6)+R(4,4,30,88,'#e9c39a',3)+R(36,4,30,88,'#e9c39a',3))],
 stove:['kitchen','流理臺',24,60,22,'work',2,art(120,70,R(0,14,120,56,'#f1f5f9',5)+R(0,10,120,10,'#94a3b8',3)+R(14,0,30,10,'#fb7185',3)+R(70,32,36,28,'#cbd5e1',4))],
 fridge:['kitchen','冰箱',86,62,11,'organize',1,art(60,110,R(0,0,60,110,'#bae6fd',8)+R(0,40,60,3,'#64748b',0)+R(46,14,5,18,'#64748b',2)+R(46,52,5,28,'#64748b',2))],
 dtable:['kitchen','餐桌',60,82,24,'sit',4,art(140,60,R(0,0,140,16,'#d6a878',7)+R(14,14,10,46,'#a16207',2)+R(116,14,10,46,'#a16207',2)+R(56,-2,28,8,'#fff',4))],
 sink:['bath','洗手臺',24,62,12,'organize',1,art(70,100,R(12,0,46,40,'#bae6fd',20)+R(0,52,70,18,'#f8fafc',8)+R(26,70,18,30,'#e2e8f0',3))],
 toilet:['bath','馬桶',52,62,10,'sit',1,art(60,80,R(10,0,40,42,'#f8fafc',8)+R(2,38,56,20,'#e2e8f0',10)+R(16,56,28,24,'#f8fafc',5))],
 tub:['bath','浴缸',78,80,25,'sit',1,art(140,60,R(0,8,140,44,'#f8fafc',22)+R(8,4,124,14,'#bae6fd',7)+R(20,50,12,10,'#94a3b8',3)+R(108,50,12,10,'#94a3b8',3))]}))
 FURN[k]={name,x,y,w,act,cap,r,desc:name+'。',use:[x,Math.min(96,Math.max(62,y+6))],art:a};
for(const k in FURN)if(!FURN[k].r&&!FURN[k].extra)FURN[k].r=k==='window'?'*':k==='bed'?'bedroom':'living';
/* 窗戶依時間換圖 */
const sky=()=>{const h=S.minute/60;return h>=7&&h<17?'day':(h>=17&&h<19)||(h>=5&&h<7)?'dusk':'night'};
const paintWindow=()=>{shown=sky();Object.assign(FURN.window,{w:22,art:`<svg viewBox="0 0 700 560"><image href="assets/images/windows/window-${shown}.png" width="700" height="560"/></svg>`})};

function ensure(){
 S.cur??='living';S.furnRoom??={};
 if(!S.homes){const t=Object.keys(THEMES);S.homes=Object.fromEntries(Object.keys(ROOMS).map((r,i)=>[r,r==='living'?S.room:{theme:t[i%t.length],off:[]}]))}
 S.homes[S.cur]=S.room;
 for(const k in FURN)if(FURN[k].extra&&!FURN[k].r)FURN[k].r=S.furnRoom[k]??=S.cur;
 S.chars.forEach(c=>c.room??='living');
}
function goRoom(id){ensure();const {scale,fscale}=S.room;S.cur=id;S.room=S.homes[id];Object.assign(S.room,{scale,fscale});save();drawRoom();syncChars();refresh()}
const draw0=drawRoom,sync0=syncChars;
drawRoom=()=>{ensure();paintWindow();draw0();roomBar()};
syncChars=()=>{ensure();sync0();for(const c of S.chars){const n=nodes.get(c.id);if(n&&c.room!==S.cur)n.style.display='none'}};

/* 作息 */
const ROUTINE=[['06:30','起床'],['07:00','盥洗'],['07:30','早餐'],['08:30','日常活動'],['12:00','午餐'],['13:00','日常活動'],['17:30','晚餐'],['19:00','休閒活動'],['21:00','洗澡'],['22:00','睡前活動'],['23:00','睡覺']];
const PLAN={起床:['bedroom','wardrobe'],盥洗:['bath','sink'],早餐:['kitchen','dtable'],午餐:['kitchen','dtable'],晚餐:['kitchen','dtable'],料理:['kitchen','stove'],日常活動:['living'],休閒活動:['living','tv'],洗澡:['bath','tub'],睡前活動:['bedroom','shelf'],睡覺:['bedroom','bed']};
const HABITS={一般:0,早起:-60,夜貓子:150,賴床:45};
function schedule(c){
 const shift=HABITS[c.habit]||0,cook=['廚師','甜點師'].includes(c.job?.main);
 return (c.routine||ROUTINE).map(([t,a])=>{let m=mins(t);
  if(c.habit==='賴床'){if(a==='起床')m+=shift}else m+=shift;
  if(has(c,'慵懶')&&a==='起床')m+=30;
  if(cook&&/餐/.test(a)){m-=40;a='料理'}
  return [(m+1440)%1440,a]}).sort((x,y)=>x[0]-y[0]);
}
const slot=c=>{const s=schedule(c);let i=s.findLastIndex(([m])=>m<=S.minute);if(i<0)i=s.length-1;return {now:s[i][1],next:s[(i+1)%s.length]}};
const users=(k,c)=>S.chars.filter(o=>o!==c&&(o.goal?.furn===k||o.using===k));
const bathBusy=c=>S.chars.some(o=>o!==c&&(o.room==='bath'||o.goal?.door==='bath'));
const inRoom=(c,fn)=>{const all=S.chars;ctx=c.room;S.chars=all.filter(o=>o.room===c.room);try{fn()}finally{S.chars=all;ctx=null}};

function move(c,room){if(room==='bath'&&bathBusy(c))return false;if(c.room===room)return true;
 c.using=null;go(c,Object.keys(ROOMS).indexOf(room)>Object.keys(ROOMS).indexOf(c.room)?94:6,c.y,{door:room});return true}
function use(c,k,act){const f=FURN[k];if(!f||users(k,c).length>=(f.cap||(k==='sofa'?3:2)))return false;
 const n=users(k,c).length;go(c,f.use[0]+n*9*(f.use[0]>50?-1:1),f.use[1],{act:act||f.act,where:f.name,furn:k});return true}
function invite(c,room,k){
 if(room==='bath'||Math.random()>(has(c,'內向')?.2:.45))return;
 const o=S.chars.filter(o=>o!==c&&!o.paused&&!['sleep','walk','chat','together'].includes(o.state)&&!(o.hold>now()))
  .sort((a,b)=>rel(c.id,b.id).aff-rel(c.id,a.id).aff)[0];if(!o)return;
 const r=rel(c.id,o.id),what={dtable:'吃飯',stove:'做菜',tv:'看電視',sofa:'聊天',shelf:'看書'}[k];if(!what)return;
 say(c,isRel(r,'戀人','單戀','曖昧')?`想和你一起${what}……可以嗎？`:isRel(r,'宿敵')?`要不要比比看誰比較會${what}？`:r.int>=60?`老樣子，一起${what}吧！`:`要一起${what}嗎？`,10);
 if(r.aff<20||(has(o,'冷淡')&&Math.random()<.5)){say(o,'我就不去了。',8);return}
 o.invite={room,k};o.hold=now()+4;move(o,room);if(o.room===room){use(o,k,'together');o.invite=null}
 log('daily',[c.id,o.id],`${c.name} 邀請 ${o.name} 一起${what}。`);
}
const decide1=decide,arrive1=arrive;
decide=c=>{ensure();
 if(c.paused||c.hold>now()){doAct(c,c.state==='walk'?'idle':c.state,'',true);return}
 c.using=null;const {now:a,next}=slot(c);c.next_=`${hm(next[0])} ${next[1]}`;c.doing=a;
 let [room,k]=PLAN[a]||['living'];
 if(moodOf(c)==='疲倦')[room,k]=['bedroom','bed'];
 else if(a!=='睡覺'&&Math.random()<.03)[room,k]=['bath','toilet'];
 if(a==='日常活動'){const f=FURN[c.job?.place];room=f&&f.r!=='*'?f.r:Math.random()<.2?'bedroom':'living';k=null}
 if(c.room!==room){if(!move(c,room))doAct(c,'idle','',true);return}
 inRoom(c,()=>{if(k&&furnOn(k)&&use(c,k,k==='bed'&&a==='睡覺'?'sleep':k==='dtable'?'sit':null))invite(c,room,k);else decide1(c)});
};
arrive=c=>{const g=c.goal;
 if(g?.door){c.goal=null;const from=c.x;c.room=g.door;c.x=from>50?6:94;const i=c.invite;c.invite=null;
  if(i&&i.room===c.room){ctx=c.room;use(c,i.k,'together');ctx=null;if(c.goal)return}
  go(c,30+Math.random()*40,c.y,{act:'idle'});return}
 if(g?.partner&&ch(g.partner)?.room!==c.room){doAct(c,'idle','',true);return}
 c.using=g?.furn||null;arrive1(c)};
setInterval(()=>{ensure();
 for(const c of S.chars)if(c.state!=='walk'&&c.until-now()>6)c.until=now()+6;
 if(view==='room'&&shown!==sky())drawRoom();roomBar()},1000);

/* 介面 */
const bar=document.createElement('div');bar.className='row';$('stage').before(bar);
let barKey='';
function roomBar(){const c=ch(S.sel);
 const h=Object.entries(ROOMS).map(([id,n])=>{const who=S.chars.filter(o=>o.room===id).map(o=>o.name);return `<button data-act="room" data-arg="${id}" data-room="${id}" class="${id===S.cur?'on':''}">${n}${who.length?`（${esc(who.join('、'))}）`:''}</button>`}).join('')
 +(c?`<span class="muted">${esc(c.name)}：${ROOMS[c.room]||'不在這個住家'}・${STATE_NAME[c.state]}・${c.doing||''}${c.next_?'→'+c.next_:''}</span>${btn('routine','作息／指定房間')}${btn('pause',c.paused?'▶ 恢復自主':'⏸ 暫停自主')}`:'');
 if(h!==barKey)bar.innerHTML=barKey=h}
function command(c,room){c.paused||=false;if(c.room==='away')return toast('角色沒有入住這個住家');c.invite=null;c.hold=now()+8;
 if(!move(c,room))return toast('浴室有人使用中');c.touched=now();save()}
function routineModal(){const c=ch(S.sel);if(!c)return;
 modal(`<h2>${esc(c.name)} 的作息</h2><div class="row">前往：${Object.entries(ROOMS).map(([id,n])=>btn('send',n,id)).join('')}</div>
 <label class="set">習慣<select id="habit">${opts(Object.keys(HABITS).map(x=>[x,x]),c.habit||'一般')}</select></label>
 ${(c.routine||ROUTINE).map(([t,a],i)=>`<label class="set">${a}<input type="time" data-rt="${i}" value="${t}"></label>`).join('')}`)}
Object.assign(ACT,{room:goRoom,routine:routineModal,send:r=>{command(ch(S.sel),r);closeModal()},
 pause:()=>{const c=ch(S.sel);c.paused=!c.paused;if(!c.paused)c.hold=0;save();roomBar()}});
document.addEventListener('change',e=>{const c=ch(S.sel),t=e.target;if(!c)return;
 if(t.id==='habit'){c.habit=t.value;save()}
 if(t.dataset.rt&&t.value){c.routine??=structuredClone(ROUTINE);c.routine[t.dataset.rt][0]=t.value;save()}});
/* 拖曳角色到上方房間按鈕 */
document.addEventListener('pointerup',e=>{const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-room]'),id=dragId;
 if(b&&id)setTimeout(()=>{const c=ch(id),r=b.dataset.room;if(r==='bath'&&bathBusy(c))return toast('浴室有人使用中');c.room=r;c.x=50;c.y=80;c.goal=null;c.hold=now()+8;save();syncChars();roomBar()},0)},true);
if(![0,.5,1,2,3,5].includes(S.speed))S.speed=1;
ensure();switchView(view);

/* ═══════════ 4. 灰階分層紙娃娃 ═══════════ */
/* ── 實驗：灰階分層紙娃娃（素材 800×1152，與身體模板對齊） ── */
const PC={skin:['膚色','#fff1ec'],hair:['髮色','#dcc2ee'],hair2:['髮尾色','#e9def5'],shine:['頭髮高光','#fffaff'],brow:['眉毛','#d9959c'],eye:['眼球','#b7a0e0'],lash:['眼眶','#5b3b6b'],mouth:['嘴巴','#ffa9a9']};
const PARTS_IMG={back:'hair',tie:'hair',legL:'skin',legR:'skin',torso:'skin',armL:'skin',armR:'skin',ears:'skin',head:'skin',iris:'eye',lash:'lash',glint:'',brow:'brow',mouth:'mouth',side:'hair',bangs:'hair',shine:'shine'};
const SW=['#ff1249','#ff7f7f','#d9752f','#eab622','#a5d24a','#3bd33f','#40c9a0','#4fc6f0','#3356d1','#9b5de5','#d44cc0','#ff8fc0','#333333','#666666','#cccccc','#ffffff'];
let paperSeq=0,grayView=false;
/* 漸層對應：灰階的深→線條色（同色系、較濃），中→你選的顏色，亮→接近白。數字是素材裡的 [線條灰度, 底色灰度] */
const TONE={skin:[175,248],hair:[118,225],shine:[200,252],brow:[94,200],eye:[75,190],lash:[80,175],mouth:[175,235]};
function gradMap(id,g,hex){
 const c=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255),[lo,hi]=TONE[g];
 const fn=c.map((v,i)=>{const line=g==='brow'||g==='lash'?v:g==='skin'?v*[.9,.69,.72][i]:v**2*.9,light=v+(1-v)*.6;
  const t=Array.from({length:33},(_,n)=>{const x=n*255/32;return (x<=lo?line:x<=hi?line+(v-line)*(x-lo)/(hi-lo):v+(light-v)*(x-hi)/(255-hi)).toFixed(3)});
  return `<feFunc${'RGB'[i]} type="table" tableValues="${t.join(' ')}"/>`}).join('');
 return `<filter id="${id}" color-interpolation-filters="sRGB"><feComponentTransfer>${fn}</feComponentTransfer></filter>`;
}
function paperDoll(l,mood,wave){
 const col={...Object.fromEntries(Object.entries(PC).map(([k,v])=>[k,v[1]])),...l.pc},defs=[],ids={};
 const img=k=>{const g=PARTS_IMG[k];let f='';
  if(g&&!grayView){if(!ids[g]){ids[g]='pf'+(++paperSeq);defs.push(gradMap(ids[g],g,col[g]))}f=` filter="url(#${ids[g]})"`}
  // 手臂的框左右各留寬：畫布 800、900 甚至 1600px 寬（高 1152）都會置中對齊，寬袖子不會被切
  const [bx,bw]=k.startsWith('arm')||k==='torso'?[-50,200]:[0,100];
  const pic=a=>`<image href="assets/images/paper/${k}.png" x="${bx}" y="-14" width="${bw}" height="144"${a}/>`;
  if(g!=='hair'||!col.grad||grayView)return pic(f);
  // 漸層：底下用髮色，上面疊一層由上而下漸漸顯現的髮尾色
  if(!ids.tip){ids.tip='pf'+(++paperSeq);ids.fade='pm'+(++paperSeq);defs.push(gradMap(ids.tip,'hair',col.hair2),`<linearGradient id="${ids.fade}g" gradientUnits="userSpaceOnUse" x1="0" y1="35" x2="0" y2="75"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${ids.fade}" maskUnits="userSpaceOnUse" x="0" y="-14" width="100" height="144"><rect x="0" y="-14" width="100" height="144" fill="url(#${ids.fade}g)"/></mask>`)}
  return pic(f)+pic(` filter="url(#${ids.tip})" mask="url(#${ids.fade})"`)};
 const asleep=/睡|sleep/.test(mood||'');
 const group={face:(asleep?['lash']:['iris','lash','glint']).concat('brow','mouth'),side:['side'],bangs:['bangs'],shine:['shine'],braid:[]};
 // 反轉遮罩：軀幹蓋到的地方把手臂挖掉，軀幹輪廓保持完整。遮罩放在旋轉群組外面，才不會跟著手臂轉
 const cut='pc'+(++paperSeq),box='x="-100" y="-120" width="300" height="360"';
 defs.push(`<filter id="${cut}b" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/></filter><mask id="${cut}" maskUnits="userSpaceOnUse" ${box}><rect ${box} fill="#fff"/><image href="assets/images/paper/torso.png" x="-50" y="-14" width="200" height="144" filter="url(#${cut}b)"/></mask>`);
 const masked=x=>`<g mask="url(#${cut})">${x}</g>`;
 const arm=wave?masked(`<g>${img('armR')}<animateTransform attributeName="transform" type="rotate" values="0 56 76;-80 56 76;-98 56 76;-80 56 76;-96 56 76;0 56 76" keyTimes="0;.18;.36;.54;.72;1" calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1;.4 0 .6 1" dur="1.4s" fill="freeze"/></g>`):'';
 const body=['back','tie','legL','legR','torso','armL',...(wave?[]:['armR']),'ears','head',...orderOf(l).flatMap(g=>group[g]||[])].map(k=>k.startsWith('arm')?masked(img(k)):img(k)).join('');
 return `<svg viewBox="0 -14 100 144" overflow="visible" aria-hidden="true"><ellipse cx="50" cy="124" rx="23" ry="4" fill="#0002"/>${body}${arm}<defs>${defs.join('')}</defs></svg>`;
}
const doll0=doll;
doll=(l,guide,mood,wave)=>l?.paper&&!l.bodyOnly&&!guide?paperDoll(l,mood,wave):doll0(l,guide,mood,wave);
let paperWave=false;
function paperModal(){const l=draft.look;
 modal(`<h2>🧪 灰階紙娃娃實驗</h2><div style="width:220px;margin:auto">${paperDoll(l,'',paperWave)}</div>
 <div class="row">${btn('paperOn',l.paper?'✓ 角色使用這套素材':'讓角色使用這套素材','',l.paper?'on':'')}${btn('paperGray','灰階預覽','',grayView?'on':'')}${btn('paperWave','揮手測試','',paperWave?'on':'')}${btn('paperGrad','髮色漸層','',l.pc?.grad?'on':'')}</div>
 ${Object.entries(PC).filter(([k])=>k!=='hair2'||l.pc?.grad).map(([k,[n,d]])=>{const v=l.pc?.[k]||d,first=Object.keys(PARTS_IMG).filter(p=>PARTS_IMG[p]===k);return `<h3>${n}</h3><div class="row">${first.map(p=>`<img src="assets/images/paper/${p}.png" alt="${p}" style="width:44px;height:64px;object-fit:contain;background:#c9bfe0;border-radius:8px">`).join('')}<input type="color" data-pc="${k}" value="${v}">${SW.map(c=>`<button data-act="swatch" data-arg="${k}|${c}" aria-label="${c}" style="background:${c};width:22px;height:22px;padding:0"></button>`).join('')}</div>`}).join('')}
 <p class="muted">按角色的「儲存」後才會保留。</p>`)}
const setPc=(k,v)=>{draft.look.pc={...draft.look.pc,[k]:v};paperModal();renderEditor()};
Object.assign(ACT,{paper:paperModal,paperOn:()=>{draft.look.paper=!draft.look.paper;paperModal();renderEditor()},
 paperGray:()=>{grayView=!grayView;paperModal();renderEditor()},paperGrad:()=>setPc('grad',!draft.look.pc?.grad),paperWave:()=>{paperWave=!paperWave;paperModal()},
 swatch:v=>setPc(...v.split('|'))});
document.addEventListener('change',e=>{if(e.target.dataset.pc&&draft)setPc(e.target.dataset.pc,e.target.value)});

/* ═══════════ 5. 多組住家 ═══════════ */
/* ── 多組住家 ── */
const houseOf=id=>S.houses.find(h=>h.id===id);
function houseInit(){ensure();if(!Array.isArray(S.houses)||!S.houses.length){S.houses=[{id:'h1',name:'我的家'}];S.house='h1'}
 if(!houseOf(S.house))S.house=S.houses[0].id;houseOf(S.house).homes=S.homes;
 S.chars.forEach(c=>{c.houses??=[S.house];c.at??={}})}
function place(c){const inside=c.houses.includes(S.house);
 if(inside&&c.room==='away'){const p=c.at[S.house]||{room:'living',x:20+Math.random()*60,y:80};Object.assign(c,p,{state:'idle',goal:null,until:0})}
 if(!inside&&c.room!=='away'){c.at[S.house]={room:c.room,x:c.x,y:c.y};Object.assign(c,{room:'away',state:'sleep',goal:null,invite:null})}}
function switchHouse(id){houseInit();if(id===S.house||!houseOf(id))return;
 houseOf(S.house).cur=S.cur;
 S.chars.forEach(c=>{if(c.room!=='away')c.at[S.house]={room:c.room,x:c.x,y:c.y};c.room='away';c.state='sleep';c.goal=null;c.invite=null});
 const {theme,scale,fscale}=S.room,h=houseOf(id);S.house=id;
 S.homes=h.homes||null;S.cur=S.homes?h.cur||'living':'living';S.room=S.homes?.[S.cur]||{theme,off:[],scale,fscale};
 ensure();h.homes=S.homes;S.chars.forEach(place);save();drawRoom();syncChars();refresh();houseBar()}
const houses=document.createElement('div');houses.className='row';$('stage').before(houses);bar.before(houses);
let houseKey='';
function houseBar(){const html=`<label>住家 <select id="house">${opts(S.houses.map(h=>[h.id,h.name]),S.house)}</select></label>${btn('houseAdd','＋ 新增')}${btn('houseName','改名')}${btn('houseWho','入住角色')}${S.houses.length>1?btn('houseDel','刪除'):''}`;
 if(html!==houseKey)houses.innerHTML=houseKey=html}
function nameModal(title,value,act){modal(`<h2>${title}</h2><input type="text" id="houseInput" maxlength="12" value="${esc(value)}"><div class="row">${btn(act,'確定','','on')}</div>`)}
function whoModal(){modal(`<h2>${esc(houseOf(S.house).name)} 的入住角色</h2><div class="row">${S.chars.map(c=>btn('houseToggle',esc(c.name),c.id,c.houses.includes(S.house)?'on':'')).join('')||'還沒有角色'}</div><p class="muted">同一個角色可以入住多個住家。</p>`)}
Object.assign(ACT,{houseAdd:()=>nameModal('新增住家','新家','houseMake'),houseName:()=>nameModal('住家改名',houseOf(S.house).name,'houseRename'),houseWho:whoModal,
 houseMake:()=>{const name=$('houseInput').value.trim();if(!name)return toast('請輸入名稱');const id='h'+Date.now();S.houses.push({id,name});switchHouse(id);whoModal()},
 houseRename:()=>{const name=$('houseInput').value.trim();if(!name)return toast('請輸入名稱');houseOf(S.house).name=name;save();closeModal();houseBar()},
 houseToggle:id=>{const c=ch(id),i=c.houses.indexOf(S.house);i<0?c.houses.push(S.house):c.houses.splice(i,1);place(c);save();syncChars();whoModal()},
 houseDel:()=>ask(`刪除住家「${houseOf(S.house).name}」？房間佈置會一起刪除，角色會保留。`,()=>{const old=S.house;switchHouse(S.houses.find(h=>h.id!==old).id);
  S.houses=S.houses.filter(h=>h.id!==old);S.chars.forEach(c=>{c.houses=c.houses.filter(x=>x!==old);delete c.at[old]});save();houseBar()})});
document.addEventListener('change',e=>{if(e.target.id==='house')switchHouse(e.target.value)});
const decide2=decide;decide=c=>{if(c.room==='away'){c.state='sleep';c.until=now()+60;return}decide2(c)};
setInterval(()=>{houseInit();S.chars.forEach(place);houseBar()},1000);
houseInit();houseBar();refresh();

/* ═══════════ 6. 背景音樂與音效 ═══════════ */
/* ── 背景音樂與音效 ── */
const SND='assets/audio/';
const audioSet=()=>S.audio??={bgm:true,bgmVol:.4,sfx:true,sfxVol:.7};
const bgm=new Audio(SND+'bgm/bgm.mp3');bgm.loop=true;
const SFX=Object.fromEntries(Object.entries({like:'gift-like.mp3',dislike:'gift-dislike.wav',move:'move.mp3',click:'click.mp3'}).map(([k,f])=>[k,new Audio(SND+'sfx/'+f)]));
let unlocked=false;
function syncBgm(){const a=audioSet();bgm.volume=a.bgmVol;
 if(!a.bgm)bgm.pause();else if(unlocked&&bgm.paused)bgm.play()?.catch(()=>{})}
function sfx(name){const a=audioSet();if(!a.sfx||!unlocked)return;const s=SFX[name].cloneNode();s.volume=a.sfxVol;s.play()?.catch(()=>{})}
/* 瀏覽器規定：玩家第一次操作後才能播放聲音 */
for(const ev of ['pointerdown','keydown'])document.addEventListener(ev,()=>{unlocked=true;syncBgm()},true);
document.addEventListener('pointerdown',e=>{if(e.target.closest('#chars .chibi'))sfx('click')},true);
/* 送禮：喜歡與一般共用，討厭另用 */
const gift0=giftReact;giftReact=(c,g)=>{sfx(tasteOf(c,g)==='討厭'?'dislike':'like');gift0(c,g)};
/* 目前房間有角色走動時，配合彈跳動畫（0.7 秒一次） */
setInterval(()=>{if(S.speed&&view==='room'&&!document.hidden&&S.chars.some(c=>c.state==='walk'&&c.room===S.cur))sfx('move')},750);
setInterval(syncBgm,1000);
function audioCard(){const a=audioSet();return `<div class="card"><h2>聲音</h2>${[['bgm','背景音樂'],['sfx','音效']].map(([k,n])=>`<label class="set">${n}<input type="checkbox" data-snd="${k}" ${a[k]?'checked':''}></label><label class="set">${n}音量<input type="range" min="0" max="1" step="0.05" data-snd="${k}Vol" value="${a[k+'Vol']}"><b>${Math.round(a[k+'Vol']*100)}%</b></label>`).join('')}</div>`}
const settings1=renderSettings;
/* 拖曳滑桿時暫停重繪，避免拖到一半被打斷 */
let sliding=false;
document.addEventListener('pointerdown',e=>{sliding=!!e.target.closest('#v-settings input[type=range]')},true);
for(const ev of ['pointerup','pointercancel'])document.addEventListener(ev,()=>sliding=false,true);
renderSettings=()=>{if(sliding)return;settings1();$('v-settings').insertAdjacentHTML('afterbegin',audioCard())};RENDER.settings=renderSettings;
document.addEventListener('input',e=>{const k=e.target.dataset.snd;if(!k)return;audioSet()[k]=e.target.type==='checkbox'?e.target.checked:+e.target.value;if(e.target.type==='range')e.target.nextElementSibling.textContent=Math.round(e.target.value*100)+'%';syncBgm();save()});
if(view==='settings')renderSettings();
