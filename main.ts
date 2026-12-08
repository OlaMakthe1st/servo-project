input.onButtonPressed(Button.A, function () {
    kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo1, 0)
    basic.pause(750)
    kitronik_simple_servo.setServoNeutral(kitronik_simple_servo.ServoChoice.servo1)
})
input.onButtonPressed(Button.B, function () {
    kitronik_simple_servo.setServoAngle(kitronik_simple_servo.ServoChoice.servo1, 180)
    basic.pause(750)
    kitronik_simple_servo.setServoNeutral(kitronik_simple_servo.ServoChoice.servo1)
})
kitronik_simple_servo.setServoNeutral(kitronik_simple_servo.ServoChoice.servo1)
