if(!String.prototype.replaceAll)String.prototype.replaceAll=function(a,b){return this.split(a).join(b)};
if(!Object.hasOwn)Object.hasOwn=function(o,k){return Object.prototype.hasOwnProperty.call(o,k)};
const SOUND={"shift":"word-1.mp3","oxygen":"word-2.mp3","supply":"word-3.mp3","last":"word-4.mp3","signal":"word-5.mp3","confirm":"word-6.mp3","source":"word-7.mp3","accident":"word-8.mp3","rescue":"word-9.mp3","delay":"word-10.mp3","record":"word-11.mp3","channel":"word-12.mp3","connect":"word-13.mp3","hang up":"word-14.mp3","safe":"word-15.mp3","lie":"word-16.mp3","worry":"word-17.mp3","exit":"word-18.mp3","block":"word-19.mp3","spare":"word-20.mp3","escape":"word-21.mp3","pod":"word-22.mp3","reach":"word-23.mp3","tunnel":"word-24.mp3","follow":"word-25.mp3","night shift":"read-0.json","space station":"read-0.json","get off work":"read-0.json","for once":"read-0.json","on duty":"read-0.json","lead to":"read-0.json","on its way":"read-0.json","escape pod":"read-0.json","a piece of cake":"read-1.json","power went out":"read-1.json","all over":"read-1.json","last month":"read-1.json","went wrong":"read-1.json","worry about":"read-1.json","the other":"read-1.json","a dot":"read-1.json","stayed with me":"read-2.json","sleep for a bit":"read-2.json","after all":"read-2.json","in the dark":"read-2.json","start over":"read-2.json","on the night of":"read-2.json","how long":"read-2.json","a few":"read-2.json","at your end":"read-3.json","get stuck":"read-3.json","out of":"read-3.json","explain":"read-3.json","trust":"read-3.json","promise":"read-3.json","press":"read-3.json","oct":"read-3.json","you’re":"read-4.json","on":"read-4.json","the":"read-4.json","night":"read-4.json","at":"read-4.json","space":"read-4.json","station":"read-4.json","it’s":"read-4.json","your":"read-5.json","sister’s":"read-5.json","birthday":"read-5.json","ribs":"read-5.json","are":"read-5.json","table":"read-5.json","sister":"read-5.json","won’t":"read-5.json","cut":"read-6.json","cake":"read-6.json","until":"read-6.json","you":"read-6.json","get":"read-6.json","off":"read-6.json","work":"read-6.json","a":"read-6.json","photo":"read-7.json","from":"read-7.json","mum":"read-7.json","is":"read-7.json","holding":"read-7.json","home":"read-7.json","awake":"read-7.json","i":"read-7.json","need":"read-8.json","help":"read-8.json","my":"read-8.json","will":"read-8.json","only":"read-8.json","six":"read-8.json","hours":"read-8.json","i’m":"read-8.json","here":"read-9.json","save":"read-9.json","ok":"read-9.json","i’ll":"read-9.json","type":"read-9.json","easier":"read-9.json","than":"read-9.json","talking":"read-9.json","got":"read-10.json","gloves":"read-10.json","for":"read-10.json","once":"read-10.json","that":"read-10.json","stupid":"read-10.json","zip":"read-10.json","didn’t":"read-10.json","stuck":"read-11.json","can":"read-11.json","name":"read-11.json","lin":"read-11.json","xia":"read-11.json","do":"read-11.json","id":"read-11.json","number":"read-11.json","too":"read-12.json","used":"read-12.json","toothbrush":"read-12.json","cat":"read-12.json","when":"read-12.json","were":"read-12.json","ten":"read-12.json","blame":"read-12.json","good":"read-13.json","enough":"read-13.json","but":"read-13.json","says":"read-13.json","she":"read-13.json","showing":"read-13.json","old":"read-13.json","photos":"read-13.json","of":"read-14.json","me":"read-14.json","again":"read-14.json","wish":"read-14.json","can’t":"read-14.json","even":"read-14.json","hot":"read-14.json","water":"read-14.json","confirmed":"read-15.json","moon":"read-15.json","base":"read-15.json","three":"read-15.json","something":"read-15.json","went":"read-15.json","wrong":"read-15.json","months":"read-15.json","ago":"read-16.json","just":"read-16.json","and":"read-16.json","took":"read-16.json","her":"read-16.json","vet":"read-16.json","really":"read-16.json","there":"read-16.json","check":"read-17.json","date":"read-17.json","read":"read-17.json","message":"read-17.json","phone":"read-17.json","what":"read-17.json","two":"read-17.json","hiding":"read-17.json","now":"read-18.json","held":"read-18.json","watch":"read-18.json","up":"read-18.json","to":"read-18.json","window":"read-18.json","catch":"read-18.json","light":"read-18.json","time":"read-19.json","right":"read-19.json","jul":"read-19.json","an":"read-19.json","team":"read-19.json","found":"read-19.json","sep":"read-19.json","where’s":"read-19.json","sent":"read-20.json","received":"read-20.json","second":"read-20.json","begins":"read-20.json","test":"read-20.json","complete":"read-20.json","records":"read-20.json","was":"read-20.json","it":"read-21.json","came":"read-21.json","july":"read-19.json","one":"read-21.json","yes":"read-21.json","this":"read-21.json","connects":"read-21.json","nights":"read-21.json","october":"read-3.json","same":"read-21.json","person":"read-22.json","apart":"read-22.json","in":"read-22.json","messages":"read-22.json","may":"read-22.json","remember":"read-22.json","about":"read-22.json","say":"read-22.json","gave":"read-23.json","did":"read-23.json","first":"read-23.json","asked":"read-23.json","if":"read-23.json","needs":"read-23.json","please":"read-23.json","happened":"read-23.json","typed":"read-24.json","dark":"read-24.json","had":"read-24.json","start":"read-24.json","over":"read-24.json","times":"read-24.json","stared":"read-24.json","ages":"read-24.json","before":"read-25.json","hit":"read-25.json","send":"read-25.json","trapped":"read-25.json","someone":"read-25.json","duty":"read-25.json","stayed":"read-25.json","with":"read-25.json","all":"read-26.json","no":"read-26.json","screen":"read-26.json","listen":"read-26.json","after":"read-26.json","whatever":"read-26.json","tell":"read-26.json","next":"read-26.json","don’t":"read-27.json","truth":"read-27.json","sure":"read-27.json","could":"read-27.json","dot":"read-27.json","then":"read-27.json","so":"read-27.json","know":"read-27.json","haven’t":"read-28.json","made":"read-28.json","out":"read-28.json","room":"read-28.json","kept":"read-28.json","deleting":"read-28.json","lied":"read-28.json","want":"read-28.json","main":"read-29.json","blocked":"read-29.json","helped":"read-29.json","find":"read-29.json","wanted":"read-29.json","thank":"read-29.json","knew":"read-29.json","they":"read-29.json","little":"read-30.json","every":"read-30.json","few":"read-30.json","minutes":"read-30.json","look":"read-30.json","see":"read-30.json","i’ve":"read-30.json","reached":"read-30.json","fork":"read-31.json","goes":"read-31.json","east":"read-31.json","other":"read-31.json","west":"read-31.json","blue":"read-31.json","lights":"read-31.json","flashing":"read-31.json","which":"read-32.json","way":"read-32.json","should":"read-32.json","go":"read-32.json","take":"read-32.json","wait":"read-32.json","lead":"read-32.json","still":"read-32.json","there’s":"read-33.json","ice":"read-33.json","glass":"read-33.json","green":"read-33.json","white":"read-33.json","yet":"read-33.json","its":"read-33.json","earth":"read-33.json","looks":"read-34.json","like":"read-34.json","crooked":"read-34.json","sugar":"read-34.json","bead":"read-34.json","going":"read-34.json","sleep":"read-34.json","bit":"read-34.json","come":"read-35.json","end":"read-35.json","morning":"read-35.json","piece":"read-35.json","coming":"read-35.json","stay":"read-35.json","some":"read-35.json","button":"read-35.json","sends":"read-36.json","those":"read-36.json","dots":"read-36.json","guessed":"read-36.json","who":"read-36.json","else":"read-36.json","would":"read-36.json","shine":"read-36.json","ceiling":"read-37.json","power":"read-37.json","tonight":"read-37.json","been":"read-37.json","waiting":"read-37.json","saved":"read-37.json","open":"read-37.json","bottom":"read-37.json","left":"read-38.json","corner":"read-38.json","half":"read-38.json","cup":"read-38.json","away":"read-38.json","set":"read-38.json"},TAGS={"accident": ["cet4"], "all": ["ielts"], "apart": ["cet4"], "awake": ["cet4", "cet6"], "base": ["cet4"], "bead": ["cet6", "ielts"], "blame": ["cet4", "cet6", "ielts"], "block": ["ielts"], "bottom": ["cet4"], "button": ["cet4", "cet6"], "cake": ["cet4"], "catch": ["ielts"], "ceiling": ["cet4", "cet6"], "channel": ["cet4", "cet6", "ielts"], "check": ["ielts"], "come": ["ielts"], "complete": ["cet4", "cet6", "ielts"], "confirm": ["cet4", "cet6", "ielts"], "connect": ["cet4", "cet6"], "crooked": ["cet6", "ielts"], "cup": ["ielts"], "cut": ["ielts"], "dark": ["ielts"], "date": ["ielts"], "delay": ["cet4", "cet6", "ielts"], "dot": ["cet4", "ielts"], "duty": ["cet4", "cet6", "ielts"], "end": ["ielts"], "escape": ["cet4", "cet6"], "even": ["ielts"], "exit": ["cet4", "cet6"], "explain": ["cet4", "cet6"], "follow": ["cet4", "cet6"], "fork": ["cet4", "cet6"], "found": ["cet4", "cet6"], "get": ["ielts"], "glass": ["ielts"], "go": ["ielts"], "good": ["ielts"], "green": ["ielts"], "hit": ["cet4", "cet6", "ielts"], "ice": ["ielts"], "in": ["ielts"], "lead": ["cet4"], "light": ["ielts"], "lights": ["ielts"], "main": ["cet4", "cet6", "ielts"], "may": ["ielts"], "message": ["cet4", "cet6"], "minutes": ["ielts"], "night": ["ielts"], "on": ["ielts"], "once": ["ielts"], "one": ["ielts"], "oxygen": ["cet4"], "person": ["ielts"], "phone": ["cet4", "ielts"], "photos": ["ielts"], "power": ["cet4", "ielts"], "press": ["cet4", "cet6"], "promise": ["cet4", "cet6", "ielts"], "reach": ["cet4", "cet6"], "record": ["cet4", "cet6", "ielts"], "records": ["ielts"], "rescue": ["cet4", "cet6", "ielts"], "room": ["ielts"], "safe": ["cet4", "cet6", "ielts"], "save": ["cet4", "cet6"], "say": ["ielts"], "screen": ["cet4", "cet6"], "second": ["ielts"], "set": ["ielts"], "shift": ["cet4", "cet6", "ielts"], "signal": ["cet4", "cet6", "ielts"], "sleep": ["ielts"], "source": ["cet4", "cet6", "ielts"], "space": ["cet4", "cet6", "ielts"], "spare": ["ielts"], "station": ["ielts"], "stupid": ["cet4", "cet6"], "sugar": ["ielts"], "supply": ["cet4", "cet6", "ielts"], "table": ["ielts"], "take": ["ielts"], "team": ["cet4", "cet6", "ielts"], "test": ["cet4", "cet6", "ielts"], "time": ["ielts"], "trust": ["cet4", "cet6"], "truth": ["cet4", "cet6"], "tunnel": ["cet4", "cet6", "ielts"], "type": ["cet4", "cet6", "ielts"], "used": ["cet4", "cet6"], "water": ["ielts"], "west": ["ielts"], "whatever": ["cet4", "cet6", "ielts"], "window": ["ielts"]},COPYRIGHT="MIT License\n\nCopyright (c) 2025 Linwei\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n";
// Shared story. A forced line stays in English in both reading modes.
const DIALOG={};
function line(id,who,zh,en,force=false,props={}){DIALOG[id]={key:id,who,zh,en,force,...props}}
const stamp=(id,zh,en)=>line(id,'stamp',zh,en);
const msg=(id,who,zh,en)=>line(id,who,zh,en,true);
const reply=(id,en,zh)=>msg(id,'me',zh,en);
function file(id,title,etitle,en,zh,meta={}){line(id,'file',zh,en,true,{title,etitle,rows:true,...meta})}
stamp('a','生日夜 · 10 月 6 日　22:47','6 Oct  ·  22:47');
msg('intro','log','今晚你在空间站值夜班。今天是姐姐的生日。','You’re on the night shift at the space station. It’s your sister’s birthday.');
line('mom','mum','糖醋排骨刚上桌。你姐非要等你下班了才肯切蛋糕。','The ribs are on the table. Your sister won’t cut the cake until you get off work.');
line('photo','mum','妈妈发来的照片 · 姐姐在家里捧着蛋糕。','A photo from Mum. Your sister is holding a cake at home.',false,{photo:true,title:'家庭群 · 生日照',etitle:'A photo from Mum'});
msg('awake','moon','你醒着吗？我需要你帮忙。','Are you awake? I need your help.');
msg('air','moon','我的氧气储备只能再撑六个小时。','My oxygen supply will only last six hours.');

