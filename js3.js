const readings = [
  { id: 1, sensor: "EC", value: 1900, unit: "µS/cm" },
  { id: 2, sensor: "Temperature", value: 28, unit: "°C" },
  { id: 3, sensor: "Humidity", value: 65, unit: "%" },
  { id: 4, sensor: "EC", value: 1100, unit: "µS/cm" },
  { id: 5, sensor: "Temperature", value: 41, unit: "°C" },
  { id: 6, sensor: "EC", value: 1500, unit: "µS/cm" },
];

readings.forEach((r)=>{
  console.log(`${r.sensor}: ${r.value} ${r.unit}`);
})

const values=readings.map((r)=>r.value);
console.log(values);

const tempOnly=readings.filter((r)=>r.sensor==="Temperature");
console.log(tempOnly);
console.log(tempOnly.length);

const fourthID = readings.find((r)=>r.id===4);
console.log(fourthID.value);

//Use reduce to compute the sum of all EC values, then the average. (Expected: sum 4500, average 1500.)
const ecValues=readings
  .filter((r)=>r.sensor==="EC")
  .map((r)=>r.value);
const sumEC=ecValues.reduce((sum,v) => sum+v,0);
const avgEC=sumEC/ecValues.length;
console.log(`sum ${sumEC}, average ${avgEC}`);

//Use every or some to check: is every EC value in range (1200 to 2000)? (Expected: false, since 1100 is out.)
const onlyEC=readings.filter((r)=>r.sensor==="EC");
const inRangeEC=onlyEC.every((r)=>r.value>=1200 && r.value<=2000);
console.log(inRangeEC);

// Chain filter + map to get the values of all readings 
// above 40 or the temperatures only. Pick one.

const onlyTemp=readings.filter((r)=>r.sensor==="Temperature");
const onlyTempValues=onlyTemp.map((r)=>r.value);
console.log(onlyTempValues);

// sort the readings by value from highest to lowest, 
// without changing the original array.
const sortedReadings = [...readings].sort((a, b) => b.value - a.value);
console.log(sortedReadings.map((r) => `${r.sensor}: ${r.value}`));


