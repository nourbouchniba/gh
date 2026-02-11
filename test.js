const sensors = [
  { id: "TEMP01", type: "temeprature", value: 22.5, status: "active" },
  { id: "TEMP02", type: "pollution", value: 85, status: "active" },
  { id: "TEMP03", type: "humidity", value: 44, status: "faulty" },
];

/*sensors.forEach(function (val, sensors) {
  console.log(val.type + " " + val.id + " " + val.status);
});*/

const criticalAlertes = new Array();
const result = sensors.filter(
  (currentValue) =>
    (currentValue.type == "pollution" && currentValue.val > 80) ||
    currentValue.status == "faulty"
);

result.forEach(function (val, id, sensors) {
  console.log("criticalAlertes[" + ind + "]=" + val);
});
/*
result.forEach(function (val, id, sensors) {
  criticalAlertes[id] = result[id];
});
criticalAlertes.forEach(function (val, ind, sensors) {
  console.log("criticalAlertes[" + ind + "]=" + val);
});*/
/*<span><i class="bi bi-search-heart"></i></span>*/