reply('calm','I’m here. Save your oxygen.','我在。省着点用氧气。');
line('calm1','moon','好。我把话筒关了，打字省力气。','OK. I’ll type. It’s easier than talking.');
line('calm2','moon','我把手套摘了。那个总爱咬人的拉链，今天倒是一次就拉开了。','I got my gloves off. For once, that stupid zip didn’t get stuck.');
reply('ask','Can you confirm your name?','可以确认一下你的名字吗？');
line('ask1','moon','林夏。要报身份证号吗？','Lin Xia. Do you need my ID number too?');
line('ask2','moon','你十岁那年拿我的牙刷给猫刷牙，挨骂的还是我。够了吗？','You used my toothbrush on the cat when you were ten. I got the blame. Good enough?');
reply('home','But Mum says you’re home.','可妈说你在家里啊。');
line('home1','moon','她是不是又把我出发前发的照片翻出来了？','Is she showing you old photos of me again?');
line('home2','moon','我倒是想回家。这里连杯热水都没有。','I wish I were home. I can’t even get hot water here.');
msg('sig','station','信号已确认。来源是月球三号基地。','Signal confirmed. Source: Moon Base Three.');
line('memory','log','三个月前，三号基地出过事。上个月你休假时，还和姐姐一起去接她的小猫出院。','Something went wrong at Base Three three months ago. Just last month, you and your sister took her cat home from the vet.');
reply('orderHome','Mum, is she really there?','妈，她真的在你旁边吗？');
reply('orderMoon','Can you check the date for me?','能帮我核对一下日期吗？');
line('mumReply','mum','你姐刚拿我手机看了你的消息。你俩又背着我说什么悄悄话？','She just read your message on my phone. What are you two hiding from me now?');
line('moonReply','moon','我把手腕上的屏幕贴到舷窗边，借了点光。你看这个时间对不对？','I held my watch up to the window to catch the light. Is the time right?');
file('past','家庭群 · 上次救援的完整记录','Family chat · Rescue record','6 Jul  22:47 | Mum · An accident at Moon Base Three!\n7 Jul  04:32 | Mum · The rescue team found her.\n6 Sep  11:20 | Xia · I’m home. Where’s the cat?','7 月 6 日 22:47，妈妈说月球三号基地发生事故。7 月 7 日 04:32，救援队找到了姐姐。9 月 6 日 11:20，姐姐说自己到家了，还问猫在哪儿。',{history:true});
file('link','本次求救 · 通信记录','Live signal · Channel record','Source | Moon Base Three\nSent | 6 Jul  22:47\nReceived | 6 Oct  22:47\nSignal delay | 1 second','来源为月球三号基地。发出时间是 7 月 6 日 22:47，收到时间是 10 月 6 日 22:47，信号延迟仅一秒。');
file('shift','值班记录','Shift record','6 Oct  22:00 | Night shift begins\n6 Oct  22:46 | Channel test complete','10 月 6 日 22:00 开始夜班。22:46 完成频道测试。');
msg('puzzle','station','查查记录。这个信号是在事故当晚发出的吗？','Check the records. Was the signal sent on the night of the accident?');

stamp('b','那句谎话','The lie');
reply('deduce','It was the night of the accident.','是事故当晚。');
reply('dedSignal','The signal came from July.','信号来自七月。');
reply('dedDelay','But the delay is only one second.','可延迟只有一秒。');
reply('dedAir','Yes. Her oxygen supply will only last six hours.','对。她当时的氧气储备只够撑六个小时。');
reply('dedSource','Yes. The source was Moon Base Three.','对。来源是月球三号基地。');
reply('dedConfirm','I can confirm the date. July 6.','日期能确定了。7 月 6 日。');
msg('bridge','station','这个频道连接着两个夜晚。你这边是 10 月 6 日，她那边是 7 月 6 日。','This channel connects two nights. It’s October 6 here and July 6 there.');
line('sense','log','同一个姐姐，隔着三个月。你发出去的话，事故当晚的她能立刻收到。家里的她，或许还记得你接下来要说什么。','It’s the same person, three months apart. Your sister in July can read your messages right now. Your sister at home may remember what you’re about to say.');
line('earth0','earth','妈把手机给我了。你在值夜班对吧？告诉我，你收到的第一句话是什么？','Mum gave me her phone. You’re on the night shift, right? What did the first message say?');
reply('awakeQ','She asked if I was awake.','她问我醒着没有。');
reply('sixQ','She needs help. Six hours of oxygen.','她在求救，氧气只够六小时。');
reply('explainQ','Please explain what happened in July.','跟我说说七月到底发生了什么。');
line('awakeR','earth','那是我在黑暗里摸着键盘打的。头两个字我删了三遍。','I typed that in the dark. I had to start over three times.');
line('sixR','earth','我记得那个数字。我盯着它看了好久，都没想起按发送。','I remember that number. I stared at it for ages before I hit send.');
line('explainR','earth','我被困在三号基地。最后有个值班员陪了我一整夜，聊天框里连个名字都没有。','I was trapped at Base Three. Someone on duty stayed with me all night. There was no name on the screen.');
line('earth1','earth','先听我说。当时我发完求救消息，就做了一件傻事。','Listen. Just after I asked for help, I did something stupid.');
msg('warn','earth','接下来无论我说什么，都不要挂断通讯。','Whatever I tell you next, don’t hang up.');
msg('false','moon','我现在安全了。你可以挂断通讯了。','I’m safe now. You can hang up.');

reply('stay','I won’t hang up. I promise.','我保证不挂断。');
reply('trust','Trust me. You can tell me the truth.','相信我。你可以跟我说实话。');
reply('why','Are you sure you’re safe?','你确定你安全了吗？');
line('stayR','moon','那你偶尔发个句号，好不好？我好知道你还在。','Could you send me a dot now and then? Just so I know you’re there.');
line('trustR','moon','……其实我连这扇门都没出去。','I haven’t even made it out of this room.');
line('whyR','moon','我打了三个「是」，又都删了。','I typed yes three times. I kept deleting it.');
msg('lied','earth','我当时撒谎了。我不想让你担心。','I lied. I didn’t want you to worry.');
msg('escape','earth','主出口堵住了。有人帮我找到了一艘备用逃生舱。','The main exit was blocked. Someone helped me find a spare escape pod.');
line('who','earth','我一直想谢谢那个值班员。我只知道，那个人每隔几分钟就会发来一个小点。','I wanted to thank the person on duty. All I knew was that they sent a little dot every few minutes.');

stamp('c','一个小点','A little dot');
reply('dot','I’m here. Look for a spare exit.','我在。找找有没有备用出口。');
reply('dot2','I’m here. Can you see the main exit?','我在。你能看到主出口吗？');
reply('dot3','I’m here. Don’t worry about me.','我在。别担心我。');
line('period','me','。','.');
msg('fork','moon','我到了岔路口。两条通道，分别通向东边和西边。','I’ve reached a fork. One tunnel goes east. The other goes west.');
file('route','基地导向牌 · 完整记录','Base directory','East tunnel | Main exit · Blocked\nWest tunnel | Follow the blue lights\nBlue lights | Spare escape pod','东侧通道通向主出口，已堵塞。西侧通道沿蓝灯走。蓝灯通往备用逃生舱。');
msg('path','moon','灯开始闪了。我该跟着哪边的灯走？','The lights are flashing. Which way should I go?');
reply('east','Take the east tunnel to the main exit.','走东边的通道，去主出口。');
reply('west','Go west. Follow the blue lights.','往西，跟着蓝灯走。');
reply('wait','Wait here for the rescue team.','在这里等救援队。');
msg('eastR','moon','东边的路堵住了。导向牌上哪种颜色的灯通往备用逃生舱？','The east tunnel is blocked. Which lights lead to the spare pod?');
msg('waitR','moon','他们进不来。我得先到逃生舱。导向牌上写的是哪条通道？','They can’t get in. I need to reach the pod. Which tunnel is it?');
line('walk','moon','第一盏。第二盏。你还在吗？','One light. Two. Still there?');
line('period2','me','。','.');
msg('found','moon','我到逃生舱了！玻璃上全是霜。','I’ve reached the escape pod! There’s ice all over the glass.');
file('panel','舱门内侧 · 操作说明','Inside the pod','Green · Send a signal to the rescue team.\nWhite · Test the lights.','绿色键向救援队发送信号。白色键测试灯光。',{rows:false});
reply('green','Press green. Send a rescue signal.','按绿色，发出救援信号。');
reply('white','Press white. Test the lights first.','按白色，先测试灯光。');
line('testR','moon','灯亮了一下就灭了。还没有发出信号。','The lights came on for a second. No signal yet.');
msg('sent','station','已收到信号。救援队正在赶来。','Signal received. The rescue team is on its way.');
line('cold','moon','我看得到地球了。小得像蛋糕上那颗歪歪扭扭的蓝糖珠。','I can see Earth. It looks like that crooked blue sugar bead on a cake.');
line('sleep','moon','我睡一会儿。等我到家，记得来吃蛋糕啊。','I’m going to sleep for a bit. Come over for cake when I get home.');
line('time','log','接下来的几个小时，你每隔几分钟就发一个句号。7 月 7 日 04:32，救援队接到了姐姐。你这边，已是 10 月 7 日的清晨。','For hours, you send a dot every few minutes. July 7, 04:32. The rescue team found her. At your end, it’s the morning of October 7.');
reply('piece','Save me a piece of cake.','记得给我留块蛋糕。');
reply('safeNow','You’re safe now. I’m still here.','这回你真的安全了。我还在。');
reply('rescueNow','The rescue team is coming. I’m here.','救援队就要到了。我还在。');
reply('lineNow','I’ll stay on this channel with you.','我会留在这个频道里陪着你。');
reply('worryNow','Don’t worry. I’m still here.','别担心。我还在。');
reply('hangNow','I won’t hang up. Get some sleep.','我不会挂断的。睡一会儿吧。');
line('whiteHint','station','按下绿色键才能发出救援信号。','The green button sends the rescue signal.');
line('routeHint','station','西侧通道的蓝灯会把她带到备用逃生舱。','The blue lights in the west tunnel lead to the spare pod.');
reply('answer','It was me. I sent those dots.','是我。那些小点是我发的。');
line('lastDot','earth','。','.');
line('answerR','earth','猜到了。除了你，谁还会单独发一个中文句号啊。','I guessed. Who else would send just one little dot like that?');
line('pieceR','earth','小时候每次停电，你都往我天花板上照一个小点。今晚我终于知道，陪我到天亮的人是你。','You used to shine a little dot on my ceiling when the power went out. Tonight I found out it was you on the other end.');
msg('thanks','earth','这句谢谢，我已经等了三个月。','I’ve been waiting three months to say thank you.');
msg('cake','earth','回家吧，我给你留了一块蛋糕。','Come home. I saved you a piece of cake.');
line('end','log','你又点开妈妈的照片。左下角露出半只蓝白花的杯子。你不在家，她们吃饭还是会摆上你的杯子。','You open the photo again. In the bottom left corner is half a blue and white cup. Even when you’re away, they still set out your cup.');
if(typeof module!=='undefined')module.exports=DIALOG;


