// Mini-game Fair, Kingdom, Companion (26.11).
import React, { useMemo, useState } from "react";
import { status as mstatus, morning } from "./morning";
import { character, heroIds } from "./growth";
import type { WorldSave } from "./types";
import { games, moves, layout, fair, finishGame, buildings, cost, build, people, kingdomLevel, pet, heroGame } from "./fair";
import "./morning.css";
import { Ico } from "./Ico";
import { HomeCard } from "./HomeCard";
import { garage, affordable } from "./garage";

const GLYPH: Record<string, string> = { N: "♞", Q: "♛", R: "♜", B: "♝", K: "♚" };

export function HubButtons({ save, onMorning, onFair, onKingdom, onParent, onPolygon, onHoliday }: { save: WorldSave; onHoliday?: () => void; onMorning: () => void; onFair: () => void; onKingdom: () => void; onParent: () => void; onPolygon: () => void }) {
  const gp = garage(save).parts, canBuy = affordable(save);
  const p = pet(save);
  const done = mstatus(save).doneToday;
  const coins = fair(save).coins;
  const Item = ({ icon, label, onClick, cls = "", badge }: { icon: string; label: string; onClick: () => void; cls?: string; badge?: React.ReactNode }) => (
    <button className={"dock-item " + cls} onClick={onClick} aria-label={label}>
      <span className="dock-medal"><img src={"/world-art/dock/" + icon + ".webp"} alt="" draggable={false} />{badge}</span>
      <span className="dock-label">{label}</span>
    </button>
  );
  return (
    <nav className="map-dock" aria-label="Hero activities">
      <Item icon="task" label={done ? "Solved ✓" : "Daily puzzle"} onClick={onMorning} cls={done ? "is-done" : "is-hot"} badge={!done && <i className="dock-dot" />} />
      {onHoliday && <Item icon="fair" label="Winter Fortress" onClick={onHoliday} cls="is-winter" badge={<i className="dock-snow">❄</i>} />}
      <Item icon="fair" label="Games" onClick={onFair} />
      <Item icon="polygon" label="Training" onClick={onPolygon} />
      <Item icon="garage" label="Garage" onClick={onKingdom} cls={canBuy ? "is-hot" : ""} badge={<i className="dock-coins"><Ico n="part" size="1.15em" />{gp}</i>} />
      <Item icon="parent" label="Parents" onClick={onParent} />
    </nav>
  );
}

export function PetCard({ save }: { save: WorldSave }) {
  const p = pet(save);
  return (
    <div className="pet-card">
      <div className="pet-icon"><Ico n={p.icon} size={64} /></div>
      <div><b>{p.name}</b><div className="pet-say">“{p.say}”</div>
        {p.next > 0 && <div className="pet-next">{p.next} more {p.next === 1 ? "activity" : "activities"} to become “{p.nextName}”</div>}</div>
    </div>
  );
}

export function FairScreen({ save, commit, onClose, onHoliday }: { save: WorldSave; commit: (f: (s: WorldSave) => any) => any; onClose: () => void; onHoliday: () => void }) {
  const [game, setGame] = useState<string | null>(null);
  const sel = save.player.selectedCharacter || "inventor";
  if (game) return <MiniGame id={game} save={save} commit={commit} onExit={() => setGame(null)} />;
  const f = fair(save);
  return (
    <div className="mc-overlay"><div className="mc-panel">
      <button className="mc-x" onClick={onClose}>×</button>
      <h2 className="fk-h">Games</h2>
      <p className="fk-p">Games for 1–2 minutes. Each one grows your hero and gives coins for the kingdom. <Ico n="coin" /> {f.coins}</p>
      <p className="fk-p small">Your hero's strength: <b>{heroGame[sel]}</b> — coins ×2 there. Change hero to get ×2 in other games.</p>
      <button className="fk-game holiday" onClick={onHoliday}>
        <span className="fk-glyph"><Ico n="snowfort" size="1.6em" /></span>
        <span><b>Winter Fortress</b><br /><small>{(f.holiday || 0) >= 5 ? "The tree is lit! It is already in your kingdom" : `Light 5 lanterns with puzzles · ${f.holiday || 0} of 5 lit`}</small><br />
        <span className="fk-lights">{[0, 1, 2, 3, 4].map((i) => <i key={i} className={i < (f.holiday || 0) ? "on" : ""} />)}</span></span>
      </button>
      <div className="fk-games">
        {games.map((g) => (
          <button key={g.id} className={"fk-game" + (g.hero === sel ? " strong" : "")} onClick={() => setGame(g.id)}>
            <span className="fk-glyph">{GLYPH[g.piece]}</span>
            <span><b>{g.name}</b>{g.hero === sel && <em> ×2</em>}<br /><small>{f.best[g.id] ? `Record: ${f.best[g.id]} moves` : "Not played yet"}</small></span>
          </button>
        ))}
      </div>
    </div></div>
  );
}

