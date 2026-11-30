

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