const targets={
 shift:['轮班，值班时段','the night shift · 夜班','intro','ʃɪft'],
 oxygen:['氧气','oxygen supply · 氧气供应','air','ˈɒksɪdʒən'],
 supply:['供应量，储备','a supply of water · 储备的水','air','səˈplaɪ'],
 last:['持续，够用（多长时间）','last six hours · 够用六个小时','air','lɑːst'],
 signal:['信号','send a signal · 发出信号','sig','ˈsɪɡnəl'],
 confirm:['确认，核实','confirm a name · 核对姓名','sig','kənˈfɜːm'],
 source:['来源，源头','the source of a signal · 信号来源','sig','sɔːs'],
 accident:['事故，意外','a serious accident · 一起严重的事故','past','ˈæksɪdənt'],
 rescue:['救援，营救','a rescue team · 救援队','past','ˈreskjuː'],
 delay:['延迟，耽搁','a slight delay · 短暂延迟','link','dɪˈleɪ'],
 record:['记录，档案','check the records · 查阅记录','puzzle','ˈrekɔːd'],
 channel:['频道，通信通道','a radio channel · 无线电频道','bridge','ˈtʃænəl'],
 connect:['连接，接通','connect two places · 连接两地','bridge','kəˈnekt'],
 'hang up':['挂断，结束通话','don’t hang up · 别挂断','warn','hæŋ ʌp'],
 safe:['安全的，平安的','get home safe · 平安到家','false','seɪf'],
 lie:['说谎，撒谎','tell a lie · 撒一个谎','lied','laɪ'],
 worry:['担心，发愁','worry about someone · 为某人担心','lied','ˈwʌri'],
 exit:['出口','the main exit · 主出口','escape','ˈeksɪt'],
 block:['堵住，阻挡','The road is blocked. · 路被堵住了。','escape','blɒk'],
 spare:['备用的，多余的','a spare key · 一把备用钥匙','escape','speə'],
 escape:['逃离，脱险','an escape route · 逃生路线','escape','ɪˈskeɪp'],
 pod:['小舱，分离舱','an escape pod · 逃生舱','escape','pɒd'],
 reach:['到达，抵达','reach the station · 到达车站','fork','riːtʃ'],
 tunnel:['隧道，通道','a narrow tunnel · 狭窄的通道','fork','ˈtʌnəl'],
 follow:['跟随，沿着……走','follow the signs · 沿指示牌走','route','ˈfɒləʊ']
};
const bonus={explain:['解释，说明','explain what happened · 解释发生了什么','explainQ','ɪkˈspleɪn'],trust:['信任，相信','trust me · 相信我','trust','trʌst'],promise:['承诺，保证','keep a promise · 信守诺言','stay','ˈprɒmɪs'],press:['按下','press a button · 按按钮','green','pres']};
const base={"recording":"录制的内容，这里是一段录像","cancel":"取消，撤销","mission":"任务，使命","wake up":"醒来，唤醒","departure":"出发，启程","confirm":"确认，证实","delay":"延迟，耽搁","automatic":"自动的","agreement":"协议，约定","original":"原件，本体，复制的来源","remain":"留在，保持","cargo":"货物，所运载的物品","on board":"在船上或飞机上","memory":"记忆，回忆","copy":"副本，复制品","active":"当前活动的，正在使用的","match":"相符，对得上","restore":"修复，恢复","personal":"私人的，个人的","contact":"联系，联络","remember":"记得，想起","lonely":"孤独的，寂寞的","reply":"回复，答复","signal":"信号","receive":"收到，接到","a":"一个","aboard":"在船上","about":"关于","across":"横过，越过","after":"在……之后","against":"紧靠，贴着","allows":"允许","along":"一起，随身","already":"已经","also":"也","always":"总是","am":"是","an":"一个","and":"和，并且","anything":"任何东西","archive":"档案，存档","are":"是，在","around":"围绕，在……周围","arrived":"已抵达","as":"作为，按……来","asked":"询问，请求","asleep":"睡着的","at":"在，于","awake":"醒着的","away":"离开，远离","back":"回来，后面","be":"是，处于","because":"因为","been":"曾经，一直","before":"在……之前","below":"下方","big":"大的","bike":"自行车","board":"登上，船上","both":"两者都","bring":"带来","brushes":"拨开，拂过","bus":"公共汽车","but":"但是","by":"到……时，在……旁","call":"称呼，叫作","came":"来了","camera":"镜头，摄像机","can":"能，可以","can’t":"不能","centre":"中心","chance":"机会","change":"改变","check":"检查，核实","checked":"检查过","childhood":"童年","clock":"时钟","cold":"冷的","comes":"来，出现","complete":"完整的","connect":"连接，接通","copied":"复制了","corner":"角落","could":"可以，能够","couldn’t":"不能，当时做不到","course":"过程，路线","covers":"遮住","day":"日，天","days":"天","describe":"描述","desk":"书桌，桌面","did":"过去时助动词","dipper":"斗，勺子","does":"做，一般现在时助动词","don’t":"不要，不","dot":"小点","duty":"职责，值班","each":"每个","ear":"耳朵","earlobe":"耳垂","earth":"地球","eight":"八","eighteen":"十八","eleven":"十一","elsewhere":"在别处","even":"甚至","evening":"晚上","every":"每个","everything":"一切","exchange":"交换，交流","experiences":"经历","eyes":"眼睛","face":"脸，面孔","family":"家人","feel":"感到，感觉","fell":"跌落","finger":"手指","fingers":"手指","first":"第一，首先","flight":"飞行，航行","folder":"文件夹","followed":"紧随其后","for":"为，持续","found":"找到了","four":"四","freezes":"定格，冻结","from":"来自","front":"前面的","get":"到达，得到","glass":"玻璃","go":"去，走","goes":"去，传到","good":"好的","got":"得到，抵达","had":"有，曾经","hair":"头发","half":"一半","halfway":"中途","hand":"手","handed":"递给","has":"有，已经","have":"有，已经","haven’t":"还没有","he":"他","head":"头，头脑","hear":"听到","here":"这里","here’s":"这是","hers":"她的东西","he’s":"他是，他在","him":"他（宾格）","his":"他的","holds":"容纳，存放","home":"家，家庭的","how":"如何，多么","hundred":"百","i":"我","id":"编号，身份标识","identity":"身份","ids":"编号，身份标识","if":"如果，是否","in":"在……里面","into":"进入，朝向","is":"是，在","it":"它，指前面提到的事","items":"物品，条目","it’s":"它是，这里是","i’d":"我会，我已经","i’ll":"我会","i’m":"我是，我在","i’ve":"我已经","just":"刚刚，只是","knew":"知道（过去式）","knock":"敲，敲击声","knocked":"敲过","know":"知道","l":"编号中的字母L","last":"最后的，上一次","late":"迟的","later":"以后","launch":"发射","left":"离开了，左侧，剩下","let":"让","letter":"信，字母","light":"光，灯","lights":"灯","lin":"姓氏「林」","list":"清单","listed":"列出，登记","look":"看，寻找","looks":"看向","made":"制作了","make":"做，创建","man":"男人","matching":"匹配的，一致的","me":"我（宾格）","mean":"意味着","meant":"打算，原本应当","member":"成员","memories":"记忆，回忆","message":"消息","messages":"消息","mind":"想法，主意","minute":"分钟","minutes":"分钟","moment":"时刻","months":"月","moon":"月亮","more":"更多","must":"必须","my":"我的","name":"名字","nearly":"几乎","need":"需要","never":"从未","new":"新的","night":"夜晚","no":"没有，不","nod":"点头","notch":"小缺口","nothing":"没有什么","notice":"通知","now":"现在","numbers":"数字，编号","of":"……的","off":"离开，关闭","officer":"工作人员，官员","old":"旧的，以前的","on":"在……上，开启","once":"一次","one":"一，一个","only":"唯一的，只有","open":"打开","opening":"睁开，打开","opposite":"相对的，另一边的","or":"或者","other":"另一个","out":"外面，向外","over":"超过，在上方","page":"页，纸面","past":"经过，越过","pen":"笔","person":"人","photo":"照片","picked":"选好了","picture":"画面，相片","plan":"计划","please":"请，求你了","pressed":"紧贴，压","puts":"放置","ran":"跑了，用尽","reach":"伸手，够到","read":"读，读过","reading":"正在读","received":"收到了","recorded":"录制的","records":"记录","remembers":"记得","request":"请求","rest":"剩余部分","restored":"恢复了","right":"正确的，右边","said":"说过","same":"相同的","save":"保存","scared":"害怕的","seconds":"秒","see":"看见","send":"发送","sends":"发送","sent":"发送了","separate":"各自的，分开的","set":"一组，一套","seventeen":"十七","shall":"要，应该","share":"共享，拥有共同的","she":"她","ship":"飞船，船","should":"应该","show":"展示，拍到","sides":"两侧","signature":"签名","signed":"签署了","signing":"签署","since":"自从","sister":"姐姐，妹妹","sister’s":"姐姐的，妹妹的","six":"六","sky":"天空","sleep":"睡觉","so":"所以，那么","someone":"某人","sometimes":"有时候","speaker":"发话者","staff":"工作人员","star":"星星","stars":"星星","stay":"保持，停留","still":"仍然","straight":"直接地，径直","stroke":"笔画","sunday":"星期日","take":"拿，花费","talking":"说话","tap":"轻敲，轻触","tapped":"轻敲了","taps":"轻敲","team":"团队，任务组","tell":"告诉","that":"那，那个，引导从句","that’s":"那是","the":"这个，那个（定冠词）","their":"他们的","them":"他们（宾格）","then":"然后，当时","there":"那里，有","there’s":"有，这里有","these":"这些","they":"他们，它们","they’d":"他们会，他们已经","they’re":"他们是，它们在","thin":"薄的","think":"想，思考","this":"这，这个","thousands":"数千","through":"经过，穿过","time":"时间，次","times":"时间，次数","to":"到，向，接动词原形","today":"今天","together":"一起","told":"告诉了","tonight":"今晚","too":"也","took":"花了，拿了","top":"上面的","trails":"拖出，延伸","trial":"试验","try":"试着","turn":"转动，切换","twelve":"十二","twice":"两次","two":"二，两个","understood":"明白了","up":"向上，完成","us":"我们（宾格）","use":"使用","used":"曾经，使用过","v":"编号中的字母V","vanish":"消失","video":"视频，录像","videos":"录像","view":"视角，景色","visitor’s":"访客的","waits":"等待","wake":"醒来，唤醒","wall":"墙","want":"想要","was":"是，在（过去式）","way":"方向，方式","we":"我们","were":"是，在（过去式）","we’d":"我们会，我们已经","what":"什么","when":"什么时候，当……时","where":"哪里","which":"哪一个","white":"白色的","who":"谁","who’s":"谁是，谁在","why":"为什么","will":"将会","window":"窗户","with":"和，带着","without":"没有，不用","working":"工作，正在处理","write":"写","yao":"名字「遥」","yao’s":"遥的","year":"年","yes":"是的","yet":"还，尚未","you":"你","your":"你的","turn on":"打开，接通","turn off":"关掉","turn the lights on":"把灯打开","turn off the window":"关闭前窗画面","big dipper":"北斗七星","fell off":"从……上摔下","duty officer":"值班员","flight team":"飞行任务组","straight away":"立刻，马上","check out":"经核对无误","ran out":"用完了","look up":"查找","of course":"当然","on duty":"值班","stay in contact":"保持联系","wasn’t":"并不是","used to":"过去常常","change his mind":"改变主意","left to sleep":"剩下的睡眠时间","his mind":"他的主意","home videos":"家庭录像","goes on":"附在，出现在","take your time":"慢慢来，别着急","get my head around":"想明白，理解","got here":"到达这里","good evening":"晚上好","in person":"亲自，当面","each way":"单程，每个方向","reach out":"伸出手","knock back":"敲一下回应","sides of":"……的两边","there will be":"将会有","last chance":"最后一次机会","supposed":"应该","followed by":"随后是","nothing but":"只有，除了……什么都没有","before departure":"出发前","term":"词语","visitor":"访客","ah":"啊","visitor record":"访客记录","system check":"系统检查","article":"条款，文章","change of plan":"计划变更","memory copy":"记忆副本","speaker id":"发话者的编号"};
const extra='again=再次 ages=很长时间 ago=以前 all=所有，全部 base=基地 bead=珠子 begins=开始 birthday=生日 bit=一点，一会儿 blame=责怪，责任 blocked=堵住了 blue=蓝色的 bottom=底部，下方 cake=蛋糕 cat=猫 catch=接住，获取 ceiling=天花板 come=来 confirmed=已确认 connects=连接 crooked=歪的 cup=杯子 cut=切 dark=黑暗 date=日期 deleting=删除 didn’t=没有 do=做，助动词 dots=小点，句号 easier=更容易 east=东边 else=其他，另外 end=一端，尽头 enough=足够的 few=几个 find=找到 flashing=闪烁 fork=岔路口 gave=给了 gloves=手套 going=去，将要 green=绿色的 guessed=猜到了 hang=悬挂，搭配up表示挂断 happened=发生 held=握住，拿着 help=帮助，求助 helped=帮助了 her=她，她的 hiding=隐瞒，藏着 hit=按下，击打 holding=捧着，拿着 hot=热的 hours=小时 ice=冰，冰霜 its=它的 jul=七月的缩写 july=七月 kept=一直，反复 lead=通向 lied=撒了谎 like=像，喜欢 listen=听 little=小的 lived=经历过，生活过 main=主要的 month=月 morning=早晨 mum=妈妈 needs=需要 next=接下来 nights=夜晚 number=数字，号码 oct=十月的缩写 october=十月 ok=好，可以 phone=电话，手机 photos=照片 piece=一块，一片 power=电力 reached=到达了 reaches=送达，传到 really=真的，确实 remembered=想起了 ribs=排骨 room=房间 saved=留了，保存了 say=说 says=说 screen=屏幕 second=秒，第二 sep=九月的缩写 shine=照射，发光 showing=给人看，展示 something=某些事 source=来源 space=太空，空间 stared=盯着看 start=开始 station=站，空间站 stayed=留在，陪伴 stuck=卡住的 stupid=讨厌的，笨的 sugar=糖 sure=确定的 table=桌子 ten=十 test=测试 than=比 thank=感谢 those=那些 three=三 toothbrush=牙刷 trapped=被困住的 truth=真相，实话 type=打字 typed=打了字 until=直到 vet=兽医 wait=等待 waiting=等待 wanted=想，想要 watch=手表 water=水 went=去，变成 west=西边 whatever=无论什么 where’s=在哪里 wish=希望 woman=女人，女士 won’t=不会，不愿意 word=词，话 work=工作 would=会，愿意 wrong=不对，异常 xia=人名「夏」 you’re=你是，你在 you’ve=你已经 zip=拉链 records=记录'.split(' ').map(x=>x.split('='));
const phrases={'night shift':'夜班','space station':'空间站','get off work':'下班','for once':'难得有一次','on duty':'值班','lead to':'通往','on its way':'正在赶来','escape pod':'逃生舱','a piece of cake':'一块蛋糕，这里指真的蛋糕','power went out':'停电了','all over':'遍布，到处','last month':'上个月','went wrong':'出了问题','worry about':'担心','the other':'另一个','a dot':'一个小点','stayed with me':'一直陪着我','sleep for a bit':'睡一会儿','after all':'毕竟','in the dark':'在黑暗中','start over':'重来','on the night of':'在……的那晚','how long':'多久','a few':'几个','at your end':'在你那边','get stuck':'卡住','out of':'从……出来'};
const other=Object.assign({},base,Object.fromEntries(extra),phrases,{coming:'正赶来',some:'一些',button:'按钮',mum:'妈妈',alert:'警报',report:'报告',lost:'丢失的',hold:'握紧，保持',find:'找到',date:'日期',august:'八月',rest:'休息，剩余部分',site:'地点',forward:'向前',stranger:'陌生人',strawberry:'草莓',lie:'说谎',dot:'小点，句号',source:'来源',replied:'回复了'});
const norms={confirmed:'confirm',records:'record',connects:'connect',lied:'lie',blocked:'block',reached:'reach',reaches:'reach',remembered:'remember'};
Object.assign(other,{apart:'相隔',may:'可能',same:'相同的',yes:'是的',bead:'小珠子',were:'曾是，曾在',person:'人',found:'找到了，发现了',about:'关于，即将',still:'仍然，还',you:'你，你们',shift:'轮班',right:'正好，就在此刻',press:'按下',my:'我的',it:'它，指上文所说的事',power:'电力',seconds:'秒',way:'方向，路',type:'打字',send:'发送',sent:'发出，发送了',test:'测试',exit:'出口'});
const tokens=/\b(?:hang up|last month)\b|[a-z]+(?:’[a-z]+)?/ig;
if(typeof module!=='undefined')module.exports={targets,other,norms,bonus,tokens,phrases};


