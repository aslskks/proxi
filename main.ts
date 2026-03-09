input.onButtonPressed(Button.A, function () {
    if (current == 1 && diceded == 0) {
        current = 2
        basic.showNumber(2)
    } else {
        current = 1
        basic.showNumber(1)
    }
})
input.onButtonPressed(Button.AB, function () {
    diceded = 1
})
radio.onReceivedString(function (receivedString) {
    if (current == 2 && diceded == 1) {
        signal = radio.receivedPacket(RadioPacketProperty.SignalStrength)
        led.plotBarGraph(
        Math.map(signal, -128, -42, 0, 9),
        9
        )
    }
})
input.onButtonPressed(Button.B, function () {
    if (current == 1 && diceded == 0) {
        current = 2
        basic.showNumber(2)
    } else {
        current = 1
        basic.showNumber(1)
    }
})
let signal = 0
let diceded = 0
let current = 0
radio.setGroup(1)
radio.setTransmitPower(1)
basic.showNumber(1)
current = 1
basic.forever(function () {
    if (diceded == 1 && current == 1) {
        radio.sendString("1")
        basic.pause(100)
    }
})
