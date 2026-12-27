import {Chess, type Square} from 'chess.js';
import {track,recordVisit} from './analytics';
import exercises from './quick-challenge.json';
recordVisit();track(location.pathname==='/'?'homepage_view':'landing_view');
document.querySelectorAll('.ws-print').forEach(b=>b.addEventListener('click',()=>window.print()));
document.querySelectorAll<HTMLAnchorElement>('a[href^="/play/"],a[href^="/es/play/"]').forEach(a=>a.addEventListener('click',()=>track('play_click')));

const boardElement=document.querySelector<HTMLDivElement>('#quick-board');
if(boardElement){
 type Quick={id:string,fen:string,solutions:string[],title:string,prompt:string,success:string,retry:string};
 const list=exercises as Quick[];
 let index=0,exercise=list[0];
 const board=new Chess(exercise.fen);let selected:Square|null=null,solved=false,started=false;
 const status=document.querySelector<HTMLElement>('#challenge-status')!;
 const title=document.querySelector<HTMLElement>('#challenge-title'),count=document.querySelector<HTMLElement>('#challenge-count'),next=document.querySelector<HTMLButtonElement>('#challenge-next');
 const names:Record<string,string>={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'};
 function draw(){boardElement!.replaceChildren();for(let rank=8;rank>0;rank--)for(let f=0;f<8;f++){
  const square=('abcdefgh'[f]+rank) as Square,piece=board.get(square),button=document.createElement('button');button.type='button';button.className='square '+((rank+f)%2?'light':'dark')+(selected===square?' selected':'');button.dataset.square=square;button.disabled=solved;button.setAttribute('aria-label',`${square}${piece?', '+(piece.color==='w'?'White ':'Black ')+names[piece.type]:', empty'}`);button.setAttribute('aria-pressed',String(selected===square));
  if(piece){const img=document.createElement('img');img.src=`/marketing/opt/${piece.color}-${piece.type}-240.webp`;img.alt='';img.width=80;img.height=80;img.draggable=false;button.append(img);}
  if(f===0||rank===1){const label=document.createElement('small');label.textContent=(f===0?rank:'')+''+(rank===1?'abcdefgh'[f]:'');button.append(label);}
  button.onclick=()=>{if(!started){track('puzzle_start');started=true;}if(piece?.color==='w'){selected=square;status.textContent='Piece selected. Choose a destination.';draw();return;}if(!selected){status.textContent='Choose a white piece first.';return;}const move=selected+square;try{const result=board.move({from:selected,to:square,promotion:'q'});if(!result)throw Error('illegal');if(exercise.solutions.includes(move)){solved=true;status.textContent=exercise.success;document.querySelector('#challenge-reward')?.removeAttribute('hidden');track('puzzle_complete');}else{board.undo();status.textContent=exercise.retry;}}catch{status.textContent='That move is not legal. Try another square.';}selected=null;draw();};boardElement!.append(button);
 }}
 function load(i:number){index=(i+list.length)%list.length;exercise=list[index];board.load(exercise.fen);selected=null;solved=false;started=false;status.textContent=exercise.prompt;if(title)title.textContent=exercise.title;if(count)count.textContent=`${String(index+1).padStart(2,'0')} / ${String(list.length).padStart(2,'0')}`;document.querySelector('#challenge-reward')?.setAttribute('hidden','');draw();}
 load(0);
 document.querySelector<HTMLButtonElement>('#challenge-reset')!.onclick=()=>load(index);
 if(next){next.hidden=false;next.onclick=()=>load(index+1);}
}

// Small progressive enhancement for the static, server-rendered game examples.
document.querySelectorAll<HTMLElement>('.example-card[data-fen]').forEach(card=>{
 const position=new Chess(card.dataset.fen),solution=card.dataset.solution;
 const status=card.querySelector<HTMLElement>('.example-feedback');
 const squares=Array.from(card.querySelectorAll<HTMLButtonElement>('.example-square'));
 const pieceNames:Record<string,string>={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'};
 const sideName=position.turn()==='w'?'White':'Black';
 let selected:Square|null=null,solved=false,started=false;
 // Audit 13.12: dots on the squares the selected piece can go to (a child sees where to tap).
 const showDots=(from:Square)=>{for(const m of position.moves({square:from,verbose:true}))card.querySelector(`[data-square="${m.to}"]`)?.classList.add('dot');};
 squares.forEach(square=>square.addEventListener('click',()=>{
  if(solved)return;
  if(!started){track('puzzle_start');started=true;}
  const target=square.dataset.square as Square,piece=position.get(target);
  if(!selected||piece?.color===position.turn()){if(piece?.color!==position.turn()){status!.textContent=sideName==='White'?'Tap a white piece to start.':'Tap a black piece to start.';return;}squares.forEach(item=>{item.setAttribute('aria-pressed','false');item.classList.remove('dot');});selected=target;square.setAttribute('aria-pressed','true');showDots(target);status!.textContent='Piece selected. Now tap the square where it should go.';return;}
  const from=selected;selected=null;
  squares.forEach(item=>{item.setAttribute('aria-pressed','false');item.classList.remove('dot');});
  let move;try{move=position.move({from,to:target,promotion:'q'});}catch{/* An illegal move remains on the initial board. */}
  if(!move){status!.textContent='That move is not allowed. Try a different square, or open the hint.';return;}
  if(from+target!==solution){position.undo();status!.textContent='That move is allowed, but it does not solve this challenge. Try again or open the hint.';return;}
  solved=true;status!.textContent='Great move! Open the answer below to see why it works.';
  const source=card.querySelector<HTMLButtonElement>(`[data-square="${from}"]`),image=source?.querySelector('img');
  if(image)square.replaceChildren(image);
  card.classList.add('solved');
  // Owner 07.12 (appux run 3093): after the child's own correct move, one button into the game (es only; not after «Ver la solución»).
  // Audit 13.12 (appcopy 3616 p.5, #510): both languages; ?puzzle= lets the game open the same task once branch 227 supports it (unknown params are ignored).
  // director 203 27.12 (applaw 4316, appgameux 20.12): right under the mini-board after the child's own move — one button
  // "Continue this topic in the fortress" (no sign-up wall on the way: the game opens the same task for a guest) + the
  // progress line. The earlier "Keep playing" link of the card goes away, so there is one button.
  if(!card.querySelector('.topic-continue')){const es=document.documentElement.lang==='es',go=document.createElement('a');go.className='cta keep-playing topic-continue';go.href=(es?'/es/play/':'/play/')+'?p='+encodeURIComponent(card.dataset.puzzleId||'');go.textContent=es?'Sigue con este tema en la fortaleza':'Continue this topic in the fortress';go.onclick=()=>track('puzzle_keep_playing');
   const note=document.createElement('p');note.className='example-note topic-note';note.textContent=es?'Resolver aquí no suma a tu progreso sin cuenta. Un adulto puede crear una para guardarlo.':"Solving on this page doesn't count toward progress without an account. A grown-up can create one to save it.";
   card.querySelectorAll('.keep-playing:not(.topic-continue)').forEach(e=>e.remove());status!.after(go,note);}
  track('puzzle_complete');
 }));
});

if ('serviceWorker' in navigator) void navigator.serviceWorker.getRegistration('/').then(r=>r?.update()).catch(()=>{});
