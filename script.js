const button = document.getElementById('click-button');

button.addEventListener('click', () => {
    alert('Button was clicked! Click OK to see a fun fact about boba.');
    button.textContent = 'Bubble tea was invented in Taiwan, and the "bubble" part of its name refers to the froth you get from shaking it.';
});