(()=>{
'use strict';
const $=(sel,base=document)=>base.querySelector(sel), $$=(sel,base=document)=>[...base.querySelectorAll(sel)];
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icons={
 book:'M12 6C8 3 4 4 2 4v15q5-1 10 1 5-2 10-1V4q-6-1-10 2v14',
 star:'m12 2 3.1 6.4 7.1 1-5.1 5 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5.1-5 7.1-1z',
 settings:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0m7 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 docs:'M3 6q0-2 2-2h5l2 2h7q2 0 2 2v10q0 2-2 2H5q-2 0-2-2zM3 10h18',
 file:'M14 2H5v20h14V7zm0 0v6h5M9 12h6m-6 4h6',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0m-9-5v5l3 2',
 down:'m6 9 6 6 6-6',next:'m9 5 7 7-7 7',arrow:'M3 12h17m-7-7 7 7-7 7',
 switch:'M3 7h17l-4-4m5 14H4l4 4',
 tr:'M2 5h12M8 2v3m3 0q-1 8-8 11m2-8q2 5 6 7m0 6 5-12 5 12m-8-4h6',
 close:'m5 5 14 14M5 19 19 5',
 speaker:'M3 9h4l5-4v14l-5-4H3zm13-1q3 4 0 8m3-11q5 7 0 14',
 tick:'m4 12 5 5L20 6',eye:'M2 12q10-16 20 0-10 16-20 0m13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 send:'M3 3l19 9-19 9 4-9zm4 9h15',again:'M4 11a8 8 0 1 1 2 7M4 5v6h6',
 radio:'M8 8q-4 4 0 8m8-8q4 4 0 8M5 5q-7 7 0 14M19 5q7 7 0 14M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0'
};
const ico=name=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
const btn=(act,label,cls='',data='',title='')=>'<button type="button" data-act="'+act+'" class="'+cls+'" '+data+(title?' aria-label="'+esc(title)+'" title="'+esc(title)+'"':'')+'>'+label+'</button>';
const STORE='cianshu.a03.v2';
const fresh=()=>({node:'opening',history:['a','intro','mom','photo','awake','air'],options:[],looked:{},spell:{},trans:[],seen:[],begun:false,hint:false});
let state={full:false,goal:'ielts',size:17,game:fresh(),stars:{},known:{},records:{},read:[],visits:{},review:{},runs:0},canSave=true;
try{
 const old=JSON.parse(localStorage.getItem(STORE));
 if(old?.game?.history?.every(k=>DIALOG[k])) Object.assign(state,old);
}catch(e){canSave=false}
let g=state.game,playing=false;
let since=0;
function countTime(){
 const t=Date.now();
 if(since)g.elapsed=(g.elapsed||0)+Math.max(0,t-since);
 since=playing&&g.node!=='done'&&!document.hidden?t:0
}
document.addEventListener('visibilitychange',()=>{countTime();save()});
window.addEventListener('pageshow',countTime);
function duration(){
 const s=Math.round((g.elapsed||0)/1000);
 return Math.floor(s/60)+' 分 '+(s%60)+' 秒'
}
function save(){try{localStorage.setItem(STORE,JSON.stringify(state))}catch(e){canSave=false}}
const thread=$('#thread'),dock=$('#dock'),chapters=['a','b','c'],labels={cet4:'四级',cet6:'六级',ielts:'雅思',all:'全部'},nick={me:'你',mum:'妈妈 · 家庭群',station:'空间站',earth:'姐姐 · 地球',moon:'姐姐 · 月球'};
const chapterNames=['生日夜','那句谎话','一个小点'];
const feed=$('#feed');
const full=(zh,en)=>state.full?en:zh, textFor=id=>full(DIALOG[id].zh,DIALOG[id].en);
const chapter=()=>g.history.includes('c')?2:g.history.includes('b')?1:0;
const lookN=()=>Object.keys(g.looked).length;
function pushUnique(arr,w){if(!arr.includes(w))arr.push(w)}
function canonical(word){
 const t=word.toLowerCase();
 return norms[t]||t
}
function meaning(w){return targets[w]?.[0]||bonus[w]?.[0]||other[w]||''}
function fit(w){return state.goal==='all'||(TAGS[w]||[]).includes(state.goal)}
function marked(w){return !state.known[w]&&(state.stars[w]||bonus[w]||targets[w]&&(fit(w)||['oxygen','accident','hang up','lie','exit','pod','follow','spare'].includes(w)))}
function words(s){return [...s.matchAll(tokens)].map(m=>canonical(m[0]))}
function remember(ids){
 for(const id of ids){
  const m=DIALOG[id];pushUnique(state.read,id);
  if(m.who==='stamp'||(!m.force&&!state.full))continue;
  for(const w of words(m.en)){
   if(targets[w])pushUnique(g.seen,w)
  }
 }
}
function termClass(w){return 'term'+(marked(w)?' mark'+(fit(w)||state.stars[w]?' priority':''):'')}
function inline(s,id){
 return '<span class="en" lang="en">'+esc(s).replace(tokens,raw=>{
  const w=canonical(raw);
  if(!meaning(w))return raw;
  return btn('word',raw,termClass(w),'data-w="'+w+'" data-id="'+id+'"')
 }).replace(/\n/g,'<br>')+'</span>';
}
function format(m,en){
 const s=en?m.en:m.zh;
 if(!en)return esc(s);
 if(!m.rows)return inline(s,m.key);
 if(m.history)return s.split('\n').map(row=>{const [time,words]=row.split('|');return '<div class="archiveRow"><small>'+inline(time.trim(),m.key)+'</small>'+inline(words.trim(),m.key)+'</div>'}).join('');
 return s.split('\n').map(row=>'<div class="fr">'+row.split('|').map(x=>'<span>'+inline(x.trim(),m.key)+'</span>').join('')+'</div>').join('')
}
function message(id,context='thread'){
 const m=DIALOG[id], doc=m.who==='file',en=state.full||m.force||context==='review',open=context==='thread'&&g.trans.includes(id);
 if(m.who==='stamp')return '<div class="stamp" data-msg="'+id+'">'+esc(textFor(id))+'</div>';
 const top=doc?'<div class="filetop">'+ico('file')+esc(full(m.title,m.etitle))+'</div>':'';
 const speaker=nick[m.who]?'<div class="speaker">'+(m.who==='station'?ico('radio'):'')+nick[m.who]+'</div>':'';
 if(m.photo&&context!=='review')return '<div class="msg mum" data-msg="photo">'+(context==='docs'?'':speaker)+btn('photo','<span class="picture"></span><span class="photoTime">22:46　'+ico('search')+'</span>','attach','','查看妈妈发来的生日照片')+'</div>';
 const ping='';
 const tr=en?'<div class="translation" '+(open?'':'hidden')+'>'+esc(m.zh)+'</div>':'';
 const trbtn=en?btn('translate',ico('tr'),'mini','aria-expanded="'+open+'"','展开或收起整句中文'):'';
 return '<div class="msg '+m.who+'" data-msg="'+id+'">'+speaker+'<div class="bwrap"><div class="'+(doc?'filecard':'bubble')+'" data-long="'+(en?'y':'n')+'">'+top+format(m,en)+ping+(m.sign?'<div class="sign">林 遥</div>':'')+tr+'</div>'+trbtn+'</div></div>'
}
function translate(m){
 let t=$('.translation',m);if(!t)return;
 t.hidden=!t.hidden;$('[data-act=translate]',m).setAttribute('aria-expanded',!t.hidden);
 if(thread.contains(m)){
  let id=m.dataset.msg;
  if(t.hidden)g.trans=g.trans.filter(x=>x!==id);
  else{pushUnique(g.trans,id);pushUnique(g.translated??=[],id)}
  save()
 }
 const box=m.closest('.scroll,#feed');
 if(box&&!t.hidden){
  const bottom=m.getBoundingClientRect().bottom-box.getBoundingClientRect().bottom;
  if(bottom>0)box.scrollTop+=Math.min(bottom+8,Math.max(0,m.getBoundingClientRect().top-box.getBoundingClientRect().top-8));
 }
}
let press=null,blockUntil=0;
function cancelHold(){if(press)clearTimeout(press.timer);press=null}
document.addEventListener('pointerdown',e=>{
 cancelHold();blockUntil=0;
 const base=e.target.closest('[data-long=y]');
 if(!base||e.button!==0)return;
 const ref=base.closest('.msg');
 press={x:e.clientX,y:e.clientY,timer:setTimeout(()=>{translate(ref);blockUntil=Date.now()+1100;press=null},480)}
});
document.addEventListener('pointermove',e=>{if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>10)cancelHold()});
for(const name of ['pointerup','pointercancel','blur'])window.addEventListener(name,cancelHold);
document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-long=y]'))e.preventDefault()});
function modePick(){
 return '<div class="seg" role="group" aria-label="英文比例">'+['关键句英文','全英文'].map((label,i)=>btn('mode',label,(!!i===state.full)?'on':'','data-full="'+i+'" aria-pressed="'+(!!i===state.full)+'"')).join('')+'</div>'
}
function goalPick(){
 return '<label class="sel">'+ico('book')+'<select aria-label="关注的词表" data-goal>'+Object.entries(labels).map(([k,v])=>'<option value="'+k+'" '+(k===state.goal?'selected':'')+'>'+v+'</option>').join('')+'</select>'+ico('down')+'</label>'
}
function home(){
 $('#hook').innerHTML='妈妈发来照片，姐姐正在家过生日。<br>一分钟后，你收到她从月球发来的求救。';
 $('#setup').innerHTML=modePick()+goalPick();
 $('#start').innerHTML=(g.begun?(g.node==='done'?'回看结案':'继续调查'):'进入案件');
 $('#restart').hidden=!g.begun;
 $('#savehint').textContent=canSave?(g.begun?'上次读到第 '+(chapter()+1)+' 章 · 本局查过 '+lookN()+' 个词':'点词查义，长按看译文 · 进度仅存于当前浏览器'):'当前浏览器未开放存储，进度仅保留到关页';
}
function live(){
 $('#liveCount').innerHTML=ico('book')+'本局查过 '+lookN()+' 个词';
}
function topBar(){
 const c=chapter();
 $('#mobileTitle').textContent=playing?'两个姐姐':'';
 $('#evid').hidden=!playing;
 $('#route').innerHTML=chapters.map((id,i)=>'<div class="'+(i===c?'active':i<c?'old':'')+'"><span>0'+(i+1)+'</span>'+chapterNames[i]+'</div>').join('');
 $('#chtitle').innerHTML=(g.node==='done'?'已结案':chapterNames[c])+'<small>'+(g.node==='opening'?'10 月 6 日 · 22:47':'空间站值班室 · '+(c+1)+' / 3')+'</small>';
 $('#switch').innerHTML=ico('switch')+full('关键句英文','全英文');
 $('#switch').title=full('切换到全英文','切换到关键句英文');
 live()
}
function anchor(){
 let y=feed.getBoundingClientRect().top;
 const first=[...thread.children].find(x=>x.getBoundingClientRect().bottom>y);
 return {id:first?.dataset.msg,y:(first?.getBoundingClientRect().top||0)-y,bottom:feed.scrollHeight-feed.scrollTop-feed.clientHeight<12}
}
function restoreScroll(a){
 const target=a?.id&&$('[data-msg="'+a.id+'"]',thread);
 if(!target||a.bottom)feed.scrollTop=feed.scrollHeight;
 else feed.scrollTop+=target.getBoundingClientRect().top-feed.getBoundingClientRect().top-a.y;
 updateScroll()
}
function font(){document.documentElement.style.setProperty('--fs',state.size+'px')}
function paint(a){
 font();home();topBar();
 if(!playing)return;
 remember(g.history);
 thread.innerHTML=g.history.map(id=>message(id)).join('');
 renderDock();restoreScroll(a);save()
}
function showGame(on){
 if(!on&&playing)g.at=anchor();
 const initial=on&&!g.begun;
 playing=on;document.body.classList.toggle('playing',on);
 countTime();save();
 $('#play').hidden=!on;$('#cover').hidden=on;
 if(on)g.begun=true;
 paint(g.at)
 if(initial){
  feed.scrollTop=0;
  updateScroll()
 }
}
const tail=document.createElement('button');
tail.id='tail';tail.dataset.act='tail';tail.innerHTML=ico('down')+'下方有消息';tail.hidden=true;$('#switch').before(tail);
function updateScroll(){
 const below=feed.scrollHeight-feed.scrollTop-feed.clientHeight;
 tail.hidden=below<26||!playing;
 $('.chtop').classList.toggle('unread',!tail.hidden)
}
feed.addEventListener('scroll',updateScroll,{passive:true});
if(window.ResizeObserver){const observe=new ResizeObserver(updateScroll);for(const el of [thread,feed,dock])observe.observe(el)}else window.addEventListener('resize',updateScroll);
window.addEventListener('pagehide',()=>{if(playing){countTime();since=0;g.at=anchor();save()}});
for(const [id,icon,name] of [['evid','docs','资料夹'],['summary','book','总结本'],['marked','star','生词本'],['gear','settings','阅读设置']]){
 const el=$('#'+id);
 el.innerHTML=ico(icon)+(id==='gear'?'':'<span>'+name+'</span>');el.setAttribute('aria-label',name);el.title=name
}
$('#clockicon').innerHTML=ico('clock');




