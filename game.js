const $=s=>document.getElementById(s),box=$('box'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),D=new Date(),day=Math.floor((Date.now()+28800000)/86400000),date=new Date(day*86400000).toISOString().slice(0,10),hour=(D.getUTCHours()+8)%24,personal=false,key='hoshi-v1'+personal
let S={name:'旅人',look:[0,0,0,0,0,0,0,0,0],logs:[],book:[],news:[],...JSON.parse(localStorage.getItem(key)||'{}')},x=49,y=49,active=false,near,room=0,teacher=0,t=0,q='',pile=[],draw=[],revealed=0,ac,step=0,dir=0
function save(){localStorage.setItem(key,JSON.stringify(S))}
function tone(n=440){if(!ac)return;let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=n;o.connect(g);g.connect(ac.destination);g.gain.value=.055;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.65);o.start();o.stop(ac.currentTime+.7)}
function button(parent,text,fn,cl=''){let b=document.createElement('button');b.textContent=text;b.className=cl;b.onclick=()=>{tone();fn(b)};parent.append(b);return b}
function show(title,body,opts=[]){box.innerHTML='<div class="row" id="head"><h2>'+esc(title)+'</h2></div><article>'+body+'</article><div class="choices" id="opts"></div>';button($('head'),'×',()=>box.close());for(let a of opts)button($('opts'),...a);if(!box.open)box.showModal();box.scrollTop=0;($('opts').querySelector('button')||$('head').lastChild).focus({preventScroll:true})}
const locals= '晴子 直樹 小凜 蓮 花婆婆 小光 海叔 麻糬'.split(' '),roles='咖啡店主 書店店長 大學生 上班族 花房主人 插畫家 老船長 橘貓'.split(' '),rooms='星野營地 月光咖啡館 暖日客廳 海岸小屋 森林花房 圖書館'.split(' '),teachers='麥麥 澪 悠 露娜 千代'.split(' '),voice=['汪！我們一步一步來。','我陪你慢慢想。','把它拆成一件小事吧。','喵，先對自己誠實。','孩子，給自己一點時間。']
const colors='8b5846 484052 bd8563 d3b494 695052 957080 a2abb2 425664 915547 685e48'.split(' '),tops='e4ab56 8fa792 cf8480 6792a6 a08dbb f1debc 94535d 58725c 746782 e49069 b5bace f6e6cc'.split(' ')
const skinTones=['ffd6aa','f4bd94','dc9b71','b4785c','985e46','764a3c']
function sprite(id,look=S.look,preview=false){
let c=document.createElement('canvas');c.width=24;c.height=32;let g=c.getContext('2d'),[style,h,sk,u,v,shoe,hat,acc,bag]=id<0?look:[id%5,[0,1,4,1,6,2,6,0,0,0,1,1,6][id],id%3,id%12,id%5,0,id==6?2:0,[1,3,2,3,1,0,0,0,0,0,3,0,3][id],0],ink='503b3b',hair=colors[h],skin=skinTones[sk],r=(x,y,w,h,col=ink)=>{g.fillStyle='#'+col;g.fillRect(x,y,w,h)},p=(x,y,w,h,col)=>{r(x,y,w,h);r(x+1,y+1,w-2,h-2,col)}
if(id==7||id==8||id==11){let f=id==11?'554f66':id==7?'de8c47':'e9b65f';p(5,18,15,13,f);p(4,10,17,13,f);for(let a of [4,16]){p(a,7,5,7,f);if(id==8)p(a==4?2:18,12,5,10,'bf7540');r(a+3-(a==16?3:0),15,2,3,'32262c')}r(11,18,3,2);r(6,22,13,3,id==11?'ae8aba':'55759b');r(11,24,3,3,'ffdc81');return c}
if(!preview&&id<0&&dir==1){g.translate(24,0);g.scale(-1,1)}
let z=!preview&&id<0?step:0;p(6,24-z,6,7,colors[shoe]);p(13,24+z,6,7,colors[shoe]);p(5,21,15,6,colors[(v+1)%10]);p(4,15,17,9,tops[u]);r(5,21,2,2,skin);r(18,21,2,2,skin);if(style%3==1||style==5)p(5,0,9,7,hair);p(4,3,16,13,hair);p(2,6,20,style%3==2?16:9,hair);p(5,8,15,10,skin);r(5,6,14,4,hair);r(5+style%9,9,4,3,hair);r(8,12,2,3);r(16,12,2,3);r(11,16,3,1,'b87762');if(style>5)p(0,9,5,style, hair);if(acc==3)g.strokeStyle='#483645',g.strokeRect(6.5,11.5,5,4),g.strokeRect(14.5,11.5,5,4);if(acc==1)r(5,18,15,2,'aa5152');if(acc==2)p(1,10,5,7,'a5b1c0');if(acc==4)r(5,7,4,3,'ffe1af')
if(hat){p(4,1,17,7,tops[hat]);p(1,6,22,3,tops[hat])}if(bag)p(1,16,5+bag,9,colors[bag+1]);if(!preview&&id<0&&dir==3)p(3,5,18,13,hair)
return c}
const hairTones='栗子棕 黑莓紫 焦糖棕 奶茶金 深可可 豆沙粉 銀霧灰 深海藍 紅茶棕 橄欖棕'.split(' ')
const shirtTones='蜂蜜黃 鼠尾草綠 珊瑚粉 湖水藍 薰衣草紫 燕麥米 酒紅 松柏綠 暮光紫 杏桃橘 霧藍灰 奶油白'.split(' ')
const wardrobeChoices=[
 ['髮型','左分短髮 左分丸子頭 左分長髮 中分短髮 中分丸子頭 丸子披肩髮 右分短側束 右分丸子側束 右分長側束 左分低馬尾 丸子低馬尾 長髮低馬尾'.split(' ')],
 ['髮色',hairTones,colors],
 ['膚色','淺杏 暖杏 蜜桃 小麥 古銅 深棕'.split(' '),skinTones],
 ['上衣',shirtTones,tops],
 ['下身',hairTones.slice(1).concat(hairTones[0]),colors.slice(1).concat(colors[0])],
 ['鞋子',hairTones.slice(0,6),colors.slice(0,6)],
 ['帽子',['不戴帽子',...shirtTones.slice(1,9).map(s=>s+'帽')],tops.slice(0,9).map((s,k)=>k?s:null)],
 ['配件',['不戴配件','磚紅圍巾','霧藍耳機','深棕方框眼鏡','奶油黃髮夾']],
 ['包包',['不背包','焦糖棕小包','奶茶金中包','深可可大包'],[null,...colors.slice(2,5)]]
]
function wardrobe(){
 const tmp=S.look.slice()
 show('旅人衣櫃','<div class="row" style="position:sticky;top:0;background:#fff9eb;z-index:2"><div id="model" style="width:76px"></div><label>旅人名字<input id="nm" maxlength="14" value="'+esc(S.name)+'"></label></div><div class="row" id="looks"></div>',[['換好出門',()=>{S.name=$('nm').value.trim()||'旅人';S.look=tmp;save();box.close();move(0,0)},'primary']])
 const redraw=()=>$('model').replaceChildren(sprite(-1,tmp,true))
 redraw()
 wardrobeChoices.forEach(([category,options,palette],i)=>{
  const field=document.createElement('label'),title=document.createElement('span'),swatch=document.createElement('span'),select=document.createElement('select')
  title.textContent=category
  title.append(swatch)
  field.style.minWidth='0'
  select.style.width='100%'
  select.setAttribute('aria-label',category)
  options.forEach((name,k)=>select.add(new Option(name,k)))
  select.value=tmp[i]
  const paint=()=>{
   const hex=palette?.[tmp[i]]
   swatch.style.cssText=hex?'display:inline-block;vertical-align:middle;margin-left:8px;width:22px;height:14px;border:1px solid #503b3b55;border-radius:4px;background:#'+hex:'display:none'
  }
  paint()
  select.onchange=()=>{tmp[i]=+select.value;paint();redraw()}
  field.append(title,select)
  $('looks').append(field)
 })
}
const points=[]
function place(i,a,b,npc){let title=npc?locals[i]:rooms[i],fn=npc?()=>talk(i):()=>enter(i),el=button($('world'),npc?'':title,fn,npc?'person':'loc');el.style.cssText='left:'+a+'%;top:'+b+'%';el.title=title;el.setAttribute('aria-label',title);if(npc)el.append(sprite(i));points.push({a,b:npc?b:b<40?33:60,title,fn})}
function move(dx,dy){x=Math.max(4,Math.min(96,x+dx));y=Math.max(31,Math.min(62,y+dy));if(y<39||y>55){let gate=[16,49,81].find(a=>Math.abs(a-x)<4);if(gate)x=gate;else y=y<39?39:55}
step=dx||dy?1-step:0;if(dx||dy)dir=dx<0?1:dx>0?2:dy<0?3:0
$('hero').style.cssText='left:'+x+'%;top:'+y+'%';$('hero').replaceChildren(sprite(-1));let d=p=>Math.hypot((p.a-x)*1.5,p.b-y);near=points.slice().sort((a,b)=>d(a)-d(b))[0];if(d(near)>9)near=null;$('hint').textContent=near?'Enter　'+near.title+'　›':S.name+'，靠近居民或沿小徑走進屋裡。';if(near&&points.indexOf(near)<6&&(y==31||y==62))near.fn()}
function map(){show('星見町地圖','<p>北邊有營地、家和花房，往南能聞到咖啡香。選擇地點直接前往。</p>',rooms.map((s,i)=>[s,()=>enter(i)]))}
function start(){if(active)return;active=true;$('start').remove();[[16,28],[17,70],[49,29],[81,70],[81,29],[49,70]].forEach(([a,b],i)=>place(i,a,b,false));[12,39,27,61,86,69,94,6].forEach((a,i)=>place(i,a,[54,53,44,44,43,54,54,43][i],true));move(0,0);if(!localStorage.getItem(key))wardrobe()}
$('go').onclick=start
function talk(i,k=0,answer=false){let a=facts[i],n=(day+k)%a.length,[f,u,v]=a[n];show(locals[i]+' · '+roles[i],'<div id="portrait"></div>'+esc(S.name)+'，'+esc(f)+'。'+(answer?'<p class="panel">'+esc(u)+'？<br>'+esc(v)+'</p>':''),[...(!answer?[[u+'？',()=>talk(i,k,true)]]:[]),['再聊一則',()=>talk(i,k+1)], [S.book.includes(i+'-'+n)?'已收藏':'收藏知識',b=>{S.book=[...new Set([...S.book,i+'-'+n])];save();b.textContent='已收藏'}],...(personal?[['聊今天的新聞',()=>news(i)]]:[]),['再見',()=>box.close()]]);let c=sprite(i);c.className='avatar';$('portrait').append(c)}
function book(){show('知識手冊 · '+S.book.length,S.book.map(k=>{let [i,n]=k.split('-'),[f,u,v]=facts[i][n];return '<details><summary>'+locals[i]+' · '+esc(f)+'</summary>'+esc(u)+'？ '+esc(v)+'</details>'}).join('')||'和居民聊天，按下「收藏知識」就能把故事帶回來。')}
function scene(){return '<div id="scene" class="scene" style="background-image:url(r'+room+'.webp)"></div>'}
function cast(j){for(let id of [-1,j])if(id!=null){let c=sprite(id);c.style.left=id<0?'29%':'59%';$('scene').append(c)}}
function enter(i){if(i==5)return book();room=i;show(rooms[i],scene()+'今天想請誰陪你看牌？',[...teachers.map((a,j)=>[a,()=>choose(j)]),...(i==2?[['打開衣櫃',wardrobe]]:[]),['回小鎮',()=>box.close()]]);cast();[...$('opts').children].slice(0,5).forEach((b,j)=>{let c=sprite(8+j);c.className='avatar';b.prepend(c)})}
function choose(j){teacher=j;show(teachers[j]+' · '+rooms[room],scene()+voice[j]+' 今天想聊哪一件事？',topics.map((a,i)=>[a,()=>ask(i)]));cast(j+8)}
function ask(i){t=i;show(topics[i]+' · '+teachers[teacher],'<p>你希望了解哪一件具體的事？可以自己寫，或選一個方向。</p><textarea id="q" maxlength="150" placeholder="例如，未來三個月轉職前要做好哪些準備？"></textarea><div id="prompt"></div>',[...focus[t].map(s=>[s,()=>{$('q').value='關於'+s+'，我可以先做什麼？'}]),['確認問題',()=>{q=$('q').value.trim();if((!q||q.length<4||((!q||q.length<4||(q.length<7&&!scenario(t,q)[2]))&&!scenario(t,q)[2]))||/^(最近|我|我的|這陣子|未來|工作|感情|運勢|會|好|嗎|怎麼樣|如何|呢|？|\?)+$/.test(q)){$('prompt').textContent='想多了解一點，你在意的是「'+focus[t].join('」還是「')+'」？選一項或補上情境再確認。';return}show('準備洗牌',esc(q)+'<p>解讀方向 · '+scenario(t,q)[1]+'（依關鍵字判斷）</p><p>'+positions[t].join('　→　')+'</p>',[['洗牌',shuffle],['修改問題',()=>{ask(t);$('q').value=q}],...gpt('請以'+teachers[teacher]+'的口吻，每次問一題，幫我釐清這個塔羅問題：'+q)])},'primary']])}
function random(n){let a=new Uint32Array(1);do{crypto.getRandomValues(a)}while(a[0]>=4294967296-4294967296%n);return a[0]%n}
function shuffle(){draw=[];revealed=0;pile=names.map((_,id)=>({id,r:random(2)}));for(let i=77;i;i--){let k=random(i+1);[pile[i],pile[k]]=[pile[k],pile[i]]}tone(330);fan(0)}
function fan(p){show('選第 '+(draw.length+1)+' 張 · '+positions[t][draw.length],'<small>已選 '+draw.length+' / 3　牌組 '+(p+1)+' / 7</small><div id="fan" class="fan"></div>',[['上一排',()=>fan((p+6)%7)],['下一排',()=>fan((p+1)%7)]]);pile.slice(12*p,12*p+12).forEach((a,i)=>{let b=button($('fan'),'✧',()=>{draw.push(a);tone(630);draw.length===3?read():fan(p)},'back flip');b.disabled=draw.includes(a);b.title='位置 '+(12*p+i+1);b.setAttribute('aria-label',b.title)});$('fan').querySelector('button:not(:disabled)')?.focus()}
const label=a=>names[a.id]+'・'+(a.r?'逆':'正')+'位',idea=a=>meaning[a.id][a.r],card=a=>'<img class="face flip" style="rotate:'+180*a.r+'deg" src="cards/'+a.id+'.webp" alt="'+label(a)+'"><br>'+label(a)+'<br><small>'+en[a.id]+'</small>'
// Traditional motifs, independent of the artwork. Each pair selects distinct upright / reversed guidance.
const motifs=`懸崖邊的白狗提醒旅人留意腳下01
桌上四種器物象徵已握在手中的能力04
黑白雙柱之間的帷幕暗示尚未揭露的資訊11
豐收的麥田需要長期照料23
石座讓人坐得穩，也讓人難以移動43
交叉的鑰匙象徵前人留下的方法25
天使下的兩人提醒你選擇也包含承諾21
方向相反的兩隻獅身人面獸需要共同目標01
女子輕撫獅口，展現柔和的勇氣24
提燈只照亮腳邊的一段路12
輪上的升降象徵變化不全由人控制05
天平要求雙方的付出都被衡量13
倒掛者用不同視角看原來的世界15
遠方日出象徵結束後才有空間開始55
兩杯之間流動的水代表持續微調43
鬆動的鎖鏈暗示有些束縛可以解開35
閃電揭開結構裡早已存在的裂縫51
灌溉土地與水池的兩股水象徵修復04
月下蜿蜒的小徑讓熟悉的景物也變得曖昧11
孩子與白馬帶出坦率表達的力量02
號角喚醒沉睡的經驗，邀你重新選擇51
花環象徵一個循環的完成54
發芽的木杖代表剛浮現的衝勁01
手中的地球象徵比較不同路徑10
遠望船隻提醒你，回音需要時間04
花環下的聚會代表分享成果22
交錯的木杖讓不同立場浮到檯面23
桂冠帶來肯定，也引出對掌聲的期待03
高處的防守者需要選擇值得守的界線31
飛行的木杖象徵訊息加速01
包紮過的守衛仍守著最後一道防線43
成捆的木杖遮住視線，責任可能太重35
侍者仔細打量木杖，想像新的用途04
躍起的馬象徵行動快過思考01
向日葵象徵願意展露自我03
王座上的火蜥蜴代表帶動他人的熱情02
滿溢的杯子象徵感受需要出口24
兩人交換杯子象徵雙向回應23
三人舉杯代表同伴的支持23
眼前的杯子可能因疲倦被忽略40
倒下的杯子讓人暫時看不見仍站立的杯子45
花杯連著記憶與熟悉的善意25
雲中的杯子裝著尚未實現的想像11
離開杯子的人正為自己尋找新方向51
整排金杯映出已經擁有的滿足41
彩虹下的家人象徵對共同生活的期待22
杯中探頭的魚像一句意外的邀請21
騎士捧杯前行，讓心意變得可見21
精巧的杯蓋提醒你分辨自己和別人的心情23
波浪中的王座象徵情緒起伏時的穩定42
劍尖的皇冠象徵清晰的辨識力11
蒙眼交叉雙劍的人把決定暫時擱置10
雨中的心提醒你替受傷的感受命名44
安靜的臥像象徵留白與休整43
散落的劍提醒你留意爭勝的代價32
渡船代表逐步離開混亂的環境51
回頭張望的身影暗示仍有資訊未說出口12
鬆綁的可能藏在劍與劍的空隙間10
夜裡掩面的身影象徵腦中反覆預演的擔憂42
黑夜盡頭的晨光暗示舊方法已走到終點54
迎風持劍的侍者提醒你保持查證的習慣11
疾奔的馬象徵想立刻得到答案01
高舉的劍與伸出的手並存，界線也能帶著善意32
端坐的國王象徵一致的判斷標準12
掌中的錢幣代表能夠落地的機會01
無限符號串起兩枚錢幣，象徵動態平衡43
工匠和同伴對照圖紙，象徵分工與校準22
緊抱的錢幣同時代表安全感與顧慮35
窗內的燈火提醒你留意可求助的地方22
分配錢幣的天平象徵互惠23
停下來察看果實的人正在衡量投入14
重複雕刻的工匠象徵累積與熟練04
葡萄園的收成應當帶來可自由支配的時間43
家族庭院象徵多年累積的基礎41
侍者捧起錢幣，象徵把好奇變成練習04
停穩的馬暗示穩定推進也需要耐性45
懷抱錢幣的人提醒你照顧日常43
繁茂的藤蔓和王座象徵長期經營43`.split('\n')
const lenses=[
['主動試探','有些條件已經具備，接下來需要真實回應，才能知道想像和現實差多遠','一有進展就加碼，容易把短暫的熱情當成長期承諾','做一次成本低、可以撤回的嘗試，根據回應決定是否加碼'],
['查清資訊','目前的推測裡可能混著擔心和期待，尤其要分清親眼所見與自己補上的情節','資訊不足時，焦慮很容易替你填上最壞的答案','找出一個足以改變決定的未知數，向能直接回答的人核實'],
['建立對話','你看重的可能是有人理解你的努力，或願意一起分擔','如果只有一方猜測另一方的期待，表面順利也會累積落差','提出一個具體請求，留出對方說明需求或拒絕的空間'],
['守住界線','安全感可能來自熟悉的安排，但維持它也有看不見的成本','當你用更多時間換取認可，常會低估自己已經付出的代價','先定下不願再犧牲的條件，越過界線時就重新協商'],
['穩住節奏','過去累積的成果值得珍惜，現在也需要留意自己還剩多少心力','疲累可能影響判斷，把一時的耗竭誤認成長期沒有希望','先縮小範圍，等精力恢復再檢查原本的判斷是否仍然成立'],
['調整方向','舊做法曾經有用，如今可能已經無法回應你新的需要','過去投入得越多，越容易為了不浪費而延續不合適的做法','停下一項已經失效的做法，保留仍有用的部分再試另一條路']]
const cases=`2|轉職|轉職 換工作 跳槽 離職 辭職 換公司 轉行|你想離開的是目前的環境，還是這份工作的核心內容|只看新職稱或薪水，可能把加班和管理風格的問題一起帶到下一份工作|可以開始面試，等條件確認再決定是否離職|適合先探索職缺，暫緩提出離職|列出現職想保留的兩項優點和最想改變的一件事|挑兩個職缺，面試時請對方描述上週的實際工作節奏|拿到書面條件後，逐項比較工時、權責與成長空間
2|升遷|升遷 升職 晉升 升等 升官|你希望增加的是決策權、薪酬，還是被看見的機會|承接更多工作不一定證明你能勝任下一個職級|可以主動約談升遷，從成果談起|先談晉升標準，暫時不要用額外工時換口頭承諾|整理兩個能看出你如何影響團隊成果的案例|約主管談「離下一職級還差哪一項可觀察的成果？」|會後寫下雙方同意的指標和下次檢視日期
2|薪資協商|加薪 談薪 調薪 薪水 薪資|你希望報酬能反映哪一項新增的責任|只說自己很辛苦，主管可能仍不清楚貢獻的規模|可以提出有成果佐證的調薪要求|先確認薪資評估方式再談數字|整理原有和新增職責|用一項可核實的成果說明影響|確認決策者與答覆日期
2|求職|面試 錄取 offer 求職 找工作 履歷 應徵|你對職缺的期待是否和實際工作吻合|把等待消息當成被拒絕，可能打亂其他求職安排|主動跟進，同時保留其他機會|先補足職務資訊，避免只等一家回覆|比對職缺要求與履歷|準備一個解決問題的例子|依約定時程詢問下一關並繼續投遞
2|職場溝通|主管 同事 團隊 老闆 溝通|你希望對方改變的是哪一個可觀察的行為|把分工不清解讀成態度問題，容易使雙方更防衛|適合私下談一個具體事件|先核對分工和時間線再溝通|寫下一次事件的時間和影響|用「下次能否先通知我」提出請求|確認誰負責跟進和交付時間
2|創業|創業 開店 接案 副業|你想做的服務是否有人願意付費|朋友的鼓勵和真實訂單之間仍有距離|適合小規模試賣|暫緩擴張，先確認需求|寫出一個明確客群|邀三位潛在客戶試用|用實際付費意願決定是否擴大
1|復合|復合 復合嗎 前任 挽回 分手後|你懷念的是這個人，還是有人陪伴的日常|如果當初分開的原因仍在，短暫的熱絡也可能重演舊衝突|雙方都願意時，可以先聊聊近況|先別急著復合，確認原本的問題是否有改變|寫下分開時最難處理的一件事|若對方願意聯絡，聽聽彼此會怎麼改變|以持續的行動判斷，尊重拒絕和不聯絡的界線
1|表達好感|告白 暗戀 曖昧 追求 喜歡我 主動 約會 約他 約她|你想知道對方的感受，還是想讓對方知道你的心意|單次回訊的速度無法證明喜歡或拒絕|可以提出一次輕鬆的邀約|先觀察互動，暫緩要求關係承諾|回想最近兩次由誰主動開啟對話|提出一個可婉拒的邀請|留意對方是否也願意安排時間，避免反覆追問
1|認識新對象|桃花 脫單 單身 新戀情 正緣|你希望和新對象分享什麼日常|只看初見的心動，可能忽略相處是否自在|可以增加自然認識人的機會|先釐清期待，無須急著確立關係|列出兩個真正喜歡的活動|參加一次能重複見面的聚會|留意談話是否有來有往
1|關係去留|分手 離婚 該離開|你希望這段關係保留哪些互相尊重的部分|害怕孤單可能使人忽略反覆失望的原因|可以把去留條件說清楚|先保護自己的界線，保留決定空間|記錄反覆出現的衝突|向可信任的人描述實際經歷|依安全感與具體改變評估去留
4|論文進度|論文 研究 指導教授 畢業|目前最卡的是研究問題、資料取得，還是分析方法|不斷延伸文獻可能讓研究範圍越來越大|適合拿一頁草稿和老師討論|先縮小題目，再增加資料量|寫下一句可回答的研究問題|列出回答它需要的資料及取得方式|帶著最不確定的兩點請老師給回饋
4|交換申請|交換 留學 申請學校|你最重視的是課程內容、文化體驗或職涯連結|只看校名容易忽略學期、先修和名額限制|可以著手申請並保留備案|先核對資格與可選課程|列出兩門必修讀的課|對照當學期課綱和申請期限|排出首選及一所符合條件的備選
4|考試準備|考試 考上 成績 檢定 通過|你需要加強的是理解、速度還是穩定度|重讀熟悉的內容可能掩蓋獨立作答時的困難|可以開始限時模擬|先修正最常見的錯誤|不看答案限時做一組題|將錯誤分成觀念、粗心與時間不足|兩天後換題重測
0|人際互動|互動 人際 朋友 家人|今天想讓誰知道你的想法|匆忙回應容易錯過對方真正的需要|適合主動開啟一段對話|留點時間聽完再回應|挑一個不趕時間的時段|問對方想被傾聽還是需要建議|用一句話核對彼此理解
0|今日安排||今天哪件事完成後會讓你最安心|臨時要求可能擠掉原來最重要的安排|把握今天先推進一件要事|今天適合減量，留出緩衝|挑一件非做不可的事|留一段不被訊息打斷的時間|睡前記下完成了什麼和明天的第一步
1|感情相處||你希望對方怎麼回應，才會覺得被重視|默契不一定代表雙方對關係有相同期待|適合坦白說出一項需要|先確認彼此是否願意談，再決定關係下一步|寫下一件讓你在意的小事|用「當時我感覺」描述感受|觀察雙方是否願意各做一個調整
2|工作發展||你想累積哪種能帶走的能力|花最多時間的工作不一定最能幫你成長|可以爭取一項能展示能力的新任務|先確認工作優先順序，再承接新責任|列出本週耗時最多的三件事|標出哪件最符合發展目標|和主管確認一項可以延後或移交的任務
3|財務安排||你想增加的是可支配的餘裕還是穩定感|忽略固定支出會高估能動用的資源|適合整理收支並設定可追蹤的目標|先核對現金需求，暫緩衝動決定|記錄一週實際支出|分開必要與可調整的項目|月底對照目標與實際差額
4|學習計畫||你想學會後能獨立完成什麼|讀過不代表能在需要時回想起來|可以用小作品檢驗學習成果|先縮小本週的學習範圍|選一個最不熟的概念|闔上書用自己的話解釋|請同學指出一處不清楚的地方
5|自我探索||不需要向任何人交代時，你最想保留什麼|習慣迎合別人的期待可能讓自己真正的偏好變得模糊|可以為自己的需要保留一段時間|先卸下一項多餘的要求|寫下最近一次勉強答應的事|試著為自己保留半小時|觀察之後的心情與身體感受
6|眼前的選擇||兩個選項各自滿足了你哪一種需要|只看理想結果可能漏掉需要承擔的代價|先試走可以回頭的一步|先補足資訊，再做長期承諾|寫下最在意的條件|各列一項收益與代價|約定一個日期，用實際結果重新比較`.split('\n').map(s=>s.split('|'))
function scenario(i,s){
 const hits=cases.filter(([k,,words])=>words&&(k==i||i===6)&&words.split(' ').some(w=>s.toLowerCase().includes(w)))
 return hits[0]||cases.find(([k,,words])=>k==i&&!words)
}
function interpret(i,s,cards,who){
 const [,subject,,need,risk,yes,wait,...actions]=scenario(i,s)
 const timer=s.match(/(?:未來|接下來|這|今|本|近|下|明|今年|明年|最近)(?:[一二三四五六七八九十兩半\d]+個?)?(?:週|天|個月|月|年|季|星期)(?:內)?/)?.[0]
 const teacherId=Math.max(0,teachers.indexOf(who))
 const parts=cards.map(a=>{let sym=motifs[a.id],key=+sym.slice(-2)[a.r];return {symbol:sym.slice(0,-2),key,l:lenses[key]}})
 const [first,second,last]=parts
 const [a,b,c]=cards.map(idea)
 const cautious=[1,3,4,5].includes(last.key)||[3,5].includes(second.key)
 const advice=(timer?timer+'，':'')+(cautious?wait:yes)+'。'
 const notes=[
 ['汪！想想最讓你安心的一刻。','別急著把責任全扛起來。','先完成一小步就很棒了！'],
 ['先聽聽心裡那個細小的聲音。','你可以承認自己也會不安。','怎麼做，才能同時照顧自己的感受？'],
 ['我們先看手上的條件。','這裡有個容易漏掉的成本。','試一次，再用結果校正判斷。'],
 ['喵，你真正捨不得的是什麼？','先別替別人或未來寫好劇本。','如果拿掉面子，你還會這樣選嗎？'],
 ['孩子，回想一路走來的收穫。','慢一點，看看這條路上的老習慣。','留點餘地，之後才有轉彎的空間。']][teacherId]
 const detail=cards.map((v,j)=>{
 const {symbol,l}=parts[j]
 const context=[(i===6?'回看過去，':'')+l[1]+'。放在「'+subject+'」上，值得釐清的是，'+need+'？',
 (i===6?'眼下，':i===5?'這份需求容易被忽略。':'要留意的是，')+l[2]+'。以'+subject+'來說，'+risk+'。',
 (i===6?'如果沿著這個方向走，可以先': '對於'+subject+'，建議你')+l[3]+'。具體來說，'+(cautious?actions[0]:actions[1])+'。'][j]
 return notes[j]+'<p>偉特牌的傳統意象中，'+symbol+'。'+(v.r?'逆位在這裡提醒你留意':'正位在這裡指向')+'「'+idea(v)+'」。</p>'+context
 })
 const relation=first.key===second.key?'前兩張牌都指向「'+first.l[0]+'」，同一種做法可能既是你的習慣，也是需要重新檢視的地方。':second.key===last.key?'後兩張牌都指向「'+last.l[0]+'」，眼前最難處理的部分，恰好也是最值得先下手的地方。':first.key===last.key?'首尾兩張牌都指向「'+first.l[0]+'」，可以保留原本有效的做法，針對中間的阻力調整。':'這組牌的重點是從「'+first.l[0]+'」轉向「'+last.l[0]+'」。'
 const personalNote=[
 '今天完成「'+actions[0]+'」就好。先給自己一個能做到的小目標，別急著一次解決全部。',
 '當你想到「'+actions[1]+'」時，留意自己是期待還是緊張。那份感覺或許能讓你理解自己有多需要安全感。',
 '把「'+actions[2]+'」排進行事曆。到時候用一項實際變化來判斷，不靠印象打分數。',
 '喵，如果你最好的朋友也在煩惱'+subject+'，你會願意讓他付出同樣的代價嗎？把那句真心話也送給自己。',
 '等你做完「'+actions[0]+'」，隔一晚再看看。多給自己一點時間，常常就能分辨一時的情緒和長久的願望。'
 ][teacherId]
 const specific=cards[2].id===15&&!cards[2].r?(subject==='轉職'?'惡魔牌的鎖鏈，可能是捨不得的年資、獎金或職稱。把這些條件暫時拿掉，想想新工作的日常還值不值得你換。':subject==='升遷'?'惡魔牌的鎖鏈，可能是一句沒有期限的「再多做一點」。如果要先代理新職務，請主管說明代理多久、誰來評核，以及何時會有結果。':''):''
 const reason=relation+'從'+names[cards[0].id]+'的「'+a+'」來看，'+first.l[1]+'。但'+names[cards[1].id]+'帶出的「'+b+'」提醒你，'+risk+'。因此，'+names[cards[2].id]+'的「'+c+'」可以落實為一個判斷原則：'+last.l[3]+'。'+specific+'<p>'+personalNote+'</p>'
 const follow=[['我可能忽略了什麼？',second.l[2]+'。把「'+risk+'」當成待驗證的假設，找一件支持它的事和一件反例。'],['怎麼判斷時機？','先看你能否做到「'+actions[1]+'」。若回應仍然模糊，先保留選擇。取得明確回應後，再'+actions[2]+'。'],['我真正需要的是什麼？',need+'？分別寫下「我想要」和「我害怕失去」的答案，看看兩者是否指向同一個選擇。']]
 return {detail,advice,actions,reason,follow,subject}
}
function read(hist){
 const n=hist?3:revealed,arr=hist?hist.cards:draw,i=hist?hist.t:t,pos=positions[i],who=hist?hist.who:teachers[teacher],s=hist?hist.q:q
 const {detail,advice,actions,reason,follow,subject}=interpret(i,s,arr,who)
 const section=j=>'<b>'+pos[j]+' · '+label(arr[j])+'</b><p>'+detail[j]+'</p>'
 let body='<small>綜合解讀 · '+subject+'</small><p>'+esc(s)+'</p>'
 if(n===3)body+='<div class="panel"><b>'+advice+'</b></div>'
 body+='<div class="spread">'+arr.map((a,j)=>'<div>'+pos[j]+(j<n?card(a):'<div class="back">✧</div>')+'</div>').join('')+'</div>'
 if(n&&n<3)body+='<div class="panel">'+section(n-1)+'</div>'
 if(n===3){
 body+='<h3>三張牌如何連在一起</h3><p>'+reason+'</p><h3>可以做的三件事</h3><ol>'+actions.map(x=>'<li>'+x+'</li>').join('')+'</ol>'
 body+=arr.map((a,j)=>'<details '+(j===2?'open':'')+'><summary>'+pos[j]+' · '+label(a)+'</summary><div class="panel">'+detail[j]+'</div></details>').join('')
 body+='<small>依問題關鍵字與牌陣解讀，供自我探索，無法預知結果或代替他人表態。</small><h3>繼續聊這組牌</h3>'+follow.map(([title,text])=>'<details><summary>'+title+'</summary><p>'+text+'</p></details>').join('')
 if(!hist){S.logs.unshift({cards:arr,t:i,who,q:s,lines:detail,date});S.logs=S.logs.slice(0,200);save()}
 }
 show(who+' · '+(hist?hist.date:topics[i]),body,n<3?[['翻開第 '+(n+1)+' 張',()=>{revealed++;tone(600+revealed*110);read()},'primary']]:[...gpt('請以星見町塔羅師'+who+'的口吻，使用繁體中文進行綜合型解讀。首句直接回答我的問題，再依偉特象徵、正逆位、心理需求與三牌互動說明理由，給三項具體建議及三個追問。不重抽、不斷言未來或替別人讀心。問題：'+s+'。牌陣：'+arr.map((a,j)=>pos[j]+label(a)).join('，')),...(hist?[['回日記',journal]]:[]),['回小鎮',()=>box.close()]])
}
function journal(){show('占卜日記', '紀錄只保存在這個瀏覽器，最多 200 筆。',[['塔羅圖鑑',atlas],...S.logs.map(a=>[a.date+' · '+a.q,()=>read(a)])])}
function atlas(){let ids=[...new Set(S.logs.flatMap(a=>a.cards.map(b=>b.id)))];show('塔羅圖鑑 · '+ids.length+' / 78',ids.map(i=>'<details><summary>'+names[i]+' · '+en[i]+'</summary><img width="140" src="cards/'+i+'.webp"><p>正位　'+meaning[i][0]+'<br>逆位　'+meaning[i][1]+'</p></details>').join('')||'抽過的卡片會出現在這裡。')}
function gpt(){return []}
function sound(){if(ac){ac.close();ac=null}else{ac=new AudioContext();tone(522)}$('sound').textContent=ac?'♫ 開':'♫ 關'}
for(let [s,f] of [['地圖',map],['衣櫃',wardrobe],['日記',journal],['手冊',book],...(personal?[['町報',()=>news()]]:[]),['♫ 關',sound]]){let b=button($('bar'),s,()=>{if(!active)start();f()});if(f==sound)b.id='sound'}
for(let [s,a,b] of [['←',-3,0],['↑',0,-3],['↓',0,3],['→',3,0],['互動',0,0]])button($('pad'),s,()=>{if(!active)start();else if(a||b)move(a,b);else near?.fn()})
let rain=day%4===1;$('clock').textContent=date.slice(5)+' · '+(hour<6||hour>=18?'夜晚':hour<12?'早晨':'午後')+' · '+(rain?'小雨':'晴');$('sky').style.backgroundColor=hour<6||hour>=18?'#2d315070':hour>16?'#efa87033':'transparent';for(let i=0;i<24;i++)$('sky').innerHTML+='<i style="left:'+Math.random()*98+'%;animation-delay:-'+Math.random()*8+'s;animation-duration:'+(rain?1.4:9)+'s">'+(rain?'╱':'·')+'</i>'
document.addEventListener('keydown',e=>{let k=e.key;if(document.querySelectorAll("dialog[open]").length>1)return;if(box.open){if(['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName))return;if(k.startsWith('Arrow')){e.preventDefault();let bs=[...box.querySelectorAll('button:not(:disabled)')],j=bs.indexOf(document.activeElement);bs[(j+bs.length+(['ArrowRight','ArrowDown'].includes(k)?1:-1))%bs.length].focus()}if(k=='x')box.close();if(k=='z')document.activeElement.click();return}
if(!active){if(k=='Enter'){e.preventDefault();start()}return}let fn={ArrowLeft:()=>move(-1.5,0),ArrowRight:()=>move(1.5,0),ArrowUp:()=>move(0,-1.5),ArrowDown:()=>move(0,1.5),Enter:()=>near?.fn(),z:()=>near?.fn(),m:map,b:journal,i:book,v:sound}[k];if(fn){e.preventDefault();fn()}})
let beat=0;setInterval(()=>{if(ac){let a=[261.63,329.63,392,493.88,440,392,329.63,293.66,220,261.63,329.63,392,293.66,329.63,246.94,196];tone(a[beat++%a.length])}},1050)
box.addEventListener('click',e=>{if(!e.target.matches('img.face'))return;let z=document.createElement('dialog');z.style.width='min(400px,92vw)';z.innerHTML=e.target.outerHTML+'<center>'+esc(e.target.alt)+' · 點一下返回</center>';document.body.append(z);z.onclick=()=>z.close();z.onclose=()=>z.remove();z.showModal()})
