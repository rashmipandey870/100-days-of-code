import { WordDictionary } from './solution.js';
const wd = new WordDictionary(); wd.addWord("bad"); wd.addWord("dad");
console.assert(wd.search("b..") && !wd.search("b."), 'Test failed');
console.log('PASS');
