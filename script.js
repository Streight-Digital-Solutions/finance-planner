

// ALL COLORS ENTERED
const incomeColor = document.getElementById('income-color');
const groceriesColor = document.getElementById('groceries-color');
const internetColor = document.getElementById('internet-color');
const hydroColor = document.getElementById('hydro-color');
const rentColor = document.getElementById('rent-color');

// ALL VALUES ENTERED
const income = document.getElementById('income');
const groceries = document.getElementById('groceries');
const internet = document.getElementById('internet');
const hydro = document.getElementById('hydro');
const rent = document.getElementById('rent');


// VALUES FOR FORM
const form = document.getElementById('form')


// DISPLAY CHART
var ctx = new Chart(myChart, {
    type: 'doughnut',
    data: {
        labels: ['Income','Groceries','Internet','Hydro','Rent'],
        datasets: [{
            label: ['$'],
            data: [income.value, groceries.value, internet.value, hydro.value, rent.value],
            borderWidth: 1,
            backgroundColor:[incomeColor.value, groceriesColor.value, internetColor.value, hydroColor.value, rentColor.value]
        }]
    },
    options: {
        plugins: {
            legend: {
                display: true,
                labels: {
                    color: 'rgb(255, 255, 255)',
                    size: 100
                }
            }
        }
    }
});

//UPDATE THE CHART WITH USER INPUT
function updateChart(){
    ctx.data.datasets[0].data = [income.value, groceries.value, internet.value, hydro.value, rent.value];
    ctx.data.datasets[0].backgroundColor = [incomeColor.value, groceriesColor.value, internetColor.value, hydroColor.value, rentColor.value];
    ctx.update();
}

function calcCost(){
    // CONVERT DISTANCE FROM KM TO MILES
    const engine = document.getElementById('engine').value;
    const distance = document.getElementById('distance').value;
    const answer2 = document.getElementById('answer2');
    const answer3 = document.getElementById('answer3');
    const distanceMiles = ((distance) / 1.60934).toFixed(2);

    if(engine == "3.6L V6"){
        //GAS MILEAGE OF DODGE
        const gasMilegeDodge = 20; // 20 MPG
        //HOW MANY LITRES USED
        const gallons = (distanceMiles/gasMilegeDodge).toFixed(2);
        const litersDodge = ((gallons) * 3.78541).toFixed(2);
        //COST OF TRIP
        const costDodge = (litersDodge * 1.64).toFixed(2);
        answer2.innerHTML = `
                            <ul>
                                <li>Distance = <b>${distance}</b> km (${distanceMiles} Miles)</li>
                                <li>Engine is <b>${engine}</b></li>
                                <li>20 MPG / ${distanceMiles} Miles = ${gallons} Gal</li>
                                <li>${gallons} Gal * 3.78541L/Gal = ${litersDodge} L</li>
                                <li>Cost = $${costDodge} with current gas price at $1.64/L</li>
                            </ul>
                            `;
        answer3.innerHTML = `<h3>$${costDodge}</h3>`;
        return answer2.innerHTML;
        return answer3.innerHTML;
    }
    if(engine == "4.0L V6"){
        //GAS MILEAGE OF TOYOTA
        const gasMilageToyota = 18; // 18 MPG
        //HOW MANY LITRES USED
        const gallons = (distanceMiles/gasMilageToyota).toFixed(2);
        const litersToyota = ((gallons) * 3.78541).toFixed(2);
        //COST OF TRIP
        const costToyota = (litersToyota * 1.64).toFixed(2);
        answer2.innerHTML = `
                            <ul>
                                <li>Distance = <b>${distance}</b> km (${distanceMiles} Miles)</li>
                                <li>Engine is <b>${engine}</b></li>
                                <li>20 MPG / ${distanceMiles} Miles = ${gallons} Gal</li>
                                <li>${gallons} Gal * 3.78541L/Gal = ${litersToyota} L</li>
                                <li>Cost = $${costToyota} with current gas price at $1.64/L</li>
                            </ul>
                            `;
        answer3.innerHTML = `<h3>$${costToyota}</h3>`;
        return answer2.innerHTML;
        return answer3.innerHTML;
    }


}
