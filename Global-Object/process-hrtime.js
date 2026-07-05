// Returns high-resolution real time (in the form of an array [seconds, nanoseconds]) for measuring performance or benchmarks.

const start = process.hrtime();

//Some code to measure
const end = process.hrtime(start);
console.log(`Execution time: ${end[0]}s ${end[1]/ 1000000}ms`);