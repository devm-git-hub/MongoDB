const mongoose = require('mongoose');

main()
.then(() => {
    console.log('Connected to MongoBD');
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');


}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
})

const User = mongoose.model('User', userSchema);
User.find({age: {$gt: 30}}).then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err);
})


// const user2 = new User({
//     name: "Anushka",
//     email: "email@anuska.com",
//     age: 40
// })
// //  user1.save();
//  user2.save().then((res) => {
//     console.log(res);
//  })
//  .catch((err) => {
//     console.log(err);
//  });    

// User.insertMany([
//     {
//         name: "Austin", email: "email@austin.com", age: 30
//     },
//     {
//         name: "Bonsh", email: "email@bonsh.com", age: 40
//     },
//     {
//         name: "Charlie", email: "email@charlie.com", age: 50
//     }
// ]).then((res) => {
//     console.log(res);
// })