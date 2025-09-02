document.getElementById('btn-login').addEventListener('click', function(event) {
    event.preventDefault();
    

    const phoneNumber = document.getElementById('phone-number').value;
    
    const pin = document.getElementById('pin').value;

    const alertBox = document.getElementById('login-alert');

    if (phoneNumber=== '1' && pin === '1') {
        console.log('Login successful');
        window.location.href = 'home.html';
    }
    else {
        alert('Incorrect PIN. Please try again.');
        
    }
})