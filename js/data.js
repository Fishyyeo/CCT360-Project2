//The character counter function?
const inquirymessage = document.getElementById('Forminqtext');
const charcounter = document.getElementById('charCount');

inquirymessage.addEventListener('input', function() {
    let count = inquirymessage.value.length;
    charcounter.textContent = count;
});