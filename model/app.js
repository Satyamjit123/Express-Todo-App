const mongoose = require("mongoose");
const initData = require("../init/Data");
const TodoData = require("../init/TodoData");

mongourl = "mongodb://127.0.0.1:27017/TodoTask";

main()
.then(()=>{
    console.log("connected to db")
})
.catch((err)=>{
    console.log("Error")
})

async function main() {
    await mongoose.connect(mongourl)
 };
// const mongoose = require("mongoose");
// const initData = require("../init/Data");
// const TodoData = require("../init/TodoData");

// const mongourl = "mongodb://127.0.0.1:27017/TodoTask";

// async function main() {
//     try {
//         await mongoose.connect(mongourl, {
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//         });
//         console.log("Connected to DB");
        
//         // You can now use initData or TodoData
//         // Example: await TodoData.insertMany([{...}]);

//     } catch (err) {
//         console.error("Connection error:", err);
//     }
// }

// main();
