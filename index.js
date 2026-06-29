// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();


const { longestWord, pluralise } = require('./english');

console.log(pluralise("apple"))

console.log(`The longest word in history is ${longestWord}`)