// script.js
console.log("Anime Fans List loaded");

document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', (e) => {
        console.log(`Button clicked: ${e.target.innerText}`);
    });
});
