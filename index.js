#!/usr/bin/env node
import product from './tools.js';
import { start } from './core.js';

start(product).catch((e) => { console.error(e.message); process.exit(1); });
