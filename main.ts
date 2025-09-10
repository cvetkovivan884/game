let count = 0
input.onGesture(Gesture.Shake, function () {
    for (let index = 0; index < 5; index++) {
        basic.clearScreen()
        basic.pause(500)
        count = randint(0, 2)
        if (count == 0) {
            basic.showLeds(`
                # # # # #
                # . . . #
                # . . . #
                # . . . #
                # # # # #
                `)
        } else if (count == 1) {
            basic.showLeds(`
                . . . . .
                . # # # .
                . # # # .
                . # # # .
                . . . . .
                `)
        } else if (count == 2) {
            basic.showLeds(`
                . . . . .
                # # . # #
                # # . # #
                . . . . .
                . . . . .
                `)
        } else if (count == 3) {
            basic.showLeds(`
                . . . # #
                . # # # #
                . # # # .
                # # # # .
                # # . . .
                `)
        }
    }
})
