const { MarkovMachine } = require("./markov");

describe("MarkovMachine", () => {
  test("chains build correctly", () => {
    let mm = new MarkovMachine("the cat in the hat");
    expect(mm.chains["the"]).toEqual(expect.arrayContaining(["cat", "hat"]));
    expect(mm.chains["cat"]).toEqual(["in"]);
    expect(mm.chains["hat"]).toContain(null);
  });

  test("makeText returns string", () => {
    let mm = new MarkovMachine("the cat in the hat");
    let txt = mm.makeText(10);
    expect(typeof txt).toBe("string");
  });

  test("makeText returns correct word count", () => {
    let mm = new MarkovMachine("the cat in the hat");
    let txt = mm.makeText(10).split(" ");
    expect(txt.length).toBeLessThanOrEqual(5);
  });

  test("makeText only uses input words", () => {
    let mm = new MarkovMachine("the cat in the hat");
    let txt = mm.makeText(20).split(" ");
    for (let word of txt) {
      expect(["the", "cat", "in", "hat"]).toContain(word);
    }
  });
});
