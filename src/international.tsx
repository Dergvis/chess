import {useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import App from './app/App';
import {connectAnalytics} from './world/events';
import {track,recordVisit,trackGameEvent,trackStep,installGameCounters,countWorldEvent} from './analytics';
import {BOARD_EVENTS} from './gameCounters';
import {SPANISH} from './locale';
import './index.css';
import './international.css';
import {GAME_BASE} from './locale';
import {BRIDGE} from './world/bridge';
// Pack 3 (owner 13.12): /play/?p=<puzzle id>&hero=<hero> opens that puzzle at once (the bridge from site pages),
// and a returning player (a hero is already saved) skips the opening screen and lands on the map / today's campfire.
(()=>{try{const root=GAME_BASE.replace(/\/$/,'');const here=location.pathname.replace(/\/$/,'');if(here!==root)return;const saved=Object.keys(localStorage).some(k=>k.startsWith('gosha-world-v1')&&/"selectedCharacter":"[a-z]/.test(localStorage.getItem(k)||''));if(BRIDGE.p||BRIDGE.hero||saved)history.replaceState(null,'',root+'/home'+location.search);}catch{}})();
function InternationalGame(){
 useEffect(()=>{recordVisit();installGameCounters();track('game_start');trackStep('open',BRIDGE.p?'bridge':BRIDGE.hero?'hero':undefined);if(BRIDGE.p)trackStep('bridge');return connectAnalytics(e=>{trackGameEvent(e.eventName,e.metadata);countWorldEvent(e.eventName,e.metadata);if(e.eventName==='play_free_clicked')trackStep('intro_passed');if(BOARD_EVENTS.includes(e.eventName))trackStep('board_seen');if(['puzzle_solved','challenge_completed','morning_task_solved'].includes(e.eventName))trackStep('first_solved');if(e.eventName==='game_started')trackStep('game_started');if(e.eventName==='bot_offer_shown')trackStep('bot_offer');if(e.eventName==='more_puzzle_chosen')trackStep('more_puzzle');if(['puzzle_started','challenge_started','misty_puzzle_started','post_game_puzzle_started'].includes(e.eventName))track('puzzle_start');if(['puzzle_solved','challenge_completed','misty_puzzle_solved','post_game_puzzle_completed'].includes(e.eventName))track('puzzle_complete');if(e.eventName==='registration_started')track('signup_start');if(e.eventName==='registration_completed')track('signup_complete');});},[]);
 return <BrowserRouter basename={GAME_BASE}><a className="game-home" href={SPANISH?"/es/padres/":"/parents/"}>{SPANISH?"Para padres":"For parents"}</a><App/></BrowserRouter>;
}
createRoot(document.getElementById('root')!).render(<InternationalGame/>);

if ('serviceWorker' in navigator) void navigator.serviceWorker.getRegistration('/').then(r=>r?.update()).catch(()=>{});

// Pieces first (owner 13.12): board pieces load before the big world pictures.
if (typeof window !== "undefined") {
  for (const c of ["w", "b"]) for (const t of ["k", "q", "r", "b", "n", "p"]) {
    const img = new Image(); (img as any).fetchPriority = "high"; img.src = `/assets/pieces/${c}-${t}.png`;
  }
}
