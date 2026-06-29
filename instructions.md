Here's a simple coding exercise for creating a JavaScript module called `english.js` with a variable called `longestWord` and a function called `pluralise`. 

**Objective:** Create an `english.js` module with a variable `longestWord`. Write a function to `pluralise` words.

## Steps
1. Create a new file called `english.js`.

2. Inside the file, declare a variable named `longestWord` with a sample string:
```javascript
const longestWord = 'pneumonoultramicroscopicsilicovolcanoconiosis';
```

3. Write a function called `pluralise` that takes a word and returns its plural form by adding an `'s'` at the end:
```javascript
function pluralise(word) {
  return `${word}s`;
}
```

4. Export both the `longestWord` variable and the `pluralise` function from the module:
```javascript
module.exports = {
  longestWord,
  pluralise,
};
```

6. In `index.js`, import the `longestWord` variable and the `pluralise` function from `english.js`:
```javascript
const { longestWord, pluralise } = require('./english');
```

7. Use the `pluralise` function on a sample word and log the result using a template literal:
```javascript
const word = 'apple';
const pluralWord = pluralise(word);
console.log(`The plural form of '${word}' is '${pluralWord}'.`);
```

8. Log the `longestWord` variable:
```javascript
console.log(`The longest English word is '${longestWord}'.`);
```

9. Run `index.js` to see the outputs:
```
Output:
The plural form of 'apple' is 'apples'.
The longest English word is 'pneumonoultramicroscopicsilicovolcanoconiosis'.
```

<details>
<summary>Full Code</summary>

**english.js:**
```javascript
const longestWord = 'pneumonoultramicroscopicsilicovolcanoconiosis';

function pluralise(word) {
  return `${word}s`;
}

module.exports = {
  longestWord,
  pluralise,
};
```

**index.js:**
```javascript
const { longestWord, pluralise } = require('./english');

const word = 'apple';
const pluralWord = pluralise(word);
console.log(`The plural form of '${word}' is '${pluralWord}'.`);

console.log(`The longest English word is '${longestWord}'.`);
```
</details>