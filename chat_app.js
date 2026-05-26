const EventEmitter = require("events");

const chat = new EventEmitter();

function sendMessage(username, message, emitter) {
  emitter.emit("message", username, message);
}

chat.on("message", (username, message) => {
  console.log(`${username}: ${message}`);
});

sendMessage("Alice", "Hello everyone!", chat);

sendMessage("Ivan", "Hi Alice!", chat);

sendMessage("Alex", "How are you?", chat);

sendMessage("Alice", "I'm fine!", chat);