// IDs in "choices" refer to real dialogue. Reading a reply never sends it.
const stages={
 opening:['点词查义，点箭头回复','calm ask home'],
 order:['先核对哪一边？','orderHome orderMoon'],
 earthQ:['回给家里的姐姐','awakeQ sixQ explainQ'],
 hold:['回给月球上的姐姐','stay why trust'],
 dot:['给她发个小点，再说一句','dot dot2 dot3'],
 path:['告诉她走哪条路','east west wait'],
 panel:['让她按哪一个键？','white green'],
 goodbye:['发给地球上的姐姐','piece answer']
};
const exercise=[
 [['accident','deduce','事故'],['signal','dedSignal','信号'],['delay','dedDelay','延迟'],['oxygen','dedAir','氧气'],['supply','dedAir','储备'],['last','dedAir','持续，够用'],['confirm','dedConfirm','确认'],['source','dedSource','来源']],
 [['safe','safeNow','安全的'],['rescue','rescueNow','救援'],['channel','lineNow','频道'],['worry','worryNow','担心'],['hang up','hangNow','挂断（两个词）']]
];
function options(){return stages[g.node]?.[1].split(' ')||[]}
function spellCandidate(n){
 return exercise[n].find(([w])=>g.looked[w]&&!state.known[w]&&!g.spell[w]&&g.history.length-g.looked[w].at>=2)
}
function stageMessage(id){
 if(id==='photo')return;
 // Remember displayed replies even if the player sends a different one.
 if(!g.history.includes(id))pushUnique(g.options,id);
 pushUnique(state.read,id)
}
function renderDock(){
 let html='';
 const stage=stages[g.node];
 if(stage){
  const ids=options();ids.forEach(stageMessage);
  const sub=btn('showZh',ico('tr')+(g.showZh?'收起中文':'查看中文'),'link','aria-expanded="'+!!g.showZh+'"');
  const head='<div class="row ask"><span>'+stage[0]+'</span>'+sub+'</div>';
  html=head+'<div class="options">'+ids.map(id=>{
   const m=DIALOG[id],disabled=g.tried?.includes(id);
   return '<div class="option'+(disabled?' attempted':'')+'"><div class="optionText">'+inline(m.en,id)+(g.showZh?'<div class="optZh">'+esc(m.zh)+'</div>':'')+'</div>'+
    btn('step',ico(disabled?'tick':'send'),'send','data-choice="'+id+'" data-node="'+g.node+'" '+(disabled?'disabled':''),disabled?'已尝试':'发送 '+m.en)+'</div>'
  }).join('')+'</div>';
  if(g.mistake)html+=btn('assist','看提示并帮我回复','link assist');
 }else if(g.node==='proof'){
  html='<div class="row"><div class="small">找到两份记录，核对事故与求救时间</div>'+btn('docs',ico('docs')+'对照记录','primary')+'</div>'
 }else if(g.node==='spell'){
  const s=g.question;
  const text=DIALOG[s[1]].en.replace(new RegExp('\\b'+s[0]+'\\b','i'),'＿＿＿');
  html='<form class="sent" id="answer"><div class="row"><div class="small">用查过的词回一句 · '+s[2]+'</div>'+btn('hint','看首字母','link')+'</div><div class="sentence en">'+esc(text)+'</div><div class="inputline"><input type="text" name="answer" lang="en" aria-label="补写单词" placeholder="输入单词" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="36" value="'+esc(g.draft||'')+'"><button type="submit" class="primary">发送'+ico('send')+'</button></div><div class="row"><span class="clue" role="status">'+(g.hint?hintText():'')+'</span>'+btn('fill','帮我补全并发送','link')+'</div></form>'
 }else if(g.node==='done'){
  html='<div class="row wrap"><div><div class="finished">两个姐姐 · 已结案</div><div class="small">见过 '+g.seen.length+' 个目标词 · 查过 '+lookN()+' 个词</div></div>'+btn('book','总结本'+ico('book'),'primary')+'</div><div class="row">'+btn('photo','再看生日照','link')+btn('home','回到封面','link')+'</div>'
 }
 dock.innerHTML=html;dock.scrollTop=0
}
function advance(str,node){
 const ids=str?str.trim().split(/\s+/):[];
 const previous=g.node;
 if(previous!==node){g.mistake=false;g.tried=[]}
 g.node=node;g.hint=false;g.draft='';g.showZh=false;
 g.history.push(...ids);remember(ids);
 if(node==='done'){state.runs++;countTime()}
 const old=thread.lastElementChild;
 thread.insertAdjacentHTML('beforeend',ids.map(id=>message(id)).join(''));
 renderDock();topBar();
 if(ids.length&&old)feed.scrollTop+=old.getBoundingClientRect().bottom-feed.getBoundingClientRect().top-6;
 else feed.scrollTop=feed.scrollHeight;
 updateScroll();g.at=anchor();save()
}
function step(b){
 const id=b.dataset.choice;
 if(b.dataset.node!==g.node||!options().includes(id)||g.tried?.includes(id))return;
 dispatchReply(id)
}
function dispatchReply(id){
 switch(g.node){
  case 'opening':return advance(id+' '+id+'1 '+id+'2 sig memory','order');
  case 'order':return advance(id==='orderHome'?'orderHome mumReply past link puzzle':'orderMoon moonReply link past puzzle','proof');
  case 'earthQ':return advance(id+' '+id.slice(0,-1)+'R earth1 warn false','hold');
  case 'hold':return advance(id+' '+id+'R lied escape who','dot');
  case 'dot':return advance('c period '+id+' fork route path','path');
  case 'path':
   if(id==='west')return advance('west walk period2 found panel','panel');
   g.mistake=true;pushUnique(g.tried,id);return advance(id+' '+id+'R routeHint','path');
  case 'panel':
   if(id==='white'){g.mistake=true;pushUnique(g.tried,id);return advance('white testR whiteHint','panel')}
   const s=spellCandidate(1);
   if(s){g.question=s;g.slot=1;return advance('green sent cold','spell')}
   return advance('green sent cold sleep time','goodbye');
  case 'goodbye':return advance(id+' '+id+'R thanks cake end','done')
 }
}
function hintText(){return '开头是 '+g.question[0].split(' ').map(s=>s[0]+'…').join(' ')}
function spelling(fill){
 const spec=g.question, input=$('#answer input');if(!spec||!input||g.node!=='spell')return;
 const val=input.value.trim().toLowerCase().replace(/\s+/g,' ');
 if(!fill&&val!==spec[0]){
  $('.clue',dock).textContent=val?'再想想「'+spec[2]+'」'+(g.hint?'，'+hintText():''):'试着写出来，或直接补全';
  input.focus();return
 }
 g.spell[spec[0]]=fill?'帮我补全':g.hint?'看首字母写出':'独立写出';
 g.question=null;
 if(g.slot===0)return reveal(spec[1]);
 advance(spec[1]+' sleep time','goodbye')
}
document.addEventListener('submit',e=>{if(e.target.id==='answer'){e.preventDefault();spelling(false)}});
const modalStack=()=>$$('#layers dialog[open]');
function modal(title,body,foot='',wide=false){
 const box=document.createElement('dialog');box.className=wide?'wide':'';
 box.setAttribute('aria-label',title);
 box.innerHTML='<div class="row dhead"><h2>'+esc(title)+'</h2>'+btn('close',ico('close'),'mini','','关闭')+'</div><div class="scroll">'+body+'</div><div class="dfoot">'+foot+'</div>';
 $('#layers').append(box);
 box.addEventListener('close',()=>box.remove());
 box.addEventListener('click',e=>{
  if(e.target!==box)return;
  const r=box.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()
 });
 if(typeof box.showModal==='function')box.showModal();else{box.classList.add('fallbackBox');box.setAttribute('open','');box.close=()=>box.remove()}return box
}
function restart(){
 modal('重新开始调查','从第一条消息重新开始。本局查词数和剧情进度将重置，总结本里的原句、生词本、已会标记和导入的发音都会保留。','<div class="row">'+btn('close','先不重开','link')+btn('reset','重新开始','primary')+'</div>')
}
function openPhoto(){
 const box=modal('妈妈 · 10 月 6 日 22:46','<div class="picture" role="img" aria-label="姐姐坐在家中，笑着捧起草莓生日蛋糕，桌角有一只蓝白花的杯子。"></div>','<div class="small">家庭群　·　来自妈妈的照片</div>');
 box.classList.add('fullPhoto')
}
function docsAvailable(){
 const docs=g.history.filter(id=>DIALOG[id].who==='file'||id==='photo');
 docs.splice(1,0,'shift');
 return docs
}
const pairKeys=['past','link'];
function openDocs(){
 const proof=g.node==='proof';
 const docs=docsAvailable();
 const header=proof?'<p class="small">哪两份记录能证明求救信号发自事故当晚？点标题选取，再核对两边写的时间。</p>':'';
 const box=modal(proof?'核对时间':'资料夹',header+'<div class="dlist"></div>',proof?'<div class="fb" role="status"></div><div class="row">'+btn('explain','直接看解释','link')+btn('submitDocs','核对','primary')+'</div>':'',true);
 const render=()=>{
  const subset=docs.filter(id=>!proof||!g.limit||g.limit.includes(id));
  $('.dlist',box).innerHTML=subset.map(id=>{
   const m=DIALOG[id],name=full(m.title,m.etitle),active=!!g.pair?.includes(id);
   const head=proof?btn('pick','<span>'+name+'</span><span>'+(active?'✓ 已选':'＋ 选择')+'</span>','docpick','data-doc="'+id+'" aria-pressed="'+active+'"'):'<div class="docread">'+ico('file')+'<b>'+name+'</b></div>';
   return '<div class="docitem '+(proof&&active?'active':'')+'">'+head+message(id,'docs')+'</div>'
  }).join('');
  if(proof){
   const submit=$('[data-act=submitDocs]',box);
   submit.textContent='核对 · '+(g.pair?.length||0)+'/2';submit.disabled=g.pair?.length!==2;
   $('.fb',box).textContent=g.feedback||''
  }
 };
 box.populate=render;render()
}
function chooseDoc(box,id){
 g.pair??=[];
 if(g.pair.includes(id))g.pair=g.pair.filter(x=>x!==id);
 else if(g.pair.length<2)g.pair.push(id);
 else {g.feedback='先点一下已选的标题，取消其中一份。';$('.fb',box).textContent=g.feedback;return}
 g.feedback='';box.populate();save()
}
function submitDocs(box){
 const correct=g.pair.filter(id=>pairKeys.includes(id));
 if(correct.length===2)return resolveProof(box,true);
 g.pair=correct;g.limit=['past','link'];
 g.feedback=correct.length?'已保留正确的一份。'+(correct[0]==='past'?'再找信号的发出时间，注意 Sent 和 Received。':'看看妈妈在事故当晚发的第一条消息。'):'你找到了今晚的记录。还需要事故那天的日期和信号发出的日期。';
 box.populate();$('.scroll',box).scrollTop=0;save()
}
function explainProof(box){
 const layer=modal('差了三个月的一秒钟','<p>家庭群里，妈妈说事故发生在 7 月 6 日 22:47。通信记录中，Sent 也是 7 月 6 日 22:47，Received 却是 10 月 6 日 22:47。</p><div class="box">两边能马上互相回复，通信延迟只有一秒。你在和事故当晚的姐姐实时聊天。</div>','<div class="row">'+btn('close','再看记录','link')+btn('resolve','回到聊天','primary')+'</div>');
 layer.origin=box
}
function resolveProof(box,withTest){
 box.close();g.pair=pairKeys.slice();g.feedback='';g.limit=null;g.proof=withTest?'自行核对':'看过解释';
 const s=spellCandidate(0);
 if(withTest&&s){g.question=s;g.slot=0;advance('','spell')}
 else reveal('deduce')
}
function reveal(id){advance('b '+id+' bridge sense earth0','earthQ')}



