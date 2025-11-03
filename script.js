function changeColor() {
    const coolStuffSection = document.getElementById('coolstuff');
    
    // Check current background color and toggle between blue and pink
    if (coolStuffSection.style.backgroundColor === 'pink') {
        coolStuffSection.style.backgroundColor = 'blue';
    } else {
        coolStuffSection.style.backgroundColor = 'pink';
    }
}
