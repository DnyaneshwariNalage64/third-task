function convertTemp() {
    const temp = document.getElementById("tempInput").value;
    const unit = document.getElementById("unit").value;
    const result = document.getElementById("result");

    if (temp === "") {
        result.innerText = "Please enter a temperature value.";
        return;
    }

    let convertedTemp = "";

    if (unit === "celsius") {
        convertedTemp = `
            ${(temp * 9/5 + 32).toFixed(2)} °F |
            ${(parseFloat(temp) + 273.15).toFixed(2)} K
        `;
    } 
    else if (unit === "fahrenheit") {
        convertedTemp = `
            ${((temp - 32) * 5/9).toFixed(2)} °C |
            ${((temp - 32) * 5/9 + 273.15).toFixed(2)} K
        `;
    } 
    else if (unit === "kelvin") {
        convertedTemp = `
            ${(temp - 273.15).toFixed(2)} °C |
            ${((temp - 273.15) * 9/5 + 32).toFixed(2)} °F
        `;
    }

    result.innerText = convertedTemp;
}