// Each user-imported pronunciation belongs to this page and device only.
const overrides=new Map();
let remembersVoice=false;
const voiceDb=new Promise(resolve=>{
 try{
  if(!window.indexedDB)return resolve(null);
  const req=indexedDB.open('cianshu-a03-pronunciations',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('sounds');
  req.onblocked=req.onerror=()=>resolve(null);
  req.onsuccess=()=>{
   const db=req.result;
   const q=db.transaction('sounds','readonly').objectStore('sounds').openCursor();
   q.onerror=()=>resolve(null);
   q.onsuccess=()=>{
    const c=q.result;
    if(!c){remembersVoice=true;resolve(db);return}
    if(SOUND[c.key]&&c.value instanceof Blob)overrides.set(c.key,c.value);
    c.continue()
   }
  }
 }catch{resolve(null)}
});
async function saveSound(batch,clear=false){
 const db=await voiceDb;
 if(clear)overrides.clear();
 else for(const [w,blob] of batch)overrides.set(w,blob);
 if(!db)return false;
 return new Promise(resolve=>{
  try{
   const tx=db.transaction('sounds','readwrite'),os=tx.objectStore('sounds');
   tx.oncomplete=()=>resolve(true);tx.onerror=tx.onabort=()=>resolve(false);
   if(clear)os.clear();
   else for(const [w,blob] of batch)os.put(blob,w)
  }catch{resolve(false)}
 })
}
const voicePacks=new Map();
function loadPronunciation(key){
 const path=SOUND[key];
 if(!path || !path.endsWith(".json"))return Promise.resolve(path);
 if(!voicePacks.has(path))voicePacks.set(path,fetch(path).then(r=>{if(!r.ok)throw Error("missing voice");return r.json()}).then(pack=>{for(const [k,v] of Object.entries(pack))if(SOUND[k]===path&&typeof v==="string"&&v.startsWith("data:audio/mpeg;base64,"))SOUND[k]=v}).catch(e=>{voicePacks.delete(path);throw e}));
 return voicePacks.get(path).then(()=>SOUND[key]);
}
let player=null,trigger=null,localUrl='',playId=0;
async function speak(w,b){
 const current=++playId;
 if(!remembersVoice)await Promise.race([voiceDb,new Promise(r=>setTimeout(r,350))]);if(current!==playId)return;
 if(player)player.pause();
 if(localUrl){URL.revokeObjectURL(localUrl);localUrl=''}
 trigger?.classList.remove('isplaying');
 trigger=b;trigger.classList.add('isplaying');
 const done=()=>b.classList.remove('isplaying');
 const problem=()=>{done();modal('没有播放成功','请检查浏览器的音频权限，或在阅读设置里更换读音文件。')};
 try{
  const blob=overrides.get(w);
  if(blob)localUrl=URL.createObjectURL(blob);
  const src=localUrl||(SOUND[w].endsWith(".json")?await loadPronunciation(w):SOUND[w]);if(current!==playId)return;player=new Audio(src);
  player.onended=done;await player.play()
 }catch(e){if(current===playId&&e.name!=='AbortError')problem()}
}
async function voiceSettings(){
 const box=modal('单词发音','<div class="small">轻点词卡里的喇叭才播放。默认是英式合成音 Hazel。导入自己的读音后，匹配的单词优先播放你的文件。</div><div class="box"><h3>批量导入 MP3 或 WAV</h3><p>用英文词或短语作文件名，如 <b>oxygen.mp3</b>、<b>hang up.wav</b>。可多选，同名的读音会更新。</p><p class="small">文件只留在本机当前浏览器，未匹配的词沿用默认音频。</p></div><input type="file" accept=".mp3,.wav,audio/mpeg,audio/wav" multiple hidden><div class="row">'+btn('importVoice','选择音频文件','primary')+btn('wordList','保存词名清单','link')+'</div><p role="status" class="result"></p><div class="samples"></div>','<div class="row">'+btn('askClear','恢复默认读音','link')+btn('close','完成','primary')+'</div>');
 await voiceDb;
 const input=$('input',box);
 box.samples=()=>{
  $('.samples',box).innerHTML='<h3>试听 · 已导入 '+overrides.size+' 个词</h3>'+[...new Set([...overrides.keys(),'oxygen','hang up'])].map(w=>'<div class="item">'+audioBtn(w,'mini')+esc(w)+'<span class="thin">'+(overrides.has(w)?'我的读音':'内置')+'</span></div>').join('');
  $('[data-act=askClear]',box).disabled=!overrides.size
 };
 box.samples();
 if(!remembersVoice)$('.result',box).textContent='无法访问长期存储，导入的声音本次打开期间可用。';
 input.onchange=async()=>{
  if(!input.files.length)return;
  const pack=new Map(),bad=[],status=$('.result',box),go=$('[data-act=importVoice]',box);
  go.disabled=true;status.textContent='正在检查音频…';
  let ctx;
  try{
   ctx=new (window.AudioContext||window.webkitAudioContext)();
   for(const f of input.files){
    const key=f.name.replace(/\.[^.]+$/,'').replace(/_/g,' ').replaceAll("'",'’').toLowerCase().trim();
    if(!Object.hasOwn(SOUND,key)||!/\.(wav|mp3)$/i.test(f.name)||!f.size||f.size>8388608){bad.push(f.name);continue}
    try{
     const decoded=await ctx.decodeAudioData(await f.arrayBuffer());
     if(!decoded.duration||decoded.duration>30){bad.push(f.name);continue}
     pack.set(key,f.slice(0,f.size,/wav$/i.test(f.name)?'audio/wav':'audio/mpeg'))
    }catch{bad.push(f.name)}
   }
   const ok=await saveSound(pack);
   status.textContent='已导入 '+pack.size+' 个词。'+(ok?'':'本次打开期间有效。')+(bad.length?' 跳过 '+bad.length+' 个文件。请核对词名和格式，每个文件不超过 8 MB、30 秒。'+bad.slice(0,3).join('、'):'');
   box.samples()
  }catch{status.textContent='当前浏览器无法读取这些音频，请尝试在 Chrome 中打开。'}
  finally{if(ctx)ctx.close();input.value='';go.disabled=false}
 }
}
function voiceList(){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob(['\ufeff'+Object.keys(SOUND).sort().join('\r\n')],{type:'text/plain'}));
 a.href=url;a.download='两个姐姐_读音文件名清单.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),4000)
}


