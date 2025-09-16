/** Command-line tool to generate Markov text. */
const { MarkovMachine } = require("./markov");
const fs = require("fs");
const axios = require("axios");

const getFileText = (file) => {
  try {
    return fs.readFileSync(file, "utf8");
  } catch (err) {
    console.error("Error reading file:", err.message);
    process.exit(1);
  }
};

const getUrlText = async (url) => {
  try {
    const res = await axios.get(url);
    return res.data;
  } catch (err) {
    console.error("Error fetching data:", err.message);
    process.exit(1);
  }
};

if (
  process.argv.length !== 4 ||
  (process.argv[2] !== "file" && process.argv[2] !== "url")
) {
  console.error(
    "Usage: 'node makeText.js file [file name]' OR 'node makeText.js url [url]'"
  );
  process.exit(1);
}

const run = async () => {
  let markovText;
  process.argv[2] === "file"
    ? (markovText = getFileText(process.argv[3]))
    : (markovText = await getUrlText(process.argv[3]));
  let mm = new MarkovMachine(markovText);
  console.log(mm.makeText());
};

run();
