import boxen from "boxen";

const message = "I am using my first external module!";
const title = "Hurray!!!";

// Classic (default)
console.log(
  boxen(message, {
    title: title,
    padding: 1,
    margin: 1,
    borderStyle: "classic",
  })
);

// SingleDouble
console.log(
  boxen(message, {
    title: title,
    padding: 1,
    margin: 1,
    borderStyle: "singleDouble",
  })
);

console.log(
  boxen(message, {
    title: title,
    padding: 1,
    borderStyle: "round",
    backgroundColor: "yellow",
    borderColor: "blue"

  })
);
