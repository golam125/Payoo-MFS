// Add money Button from show and hide
document.getElementById('show-add-money').addEventListener('click', function() {
    document.getElementById('add-money-card').classList.remove('hidden');
    document.getElementById('cashout-card').classList.add('hidden');
});

document.getElementById('show-cashout').addEventListener('click', function() {
    document.getElementById('cashout-card').classList.remove('hidden');
    document.getElementById('add-money-card').classList.add('hidden');
});


// Cash In

document.getElementById('btn-add-money').addEventListener('click', function(event) {
    event.preventDefault();
    const amount = document.getElementById('input-money').value;
    console.log('Adding money:', amount);

    const pin = document.getElementById('pin').value;
    if(pin === '1') {
        const totalBalanceElement = document.getElementById('total-balance');
        let balance = parseFloat(totalBalanceElement.innerText.replace(/,/g, '')) || 0;
        let addAmount = parseFloat(amount) || 0;
        let newBalance = balance + addAmount;
        totalBalanceElement.innerText = newBalance.toLocaleString();


    }

    else{
        alert('Incorrect PIN. Please try again.');
    }

});

// cash out

document.getElementById('btn-cashout').addEventListener('click', function(event) {
    event.preventDefault();
    const cashoutAmount = document.getElementById('cashout-amount').value;
    console.log('cashout amount', cashoutAmount);

    const Cpin = document.getElementById('pin').value;
    if(Cpin === '1') {
        const totalBalanceElement = document.getElementById('total-balance');
        let balance = parseFloat(totalBalanceElement.innerText.replace(/,/g, '')) || 0;
        let CashAmount = parseFloat(cashoutAmount) || 0;
        let NewBalance = balance - CashAmount;
        totalBalanceElement.innerText = NewBalance.toLocaleString();


    }

    else{
        alert('Incorrect PIN. Please try again.');
    }

});


// Logout button
document.getElementById('logout').addEventListener('click', function() {
    window.location.href = 'index.html';
});