function MiniGame({ id, save, commit, onExit }: { id: string; save: WorldSave; commit: (f: (s: WorldSave) => any) => any; onExit: () => void }) {
  const g = games.find((x) => x.id === id)!;
  const [seed, setSeed] = useState(() => Date.now());
  const lay = useMemo(() => layout(g.piece, g.stars, seed), [seed]);
  const [pos, setPos] = useState<[number, number]>(lay.start);
  const [left, setLeft] = useState(lay.stars);
  const [n, setN] = useState(0);
  const [res, setRes] = useState<any>(null);
  const [duo, setDuo] = useState<{ kid: number; parent?: number } | null>(null);
  const reach = moves(g.piece, pos[0], pos[1]);
  const best = fair(save).best[id];
  function go(x: number, y: number) {
    if (res || !reach.some(([a, b]) => a === x && b === y)) return;
    const nl = left.filter(([a, b]) => !(a === x && b === y));
    setPos([x, y]); setN(n + 1); setLeft(nl);
    if (!nl.length) { if (duo) setDuo({ ...duo, parent: n + 1 }); else setRes(commit((s) => finishGame(s, id, n + 1, g.stars))); }
  }
  function duoStart() { setDuo({ kid: n }); setPos(lay.start); setLeft(lay.stars); setN(0); }
  function again() { setDuo(null); const sd = Date.now(); setSeed(sd); const l = layout(g.piece, g.stars, sd); setPos(l.start); setLeft(l.stars); setN(0); setRes(null); }
  return (
    <div className="mc-overlay"><div className="mc-panel">
      <button className="mc-x" onClick={onExit}>×</button>
      <h2 className="fk-h">{GLYPH[g.piece]} {g.name}</h2>
      <p className="fk-p">{g.hint}</p>
      <p className="fk-p small">Moves: <b>{n}</b> · stars left: <b>{left.length}</b>{best ? ` · record: ${best}` : ""}</p>
      <div className="fk-board">
        {Array.from({ length: 64 }, (_, i) => {
          const x = i % 8, y = Math.floor(i / 8);
          const here = pos[0] === x && pos[1] === y, star = left.some(([a, b]) => a === x && b === y), can = reach.some(([a, b]) => a === x && b === y);
          return <div key={i} className={"fk-sq" + ((x + y) % 2 ? " dk" : "") + (can && !res ? " can" : "")} onClick={() => go(x, y)}>
            {here ? <span className="fk-pc">{GLYPH[g.piece]}</span> : star ? <Ico n="star" size="70%" /> : null}</div>;
        })}
      </div>
      {duo && <div className="fk-res">
        {duo.parent == null ? <p><b>Parent's turn!</b> Same board. Your child did it in {duo.kid} moves — can you be faster?</p> :
          <><h3>{duo.kid < duo.parent ? <><Ico n="cup" /> The child wins!</> : duo.kid === duo.parent ? <><Ico n="draw" /> It's a draw!</> : "The parent was faster — rematch?"}</h3>
          <p>Child: {duo.kid} moves · parent: {duo.parent}</p><button className="mc-go" onClick={again}>New board</button></>}
      </div>}
      {res && !duo && <div className="fk-res">
        <h3>All stars collected in {n} moves!{res.record ? <> <Ico n="cup" /> New record!</> : ""}</h3>
        <p><Ico n="coin" /> +{res.coins} coins{res.bonus ? " (hero strength ×2)" : ""} · hero +1 point · parts for your car</p>
        <button className="mc-go" onClick={again}>Play again</button>
        <button className="fk-link" onClick={duoStart}><Ico n="highfive" /> Now the parent — on the same board</button><br />
        <button className="fk-link" onClick={onExit}>Back to the Fair</button>
      </div>}
    </div></div>
  );
}

export function KingdomScreen({ save, commit, onClose, onFair }: { save: WorldSave; commit: (f: (s: WorldSave) => any) => any; onClose: () => void; onFair: () => void }) {
  const f = fair(save);
  const [msg, setMsg] = useState("");
  return (
    <div className="mc-overlay"><div className="mc-panel">
      <button className="mc-x" onClick={onClose}>×</button>
      <h2 className="fk-h"><Ico n="b-school" /> My kingdom · level {kingdomLevel(save)}</h2>
      <p className="fk-p">Townsfolk: <b>{people(save)}</b> · <Ico n="coin" /> <b>{f.coins}</b> coins</p>
      <PetCard save={save} />
      {msg && <p className="fk-msg">{msg}</p>}
      <div className="fk-builds">
        {buildings.map((b) => {
          const lvl = f.buildings[b.id] || 0, c = cost(lvl), ok = f.coins >= c;
          if (b.id === "tree" && !lvl) return <div key={b.id} className="fk-b"><div className="fk-b-icon"><Ico n="chest" size={44} /></div><div className="fk-b-t"><b>{b.name}</b><br /><small>Appears when you light 5 lanterns in the Winter Fortress at the Fair</small></div></div>;
          return (
            <div key={b.id} className={"fk-b" + (lvl ? " built" : "")}>
              <div className="fk-b-icon"><Ico n={lvl ? "b-" + b.id : "build"} size={44} /></div>
              <div className="fk-b-t"><b>{b.name}</b>{lvl ? ` · lv. ${lvl}` : ""}<br /><small>{lvl ? `${b.what}; home of the ${b.people}` : "not built yet"}</small></div>
              <button disabled={!ok} className="fk-b-btn" onClick={() => { if (commit((s) => build(s, b.id))) setMsg(lvl ? `${b.name} got bigger! New townsfolk arrived.` : `${b.name} is built! A ${b.people} arrived.`); }}>
                {lvl ? "Upgrade" : "Build"}<br /><Ico n="coin" />{c}</button>
            </div>
          );
        })}
      </div>
      <button className="mc-go" onClick={onFair}>Earn coins at the Fair</button>
    </div></div>
  );
}

export function ParentReport({ save, onClose }: { save: WorldSave; onClose: () => void }) {
  const st = mstatus(save), f = fair(save), m = morning(save), a: any = save.achievements || {};
  const names: Record<string, string> = { inventor: "Laserhorse", mage: "Ladiator", knight: "Officer Cannon" };
  return (
    <div className="mc-overlay" onClick={onClose}><div className="mc-panel" onClick={(e) => e.stopPropagation()}>
      <button className="mc-x" onClick={onClose}>×</button>
      <h2 className="fk-h"><Ico n="highfive" /> For parents: this week</h2>
      <HomeCard save={save} />
      <ul className="fk-rep">
        <li>Came for the daily puzzle: <b>{st.count} of 7 days</b></li>
        <li>Puzzles solved in total: <b>{a.puzzlesSolved || 0}</b>, daily puzzles: <b>{m.days.length}</b></li>
        <li>Fair mini-games: <b>{f.plays}</b> (they teach how the pieces move)</li>
        <li>Games played: <b>{a.gamesPlayed || 0}</b>, wins: <b>{a.wins || 0}</b></li>
        <li>Kingdom: <b>{Object.values(f.buildings).reduce((x, y) => x + y, 0)}</b> buildings, <b>{m.stickers.length}</b> stickers</li>
        {heroIds.map((h) => <li key={h}>{names[h]}: level <b>{character(save, h).level}</b></li>)}
      </ul>
      <p className="fk-p">Play together: at the Fair, after a game tap “Now the parent — on the same board” and see who collects the stars faster.</p>
      <p className="fk-p small">This report is kept only in this browser on this device.</p>
    </div></div>
  );
}
