let logging = 0
input.onButtonPressed(Button.A, function () {
    logging = 0
})
loops.everyInterval(500, function () {
    music.changeTempoBy(20)
})
