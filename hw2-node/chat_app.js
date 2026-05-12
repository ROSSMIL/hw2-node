const EventEmitter = require("events");

const chatEmitter = new EventEmitter();

function sendMessage(username, message, emitter) {
  emitter.emit("message", username, message);
}

chatEmitter.on("message", (user, text) => {
  console.log(`${user}: ${text}`);
});

sendMessage("John", "Hello everyone!", chatEmitter);
sendMessage("Alice", "Hey John, how are you?", chatEmitter);
sendMessage("System", "User 'Bob' has joined the chat", chatEmitter);
sendMessage("John", "I am doing great, thanks!", chatEmitter);
