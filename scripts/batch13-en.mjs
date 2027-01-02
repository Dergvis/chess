// Batch 13 (en), appseo 02.01 (#868, #869, #870), director 02.01. appux ветка 130, 02.01.2027.
// Facts: knowledge/seo-analytics/chezzies-app/drafts/facts-20270102.md (fide.com, checked 02.01.2027). Champion changes → update all three pages.
const practice=(lead='')=>`${lead?lead+' ':''}Press Play free below. The game opens in your browser: free, no download, no ads. You play against the computer, starting with easy opponents. There is no chat with other players. No account needed to play. A parent can create a free account to save progress. Ages 3+; at first, play with an adult.`;
const common={meta:'By the CHEZZIES team',keep:'Play free',playName:'Play free',tryTitle:'Try it now: a puzzle from the CHEZZIES game',noFooter:true};
export const champions=[
 ['1','Wilhelm Steinitz','1886–1894','Austria, later the United States'],['2','Emanuel Lasker','1894–1921','Germany'],['3','José Raúl Capablanca','1921–1927','Cuba'],
 ['4','Alexander Alekhine','1927–1935, 1937–1946','France'],['5','Max Euwe','1935–1937','Netherlands'],['6','Mikhail Botvinnik','1948–1957, 1958–1960, 1961–1963','Soviet Union'],
 ['7','Vasily Smyslov','1957–1958','Soviet Union'],['8','Mikhail Tal','1960–1961','Soviet Union'],['9','Tigran Petrosian','1963–1969','Soviet Union'],['10','Boris Spassky','1969–1972','Soviet Union'],
 ['11','Bobby Fischer','1972–1975','United States'],['12','Anatoly Karpov','1975–1985','Soviet Union'],['13','Garry Kasparov','1985–2000','Soviet Union, later Russia'],['14','Vladimir Kramnik','2000–2007','Russia'],
 ['15','Viswanathan Anand','2007–2013','India'],['16','Magnus Carlsen','2013–2023','Norway'],['17','Ding Liren','2023–2024','China'],['18','Gukesh Dommaraju','2024–2026','India'],['19','Javokhir Sindarov','since 2026','Uzbekistan'],
];
export const womenChampions=[
 ['1','Vera Menchik','1927–1944','Russia, later Czechoslovakia and Great Britain'],['2','Lyudmila Rudenko','1950–1953','Soviet Union'],['3','Elisaveta Bykova','1953–1956, 1958–1962','Soviet Union'],['4','Olga Rubtsova','1956–1958','Soviet Union'],
 ['5','Nona Gaprindashvili','1962–1978','Soviet Union (Georgia)'],['6','Maia Chiburdanidze','1978–1991','Soviet Union (Georgia)'],['7','Xie Jun','1991–1996, 1999–2001','China'],['8','Susan Polgar','1996–1999','Hungary'],['9','Zhu Chen','2001–2004','China'],
 ['10','Antoaneta Stefanova','2004–2006','Bulgaria'],['11','Xu Yuhua','2006–2008','China'],['12','Alexandra Kosteniuk','2008–2010','Russia'],['13','Hou Yifan','2010–2012, 2013–2015, 2016–2017','China'],['14','Anna Ushenina','2012–2013','Ukraine'],
 ['15','Mariya Muzychuk','2015–2016','Ukraine'],['16','Tan Zhongyi','2017–2018','China'],['17','Ju Wenjun','since 2018','China'],
];
const numbered=l=>l.map(([n,name,...r])=>[`${n}. ${name}`,...r]);
export const batch13En=[
 {slug:'biggest-chess-tournaments',title:'Biggest Chess Tournaments in the World: A Simple Guide',h1:'The Biggest Chess Tournaments in the World',...common,
 metaDesc:'What are the biggest chess tournaments in the world? The World Championship, Candidates, World Cup, Olympiad, Tata Steel and Norway Chess: who plays, how often.',
 intro:'The biggest include the World Championship, the Candidates, the World Cup, the Chess Olympiad, Tata Steel Chess and Norway Chess.',puzzle:['checkmate',0],
 sections:[
  ['Six top chess tournaments','FIDE, the International Chess Federation, runs four of them: the World Championship, the Candidates, the World Cup and the Olympiad.',{top:true,table:['',['Tournament','Who plays','How often','Official site'],[
   ['World Championship match','the champion and one challenger','about every two years','fide.com'],
   ['Candidates Tournament','eight top players; the winner becomes the challenger','before each title match','fide.com'],
   ['World Cup','206 players in 2025; lose a match and you are out','every two years','fide.com'],
   ['Chess Olympiad','national teams, in an open and a women’s event','every two years','fide.com'],
   ['Tata Steel Chess','top players, in Wijk aan Zee, the Netherlands','every January','tatasteelchess.com'],
   ['Norway Chess','a small group of top players, in Norway','every year, usually May–June','norwaychess.no']]]}],
  ['What is the most important chess tournament?','The World Championship match, because it decides who is world champion. In the last one, in Geneva in 2026, Javokhir Sindarov of Uzbekistan beat Gukesh Dommaraju of India 7½–5½.',{note:'Everyone who has held the title: <a href="/world-chess-champions/">world chess champions in order</a>.'}],
  ['How do you get to play for the world title?','It takes three steps.',{ol:['<b>Qualify.</b> Do very well in a big event. In 2025, the top three in the World Cup earned a place in the Candidates.','<b>Win the Candidates.</b> Eight players, one winner.','<b>Play the champion.</b> The winner of the match is world champion.']}],
  ['What is the largest chess tournament by number of players?','Of these six, the Chess Olympiad. In 2026 it brought nearly 2,000 players from about 200 countries to Samarkand, Uzbekistan. Each country sends a team, and four players from each team play in every round.'],
  ['What major chess tournament is going on right now?','In January 2027 it is Tata Steel Chess, January 15–31, in the Netherlands. Norway Chess is usually in May or June. For any other day, look at the news on fide.com: it covers the big events as they happen.'],
  ['Are there big chess tournaments for women?','Yes. Women have their own World Championship, Candidates and World Cup, and a women’s event at the Olympiad. Women can also play in the open events.',{note:'More: <a href="/womens-world-chess-champions/">has a woman ever won the world championship?</a>'}],
  ['Can kids play in chess tournaments?','Yes, in events made for kids. Players are grouped by age, grade or level.',{note:'How to begin: <a href="/chess-tournaments-for-kids/">chess tournaments for kids</a>.'}],
  ['Where to practice before your first tournament',practice()],
 ],links:['chess-tournaments-for-kids','world-chess-champions','womens-world-chess-champions']},

 {slug:'world-chess-champions',title:'World Chess Champions: Full List in Order',h1:'World Chess Champions in Order',...common,
 metaDesc:'All 19 world chess champions in order, with years and countries. Who is champion now, who was the 14th, and is the World Chess Championship held every year?',
 intro:'Javokhir Sindarov of Uzbekistan is the world chess champion, the 19th in order. The 14th was Vladimir Kramnik.',puzzle:['checkmate',1],
 sections:[
  ['The 19 world chess champions','Some champions lost the title and won it back, so they have more than one set of years.',{top:true,compact:true,table:['',['Champion','Years as champion','Country'],numbered(champions)]}],
  ['Who is the world chess champion now?','Javokhir Sindarov. He won the title in December 2026, at 21, by beating Gukesh Dommaraju 7½–5½ in Geneva.'],
  ['Who was the 14th world chess champion?','Vladimir Kramnik of Russia. He beat Garry Kasparov in 2000 and was champion until 2007, when Viswanathan Anand took the title.'],
  ['Is the World Chess Championship held every year?','No. A title match is usually played about every two years, but there is no fixed year. The last five were in 2018, 2021, 2023, 2024 and 2026.'],
  ['Why do some lists show other champions?','From 1993 to 2006 there were two world titles at once. FIDE, the International Chess Federation, held its own championships. The winners were Anatoly Karpov, Alexander Khalifman, Viswanathan Anand, Ruslan Ponomariov, Rustam Kasimdzhanov and Veselin Topalov. The list above follows the other title, which passed from Kasparov to Kramnik. In 2006 the two titles became one again.'],
  ['Who was the lowest rated world chess champion?','There is no fair answer. A rating is a number that shows how strong a player’s results are. FIDE has used ratings only since about 1970, so the early champions had none. Ratings from different times are also hard to compare.'],
  ['Who was the youngest world champion?','In this list, Gukesh Dommaraju. He was 18 when he won the title in 2024.'],
  ['Has a woman been world chess champion?','No woman is in this list. It is the open title: both men and women can play for it. Women also have their own world championship.',{note:'See <a href="/womens-world-chess-champions/">the women’s world champions</a>.'}],
  ['Where to start playing',practice('Every champion began with the first moves.')],
 ],links:['womens-world-chess-champions','biggest-chess-tournaments','how-to-learn-chess-step-by-step']},

 {slug:'womens-world-chess-champions',title:'Has a Woman Ever Won the World Chess Championship?',h1:'Has a Woman Ever Won the World Chess Championship?',...common,
 metaDesc:'No woman has won the open world chess title yet. Women also have their own world championship: all 17 champions in order, and the story of Judit Polgar.',
 intro:'No woman has won the open world chess title yet. Women also have their own world championship.',puzzle:['checkmate',2],crumb:'women’s world chess champions',
 sections:[
  ['The 17 women’s world chess champions','The first women’s championship was in 1927.',{top:true,compact:true,table:['',['Champion','Years as champion','Country'],numbered(womenChampions)]}],
  ['Who is the women’s world champion now?','Ju Wenjun of China. She has won the title five times, most recently in 2025. Her next challenger is Vaishali Rameshbabu of India, who won the Women’s Candidates in 2026.'],
  ['Can women play in the open World Chess Championship?','Yes. The open title is for everyone: women and men play by the same rules. To play for it, you have to qualify, and very few players in the world do.'],
  ['Who is Judit Polgar?','A Hungarian grandmaster, often called the strongest woman chess player in history.',{ul:['She became a grandmaster in 1991, at 15. She was then the youngest grandmaster ever.','She is the only woman who has been in the world top 10.','In 2002 she beat Garry Kasparov, the world number one, in a rapid game.','In 2005 she was one of eight players in FIDE’s World Championship tournament.','She never played for the women’s title. She chose to play in open events.']}],
  ['Are Judit and Susan Polgar sisters?','Yes. Susan is number 8 in the list above: she was women’s world champion from 1996 to 1999. Their sister Sofia played chess too.'],
  ['Do girls and boys play chess together?','Yes. The rules are the same, and many clubs and tournaments are open to everyone. Some events also have a girls’ section.'],
  ['Where to start playing',practice('Every champion began with the first moves.')],
 ],links:['world-chess-champions','biggest-chess-tournaments','chess-tournaments-for-kids']},
];
