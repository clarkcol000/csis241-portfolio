// COPPERLINE // Production telemetry
// The shift plan expects 60 rotors per minute.
// The output belt counted 48 rotors per minute.
// Expected after repair: RUNNING, 48 / 60, 80% efficiency.

const product = "Rotors";
const targetPerMinute = 60;
const actualPerMinute = 48;

let lineStatus = "STANDBY"; // fixed! let can change, const cant
lineStatus = "RUNNING";

const efficiency = Math.round(actualPerMinute / targetPerMinute * 100); // fixed! actual / target

console.log("Product:", product);
console.log("Line status:", lineStatus);
console.log("Output:", actualPerMinute, "/", targetPerMinute, "per minute");
console.log("Efficiency:", efficiency + "%");

// PROFICIENT: my accessibility checks (true = pass)
const buttonsReachByTab = true;
const focusIsVisible = true;
const diagramHasAlt = false; // img has no alt at all
const headingOrderOk = true;

// count the fails, only 1 issue. Cooooool
let issuesFound = 0;
if (buttonsReachByTab === false) {
  issuesFound = issuesFound + 1;
}
if (focusIsVisible === false) {
  issuesFound = issuesFound + 1;
}
if (diagramHasAlt === false) {
  issuesFound = issuesFound + 1;
}
if (headingOrderOk === false) {
  issuesFound = issuesFound + 1;
}

console.log("Buttons reachable by Tab:", buttonsReachByTab);
console.log("Focus is visible:", focusIsVisible);
console.log("Diagram has alt text:", diagramHasAlt);
console.log("Heading order OK:", headingOrderOk);
console.log("Issues found:", issuesFound);
