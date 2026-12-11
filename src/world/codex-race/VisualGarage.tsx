import {useRef,useState} from 'react';
import type {WorldSave} from '../types';
import {garage,PARTS,PRICE,MAX,PAINTS,CAR,GUN_WINS,winsOf,upgrade,canRace,startRace,freeToday,LEAGUE,type Driver} from '../garage';
import {BODIES,bodyStyle,setBodyStyle} from './body';
import {loadCourse,selectCourse} from './course';
import {CodexCarPreview} from './CodexCarPreview';
import './garage-visual.css';
import {Ico,PART_ICO} from '../Ico';
type Props={save:WorldSave;commit:(f:(s:WorldSave)=>any)=>any;onClose:()=>void;onRace:(who:Driver)=>void;onFortress:()=>void};
export function VisualGarage({save,commit,onClose,onRace,onFortress}:Props){
 const g=garage(save),body=bodyStyle(save),hero=save.player.selectedCharacter||'inventor';
 const [course,setCourse]=useState(()=>loadCourse(save)),[who,setWho]=useState<Driver>('me'),[notice,setNotice]=useState('');const touch=useRef<number|null>(null);
 const change=(delta:number)=>commit(s=>setBodyStyle(s,(body+delta+4)%4));
 return <div className="mc-overlay" onClick={onClose}><section className="mc-panel vg" onClick={e=>e.stopPropagation()} aria-label="Garage">
 <header><h2>Garage</h2><span aria-label={`${g.parts} parts`}><Ico n="part"/> {g.parts}</span><span aria-label={`${g.fuel} fuel`}><Ico n="fuel"/> {g.fuel}{freeToday(save)?<> + <Ico n="chest"/></>:null}</span><button aria-label="Close" onClick={onClose}>×</button></header>
 <div className="vg-car" onTouchStart={e=>{touch.current=e.touches[0].clientX;}} onTouchEnd={e=>{if(touch.current!==null){const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>45)change(dx<0?1:-1);}touch.current=null;}}>
 <CodexCarPreview key={body} save={save}/><button className="vg-prev" aria-label="Previous car" onClick={()=>change(-1)}>‹</button><button className="vg-next" aria-label="Next car" onClick={()=>change(1)}>›</button>
 <div className="vg-caption"><b>{BODIES[body]}</b><div>{BODIES.map((name,i)=><button key={name} aria-label={name} aria-pressed={i===body} onClick={()=>commit(s=>setBodyStyle(s,i))}/>)}</div></div></div>
 <div className="vg-colors" aria-label="Car color">{PAINTS.map((c,i)=><button key={c} style={{background:c}} aria-label={`Color ${i+1}`} aria-pressed={PAINTS[g.paint<0?CAR[hero].paint:g.paint]===c} onClick={()=>commit(s=>{garage(s).paint=i;})}/>)}</div>
 <div className="vg-upgrades">{PARTS.map(p=>{const level=g.lv[p.id],max=level>=MAX,price=PRICE[level],locked=p.id==='gun'&&!max&&winsOf(save)<GUN_WINS[level],enough=!max&&!locked&&g.parts>=price;return <button key={p.id} aria-label={`${p.name}, level ${level}${max?', max':`, upgrade for ${price} parts`}`} aria-disabled={!enough} onClick={()=>{if(enough){commit(s=>upgrade(s,p.id));setNotice(`${p.name} ↑`);}else setNotice(max?'Already max':locked?`Needs ${GUN_WINS[level]} chess ${GUN_WINS[level]===1?'win':'wins'} (you have ${winsOf(save)})`:`Needs ${price-g.parts} more parts — that is ${Math.ceil((price-g.parts)/3)} ${Math.ceil((price-g.parts)/3)===1?'puzzle':'puzzles'}`);}}><span className="vg-icon"><Ico n={PART_ICO[p.id]} size={40}/></span><b>{p.name}</b><span className="vg-level">{Array.from({length:MAX},(_,i)=><i key={i} className={i<level?'filled':''}/>)}</span><strong>{max?'✓':locked?<><Ico n="lock"/> {winsOf(save)}/{GUN_WINS[level]}</>:<>＋ {price} <Ico n="part" size="1.1em"/></>}</strong></button>;})}</div>
 <div className="vg-notice" role="status">{notice}</div>
 <div className="vg-tracks" aria-label="Track">{['Table','Castle'].map((name,i)=><button key={name} aria-label={`Track ${name}`} aria-pressed={course===i} onClick={()=>{selectCourse(i);commit(s=>selectCourse(i,s));setCourse(i);}}><svg viewBox="0 0 160 60" aria-hidden="true"><rect width="160" height="60" rx="12" fill={i?'#61748b':'#c6a579'}/><path d={i?'M12 46 Q40 46 38 20 T85 24 T145 14':'M10 40 Q35 5 65 28 T110 34 T150 15'} fill="none" stroke="#f3e8c9" strokeWidth="15"/><path d={i?'M12 46 Q40 46 38 20 T85 24 T145 14':'M10 40 Q35 5 65 28 T110 34 T150 15'} fill="none" stroke="#665e52" strokeWidth="2" strokeDasharray="5 5"/><text x="115" y="53" fontSize="28">{i?'♜':''}</text></svg><b>{name}</b><span>{course===i?'✓':''}</span></button>)}</div>
 <details className="vg-options"><summary><Ico n="gear"/> More</summary><div className="vg-who"><button aria-pressed={who==='me'} onClick={()=>setWho('me')}>Me</button><button aria-pressed={who==='dad'} onClick={()=>setWho('dad')}>Grown-up</button></div><p>Rivals</p><div className="vg-rivals">{LEAGUE.map((l,i)=><button key={l.name} disabled={i+1>g.league} aria-label={l.name} aria-pressed={g.lvl===i+1} onClick={()=>commit(s=>{garage(s).lvl=i+1;})}>{i+1>g.league?<Ico n="lock"/>:['♟','♜','♞','♛','♚'][i]}</button>)}</div><p>Chess gives you <Ico n="part"/> parts and <Ico n="fuel"/> fuel.</p></details>
 <footer>{canRace(save)?<button className="gr-go vg-go" onClick={()=>{commit(s=>startRace(s));onRace(who);}}><Ico n="flag"/> Let’s go!</button>:<button className="vg-go" onClick={onFortress}><Ico n="fuel"/> Get fuel</button>}</footer>
 </section></div>;
}
