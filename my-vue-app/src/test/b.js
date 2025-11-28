import { test } from './test'
test.a = '张三';


// function getMessage(msg, result, fn) {
//     fn('fn')
// }

// getMessage('123', 'res', function(arg) {
//     console.log("arg", arg);
// })

class Message {
    static _getMessage(msg) {
        console.log("msg", msg);
    }
    static _getMessage(msg, status) {
        console.log("msg", msg);
        console.log("status", status);
    }

    getMessage() {
        Message._getMessage('一个参数')
        Message._getMessage('两个参数', 1)
    }
}

const message = new Message()
message.getMessage()

Message._getMessage('外部调用')