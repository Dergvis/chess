// "Hero's morning" on the map: campfire → day window → daily puzzle → gift.
import { useState } from "react";
import type { WorldSave } from "./types";
import { status, stickers, type Sticker } from "./morning";
import { character } from "./growth";
import { heroArt } from "./catalog";
import "./morning.css";
import { Ico } from "./Ico";
import { PetCard } from "./FairKingdom";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function MorningButton({ save, onOpen }: { save: WorldSave; onOpen: () => void }) {
  const st = status(save);
  return (
    <button className={"mc-fire" + (st.doneToday ? " done" : "")} onClick={onOpen} aria-label="Hero's morning">
      <span className="mc-flame">🔥</span>
      <span className="mc-fire-text">{st.doneToday ? "Solved ✓" : "Daily puzzle"}</span>
      {!st.doneToday && <span className="mc-dot" />}
    </button>
  );
}

export function MorningPanel({ save, onStart, onClose }: { save: WorldSave; onStart: () => void; onClose: () => void }) {
  const st = status(save);
  const hero = character(save);
  const art = (heroArt as any)[hero.characterId];
  const title = st.doneToday ? "Great day!" : st.welcomeBack ? "Welcome back!" : "Good morning, hero!";
  return (
    <div className="mc-overlay" onClick={onClose}>
      <div className="mc-panel" onClick={(e) => e.stopPropagation()}>
        <button className="mc-x" onClick={onClose} aria-label="Close">×</button>
        <div className="mc-head">
          {art?.image && <img src={art.image} alt="" className="mc-hero" />}
          <div>
            <h2>{title}</h2>
            <p>{st.welcomeBack ? "Your hero waited for you by the campfire. Today there is a new puzzle and a new gift." :
              st.doneToday ? "Today's star is already shining. Come back tomorrow for a new puzzle." :
              "Every day there is one new puzzle by the campfire. Solve it and your hero gives you a sticker and lights the star of the day."}</p>
          </div>
        </div>
        <PetCard save={save} />
        <div className="mc-week">
          {DAYS.map((d, i) => (
            <div key={d} className={"mc-day" + (st.done[i] ? " on" : "") + (st.week[i] === st.today ? " today" : "")}>
              <span className="mc-star"><Ico n="star" size="1.4em" style={st.done[i] ? undefined : { filter: "grayscale(1) brightness(.55)", opacity: .7 }} /></span><span>{d}</span>
            </div>
          ))}
        </div>
        <div className="mc-chests">
          <div className={"mc-chest" + (st.chest3 ? " open" : "")}><Ico n="chest" size="1.6em" /> 3 stars — hero chest {st.chest3 ? "✓" : `(${Math.min(st.count, 3)}/3)`}</div>
          <div className={"mc-chest" + (st.chest7 ? " open" : "")}><Ico n="chest-gold" size="1.6em" /> 7 stars — golden chest {st.chest7 ? "✓" : `(${st.count}/7)`}</div>
        </div>
        {!st.doneToday ? (
          <button className="mc-go" onClick={onStart}>Solve the daily puzzle</button>
        ) : (
          <div className="mc-done">
            <b>✓ Today's puzzle is solved</b>
            <span>A new puzzle and a new sticker come tomorrow. For now you can play at the Fair or in the fortresses.</span>
          </div>
        )}
        <Album save={save} />
      </div>
    </div>
  );
}

function Album({ save }: { save: WorldSave }) {
  const got = new Set(((save as any).morning?.stickers as string[]) || []);
  const groups = [...new Set(stickers.map((s) => s.group))];
  return (
    <div className="mc-album">
      <div className="mc-album-title">Sticker album · {got.size} of {stickers.length}</div>
      {groups.map((g) => {
        const list = stickers.filter((s) => s.group === g), n = list.filter((s) => got.has(s.id)).length;
        return (
          <div key={g}>
            <div className="mc-group">{g} {n === list.length ? "— page complete!" : `— ${list.length - n} to go`}</div>
            <div className="mc-grid">
              {list.map((s) => <div key={s.id} className={"mc-st" + (got.has(s.id) ? " got" : "")} title={got.has(s.id) ? s.name : "?"}><img src={s.img} alt="" /></div>)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function MorningGift({ save, gift, onClose }: { save: WorldSave; gift: { sticker: Sticker | null; chest: number; week: number }; onClose: () => void }) {
  const st = status(save);
  return (
    <div className="mc-overlay">
      <div className="mc-panel mc-gift">
        <div className="mc-finish">✓ Daily puzzle solved!</div>
        {gift.sticker && <><img src={gift.sticker.img} alt="" className="mc-gift-img" /><p className="mc-gift-name">A gift from your hero: the “{gift.sticker.name}” sticker</p></>}
        <div className="mc-week">
          {DAYS.map((d, i) => (
            <div key={d} className={"mc-day" + (st.done[i] ? " on" : "") + (st.week[i] === st.today ? " today lit" : "")}>
              <span className="mc-star"><Ico n="star" size="1.4em" style={st.done[i] ? undefined : { filter: "grayscale(1) brightness(.55)", opacity: .7 }} /></span><span>{d}</span>
            </div>
          ))}
        </div>
        <p>The star of the day is lit: {gift.week} of 7 · +1 point for every hero · <Ico n="coin" /> +15</p>
        {gift.chest > 0 && <p className="mc-chest-won">{gift.chest === 7 ? <><Ico n="chest-gold" /> Golden chest: +5 points for every hero and <Ico n="coin" /> 60 coins!</> : <><Ico n="chest" /> {"Hero chest: +2 points for every hero and "}<Ico n="coin" />{" 25 coins!"}</>}</p>}
        <p className="mc-next">That's all for today. A new puzzle comes tomorrow.</p>
        <button className="mc-go" onClick={onClose}>Hooray! To the map</button>
      </div>
    </div>
  );
}