const wordData=w=>'data-w="'+esc(w)+'"';
const audioBtn=(w,cls='iconbtn audio')=>btn('sound',ico('speaker'),cls,wordData(w),'听发音 '+w);
const starBtn=(w,cls='mini')=>btn('star',ico('star'),cls+(state.stars[w]?' gold':''),wordData(w)+' aria-pressed="'+!!state.stars[w]+'"',state.stars[w]?'移出生词本':'加入生词本');
const clean=s=>s.replaceAll(' | ','  ').replace(/\n/g,' · ');
function findRefs(w){
 const ids=state.read.filter(id=>words(DIALOG[id].en).includes(w)&&DIALOG[id].who!=='stamp');
 const best=state.records[w]?.id||targets[w]?.[2];
 if(ids.includes(best))ids.unshift(...ids.splice(ids.indexOf(best),1));
 return ids
}
function withLookup(w,id){
 if(!g.looked[w]&&playing&&(g.history.includes(id)||g.options.includes(id)||docsAvailable().includes(id))){
  const at=g.history.indexOf(id);
  g.looked[w]={id,at:modalStack().length||at<0?g.history.length:at+1}
 }
 const last=state.records[w];
 state.records[w]={id,time:Date.now(),previous:last&&last.id!==id?last.id:last?.previous,count:(last?.count||0)+1};
 pushUnique(state.read,id);
 state.review[w]=0;
 save();live();home();if(g.node==='done'&&playing)renderDock();
 $$('.term').filter(b=>b.dataset.w===w).forEach(b=>b.className=termClass(w))
}
function refreshStars(){
 $$('[data-act=star]').forEach(b=>{
  const on=!!state.stars[b.dataset.w];
  b.classList.toggle('gold',on);b.setAttribute('aria-pressed',on);
  b.title=on?'移出生词本':'加入生词本';b.setAttribute('aria-label',b.title)
 });
 $$('.term').forEach(b=>b.className=termClass(b.dataset.w));
 $$('.stateLine').forEach(el=>el.textContent=state.stars[el.dataset.w]?'已收进生词本':'点星标，收进生词本');
 $$('.library[open]').forEach(box=>box.populate());
 save()
}
function knownText(w){return state.known[w]?ico('tick')+'已会 · 撤销':'标为已会'}
function word(w,id,raw,record=true){
 if(!meaning(w))return;
 if(record)withLookup(w,id);
 for(const key of [w,(raw||"").toLowerCase()])if(!overrides.has(key)&&SOUND[key]?.endsWith(".json"))loadPronunciation(key).catch(()=>{});
 const refs=findRefs(w);
 if(!id)id=refs[0];
 const t=targets[w]||bonus[w],tags=TAGS[w]||[],diff=raw&&w!==raw.toLowerCase();
 const alt=diff&&SOUND[raw.toLowerCase()]?audioBtn(raw.toLowerCase(),'mini'):'';
 const title=targets[w]?'本案目标词':bonus[w]?'回复拓展词':'随文查词';
 const shown=(w==='i'?'I':w==='earth'?'Earth':w==='id'?'ID':w==='ids'?'IDs':w);
 const use=diff?'<div class="small morph">原文 '+esc(raw)+' '+alt+(other[raw.toLowerCase()]?' · '+other[raw.toLowerCase()]:'')+'</div>':'';
 const labelsHtml=tags.length?tags.map(k=>'<span class="'+(state.goal===k?'mine':'')+'">'+labels[k]+'</span>').join(''):'<span>参考词表未标注</span>';
 const first=id&&DIALOG[id];
 let example='';
 if(first){
  const en=clean(first.en).replace(tokens,x=>canonical(x)===w?'<strong>'+x+'</strong>':x);
  const group=Object.entries(phrases).find(([k])=>k.includes(' ')&&k.split(' ').includes((raw||w).toLowerCase())&&first.en.toLowerCase().includes(k));
  const phrase=group?'<div class="small phrase">'+audioBtn(group[0],'mini')+esc(group[0])+' · '+esc(group[1])+'</div>':'';
  example='<div class="box example"><p lang="en">'+en+'</p>'+phrase+'<details><summary>看整句中文</summary><p>'+esc(first.zh)+'</p></details></div>'
 }
 const rec=state.records[w];
 const earlier=rec?.previous&&rec.previous!==id?rec.previous:rec?.id!==id?rec?.id:refs.find(x=>x!==id);
 const prior=rec?.count>=2&&earlier?DIALOG[earlier]:null;
 if(prior){
  const scene=g.options.includes(earlier)&&!g.history.includes(earlier)?'回复选项':nick[prior.who]||prior.title||'空间站夜班';
  example+='<div class="box recall"><div class="small">你之前遇见过这个词 · '+esc(scene)+'</div><p lang="en">'+esc(clean(prior.en)).replace(tokens,x=>canonical(x)===w?'<strong>'+x+'</strong>':x)+'</p><details><summary>看原句中文</summary><p>'+esc(prior.zh)+'</p></details></div>'
 }
 const moreIds=refs.filter(x=>x!==id&&x!==prior?.key);
 const extras=moreIds.length?'<details><summary>还出现在哪些消息里（'+moreIds.length+'）</summary>'+moreIds.map(i=>'<div class="box"><p>'+esc(clean(DIALOG[i].en))+'</p><p class="small">'+esc(DIALOG[i].zh)+'</p></div>').join('')+'</details>':'';
 modal(title,'<div class="row"><div><div class="defword">'+esc(shown)+'</div>'+(t?'<div class="ipa">/'+t[3]+'/</div>':'')+'</div><div class="row">'+audioBtn(w)+starBtn(w,'iconbtn')+'</div></div>'+use+'<div class="meaning">'+esc(meaning(w))+'</div>'+(t?'<p class="small">'+esc(t[1])+'</p>':'')+'<div class="labels">'+labelsHtml+'</div>'+example+extras,'<div class="row"><div class="stateLine small" '+wordData(w)+'>'+(state.stars[w]?'已收进生词本':'点星标，收进生词本')+'</div>'+btn('known',knownText(w),'ghost'+(state.known[w]?' known':''),wordData(w))+'</div>')
}
function libraryWords(){
 const seen=Object.keys(targets).filter(w=>state.read.includes(targets[w][2])||g.seen.includes(w));
 const extended=Object.keys(bonus).filter(w=>state.read.includes(bonus[w][2]));
 return [...new Set([...seen,...extended,...Object.keys(state.records),...Object.keys(state.stars)])]
}
function library(stars){
 const stats=stars?'<p class="small">这里只保留你点过星标的词。再点一下星标就能移出。</p>':
 '<div class="stats"></div><div class="row wrap"><div class="small">《两个姐姐》 · 历次读到的词</div>'+btn('review',ico('again')+'再看一眼','ghost')+'</div>';
 const filters=stars?'':'<div class="seg filters">'+[['all','全部'],['looked','本局查过'],['target','本案目标词']].map(([k,v],i)=>btn('filter',v,!i?'on':'','data-filter="'+k+'"')).join('')+'</div>';
 const times=!stars&&g.node==='done'?'<div class="recap small"></div>':'';
 const box=modal(stars?'生词本':'总结本',stats+times+'<div class="searchrow"><input type="search" placeholder="搜索英文或中文释义" aria-label="搜索英文或中文释义"></div>'+filters+'<div class="items"></div>','',true);
 box.classList.add('library');box.filter='all';
 const search=$('input',box);
 box.populate=()=>{
  if(!stars){
   $('.stats',box).innerHTML=[[g.seen.length+'/25','本局见过'],[lookN(),'本局查词'],[Object.keys(state.stars).length,'已星标']].map(([v,label])=>'<div><strong>'+v+'</strong><div>'+label+'</div></div>').join('');
   const recap=$('.recap',box);
   if(recap){
    const n=Object.keys(g.looked).filter(w=>targets[w]).length;
    recap.innerHTML='约 '+duration()+' · 核心词查过 '+n+' 个 · 其他词查过 '+(lookN()-n)+' 个<br>读到 4 个回复拓展词 · 展开 '+(g.translated?.length||0)+' 条消息译文'
   }
   $$('[data-act=filter]',box).forEach(b=>b.classList.toggle('on',box.filter===b.dataset.filter));
  }
  const query=search.value.trim().toLowerCase().replaceAll("'",'’');
  let list=(stars?Object.keys(state.stars).reverse():libraryWords()).filter(w=>{
   if(box.filter==='looked'&&!g.looked[w])return false;
   if(box.filter==='target'&&!targets[w])return false;
   return (w+' '+meaning(w)+' '+(targets[w]?.[1]||'')+' '+Object.keys(norms).filter(x=>norms[x]===w).join(' ')).toLowerCase().includes(query)
  });
  if(!stars)list.sort((a,b)=>+!!g.looked[b]-+!!g.looked[a]||+fit(b)-+fit(a));
  const items=list.map(w=>{
   const badges=[bonus[w]?'拓展':'',g.spell[w],state.known[w]?'已会':'',g.looked[w]?'查过':''].filter(Boolean);
   return '<div class="item"><button type="button" class="name" data-act="detail" '+wordData(w)+'><b>'+esc(w)+(badges.length?' <small>'+badges.join(' · ')+'</small>':'')+'</b><div>'+esc(meaning(w))+'</div></button>'+audioBtn(w,'mini')+starBtn(w)+'</div>'
  }).join('');
  const none=query?'没有找到，试试其他拼写或中文。':stars?'查词或翻总结本时，点一下星标，就能在这里找到它。':box.filter==='looked'?'这局还没点过词。只看整句翻译不会计入查词。':'读到的英文会按进度收录在这里。';
  $('.items',box).innerHTML=items||'<div class="empty">'+none+'</div>'
 };
 search.addEventListener('input',box.populate);box.populate()
}
function review(){
 const keys=Object.keys(state.records).sort((a,b)=>(state.review[a]||0)-(state.review[b]||0)||state.records[a].time-state.records[b].time);
 const ids=[];
 for(const w of keys){
  if(state.known[w]&&!state.stars[w])continue;
  const id=state.records[w].id;
  if(state.read.includes(id))pushUnique(ids,id);
  if(ids.length===3)break
 }
 if(!ids.length)return modal('再看一眼','点过单词后，这里会挑出最多三句原话。标为已会且没有星标的词会跳过。');
 for(const w of keys)if(ids.includes(state.records[w].id))state.review[w]=Date.now();
 save();
 modal('再看一眼','<p class="small">先读原话，想不起来再点词。长按消息可以看整句中文。</p><div class="rev">'+ids.map(id=>message(id,'review')).join('')+'</div>','<div class="row">'+btn('close','读完了','ghost')+(keys.some(w=>!ids.includes(state.records[w].id)&&(!state.known[w]||state.stars[w]))?btn('refreshReview','换几句','link'):'')+'</div>',true)
}
function settings(){
 const sizePick='<div class="seg">'+[15,17,20].map((s,i)=>btn('size',['小','标准','大'][i],s===state.size?'on':'','data-s="'+s+'"')).join('')+'</div>';
 const box=modal('阅读设置','<div class="settings"><div class="row"><span>英文比例</span>'+modePick()+'</div><div class="row"><span>关注的词表</span>'+goalPick()+'</div><div class="row"><span>消息字号</span>'+sizePick+'</div></div><div class="box small"><p>点英文看词义，点喇叭听发音。长按消息或点翻译图标，展开整句中文。</p><p>下划线提示本案重点、关注词表和星标词。标为已会可以收起提示。没有划线的词也可以查。</p><p>两种模式的 25 个目标词相同。两种模式都用英文回复。点词查义，只有点右边的箭头才发送。全英文模式还会把中文对白和背景切成英文。</p></div><div class="small">'+(canSave?'进度、星标和查词记录只存在本机当前浏览器。':'浏览器未开放本机存储，关页会丢失本次记录。')+'</div><details><summary>词表来源与许可</summary><p>标签取自 ECDICT 的 cet4、cet6、ielts 字段，仅供参考。未标注不代表不考。词义根据本案上下文编写。</p><p>https://github.com/skywind3000/ECDICT</p><p style="white-space:pre-line">'+esc(COPYRIGHT)+'</p></details>',g.begun?'<div class="row">'+btn('restart','重新开始','link')+btn('close','完成','primary')+'</div>':'');
 box.classList.add('preferences')
 $('.settings',box).insertAdjacentHTML('beforeend','<div class="row"><span>单词发音</span>'+btn('voiceSettings','试听与导入'+ico('speaker'),'ghost')+'</div>')
}
function applyPrefs(){
 const a=playing?anchor():null;
 paint(a);save();
 $$('.preferences [data-act=mode]').forEach(b=>{
  const on=!!Number(b.dataset.full)===state.full;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)
 });
 $$('.preferences [data-act=size]').forEach(b=>b.classList.toggle('on',+b.dataset.s===state.size))
}
document.addEventListener('change',e=>{if(e.target.matches('[data-goal]')){state.goal=e.target.value;applyPrefs()}});
document.addEventListener('input',e=>{if(e.target.matches('#answer input')){g.draft=e.target.value;save()}});
document.addEventListener('click',e=>{
 if(blockUntil>Date.now()){e.preventDefault();blockUntil=0;return}
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 const box=b.closest('dialog'),w=b.dataset.w;
 switch(b.dataset.act){
  case 'start':showGame(true);break;
  case 'home':showGame(false);break;
  case 'restart':restart();break;
  case 'reset':modalStack().forEach(d=>d.close());since=0;g=state.game=fresh();showGame(true);break;
  case 'step':step(b);break;
  case 'photo':openPhoto();break;
  case 'assist':dispatchReply(g.node==='path'?'west':'green');break;
  case 'showZh':{
   const a=anchor();g.showZh=!g.showZh;renderDock();restoreScroll(a);save();break
  }
  case 'voiceSettings':voiceSettings();break;
  case 'importVoice':$('input[type=file]',box).click();break;
  case 'wordList':voiceList();break;
  case 'askClear':{
   const confirm=modal('恢复默认发音','将移除本案在此浏览器保存的自定义发音，电脑或手机上的原文件不受影响。','<div class="row">'+btn('close','取消','link')+btn('clearVoice','恢复默认','primary')+'</div>');
   confirm.parentBox=box;break
  }
  case 'clearVoice':saveSound([],true).then(()=>{box.parentBox.samples();$('.result',box.parentBox).textContent='已恢复默认读音。';box.close()});break;
  case 'tail':feed.scrollTop+=Math.max(80,feed.clientHeight-52);break;
  case 'mode':state.full=!!Number(b.dataset.full);applyPrefs();break;
  case 'size':state.size=+b.dataset.s;applyPrefs();break;
  case 'switch':state.full=!state.full;applyPrefs();break;
  case 'translate':translate(b.closest('.msg'));break;
  case 'word':word(w,b.dataset.id,b.textContent,true);break;
  case 'detail':word(w,null,null,false);break;
  case 'sound':speak(w,b);break;
  case 'star':if(state.stars[w])delete state.stars[w];else state.stars[w]=true;refreshStars();break;
  case 'known':if(state.known[w])delete state.known[w];else state.known[w]=true;
    b.innerHTML=knownText(w);b.classList.toggle('known',!!state.known[w]);refreshStars();break;
  case 'stars':library(true);break;
  case 'book':library(false);break;
  case 'review':review();break;
  case 'refreshReview':box.close();review();break;
  case 'filter':box.filter=b.dataset.filter;box.populate();break;
  case 'docs':openDocs();break;
  case 'pick':chooseDoc(box,b.dataset.doc);break;
  case 'submitDocs':submitDocs(box);break;
  case 'explain':explainProof(box);break;
  case 'resolve':box.close();resolveProof(box.origin,false);break;
  case 'hint':g.hint=true;$('.clue',dock).textContent=hintText();$('#answer input').focus();save();break;
  case 'fill':spelling(true);break;
  case 'settings':settings();break;
  case 'close':box.close();break;
 }
});
showGame(false)
})();



