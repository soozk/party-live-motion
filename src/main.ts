import './style.css';
import { initAnalytics } from './analytics';
import { loadAssets } from './assets';
import { initPlayer } from './player';
import { buildPage, trackCurrentSection } from './ui';

buildPage();
trackCurrentSection();
loadAssets().then(initPlayer);
initAnalytics();
