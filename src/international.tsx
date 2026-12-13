import {useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import App from './app/App';
import {connectAnalytics} from './world/events';
import {track,recordVisit,trackGameEvent,trackStep} from './analytics';
import {SPANISH} from './locale';
import './index.css';
import './international.css';
import {GAME_BASE} from './locale';
function InternationalGame(){
 useEffect(()=>{recordVisit();track('game_start');trackStep('open');return connectAnalytics(e=>{trackGameEvent(e.eventName,e.metadata);if(e.eventName==='play_free_clicked')trackStep('intro_passed');if(['puzzle_started','challenge_started','stage_started','morning_task_started'].includes(e.eventName))trackStep('board_seen');if(['puzzle_solved','challenge_completed','morning_task_solved'].includes(e.eventName))trackStep('first_solved');if(e.eventName==='game_started')trackStep('game_started');if(['puzzle_started','challenge_started','misty_puzzle_started','post_game_puzzle_started'].includes(e.eventName))track('puzzle_start');if(['puzzle_solved','challenge_completed','misty_puzzle_solved','post_game_puzzle_completed'].includes(e.eventName))track('puzzle_complete');if(e.eventName==='registration_started')track('signup_start');if(e.eventName==='registration_completed')track('signup_complete');});},[]);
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
