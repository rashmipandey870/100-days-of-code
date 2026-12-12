import { Trie } from './solution.js';
const t = new Trie(); t.insert("apple");
console.assert(t.search("apple") && !t.search("app") && t.startsWith("app"), 'Test failed');
console.log('PASS');
