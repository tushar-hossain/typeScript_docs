const country = "Bangladesh";
console.log(country);
let employee = {
    id: 1,
    name: "tushar",
    retire: (date) => {
        console.log(date);
    },
};
// console.log(employee.name);
// Union and intersections
function kgToLbs(weight) {
    if (typeof weight === "number") {
        return weight * 2.2;
    }
    else {
        return parseInt(weight) * 2.2;
    }
}
let textBox = {
    drag: () => { },
    size: () => { },
};
let quantity = 100;
let metric = "cm";
