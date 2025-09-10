const input = document.querySelector('.input')
const btn   = document.querySelector('.btn')
const gameTime = document.querySelector('.time')
const gameBox = document.querySelector('.game__box')
let score = 0
let time  = 0
let interval = 0

btn.addEventListener('click', () => {
    if(input.value > 4) {
        time = input.value
        input.value = ''
        gameBox.innerHTML = ''
        score = 0
        clearInterval(interval)
        startGame()
    }else {
        alert('Вы ввели меньше 5 секунд')
    }
})

gameBox.addEventListener('click', (event) => {
    if(event.target.classList.contains('ball')) {
        score++
        event.target.remove()
        createBall()
    }
})


function startGame() {
    btn.disabled = true
    gameTime.innerHTML = time
    interval = setInterval(() => decreaseTime(), 1000)
    createBall()
}

function decreaseTime() {
    if(time == 1) {
        gameTime.innerHTML = 0
        endGame()
    }else {
        gameTime.innerHTML = --time
    }
}

function endGame() {
    btn.disabled = false
    gameBox.innerHTML = `<h2 class="result">Вы набрали ${score}</h2>`
}

function createBall() {
    let ball = document.createElement('div')
    ball.classList.add('ball')
    
    let sizes = [20,30,40,50,60,70,80,90,100]
    let size = sizes[Math.floor(Math.random() * sizes.length)]
    
    ball.style.width = size + 'px'
    ball.style.height = size + 'px'

    let colors = ['red','white','green','yellow','blue']
    let color = colors[Math.floor(Math.random() * colors.length)]

    ball.style.background = color
    
    let { width, height } = gameBox.getBoundingClientRect()
    
    let leftValue = random(0,width - size)
    let topValue  = random(0, height - size)
    
    ball.style.left = leftValue + 'px'
    ball.style.top = topValue + 'px'
    
    
    gameBox.append(ball)
}

function random(min,max) {
    return Math.floor(Math.random() * (max + 1 - min ) + min)
}