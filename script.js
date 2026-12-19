const cursor = document.querySelector('.cursor')

// move

document.addEventListener('mousemove', (e) => {

    cursor.style.top = `${e.clientY}px`
    cursor.style.left = `${e.clientX}px`

})

// click

document.addEventListener('click', () => {
    cursor.style.height = "25px"
    cursor.style.width = "25px"

    setTimeout(() => {
        cursor.style.height = "35px"
        cursor.style.width = "35px"
    }, 150);

})