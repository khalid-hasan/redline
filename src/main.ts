import './style.css';
import { hydrate } from './state';
import { startWebmcp } from './webmcp';
import { fillMast, mountApp } from './ui';

hydrate();
startWebmcp();
fillMast();
mountApp();
