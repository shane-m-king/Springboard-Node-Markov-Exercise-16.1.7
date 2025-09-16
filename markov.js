/** Textual markov chain generator */

class MarkovMachine {
  /** build markov machine; read in text.*/

  constructor(text) {
    let words = text.split(/[ \r\n]+/);
    this.words = words.filter((c) => c !== "");
    this.makeChains();
  }

  /** set markov chains:
   *
   *  for text of "the cat in the hat", chains will be
   *  {"the": ["cat", "hat"], "cat": ["in"], "in": ["the"], "hat": [null]} */

  makeChains() {
    const chains = {};
    for (let i = 0; i < this.words.length; i++) {
      let word = this.words[i];
      let nextWord = this.words[i + 1] || null;
      if (!chains[word]) {
        chains[word] = [];
      }
      chains[word].push(nextWord);
    }
    this.chains = chains;
    return chains;
  }

  /** return random text from chains */

  makeText(numWords = 100) {
    const text = [];
    const keys = Object.keys(this.chains);
    const randomIndex = Math.floor(Math.random() * keys.length);
    const firstWord = keys[randomIndex];
    text.push(firstWord);
    for (let i = 1; i < numWords; i++) {
      let prevWord = this.chains[text[i - 1]];
      if (!prevWord) {
        text.pop();
        break;
      }
      text.push(prevWord[Math.floor(Math.random() * prevWord.length)]);
    }
    return text.join(" ");
  }
}

module.exports = { MarkovMachine };
