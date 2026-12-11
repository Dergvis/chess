import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {resolve} from 'node:path';
import {pages} from './scripts/content.mjs';
const routes=['','play','chess-games-for-kids','online-chess-for-kids','learn-chess-for-kids','how-to-play-chess-for-kids','chess-puzzles-for-kids','parents','how-do-chess-pieces-move','how-to-teach-a-child-chess','what-age-to-start-chess','checkmate-in-one-puzzles','chess-story-game-for-kids','benefits-of-chess-for-kids','how-does-the-knight-move','chess-activities-for-kids','chess-worksheets-for-kids','chess-for-5-year-olds','teach-chess-to-toddlers','how-to-set-up-a-chessboard',...pages.map(p=>p.slug)].filter((x,i,a)=>a.indexOf(x)===i);
export default defineConfig({plugins:[react()],build:{outDir:'dist',rollupOptions:{input:Object.fromEntries([...routes.map(p=>[p||'home',resolve(p,'index.html')]),['404',resolve('404.html')]])}},worker:{format:'es'}});
