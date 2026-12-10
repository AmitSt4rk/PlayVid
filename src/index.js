import dotenv from 'dotenv';
dotenv.config({
    path: './.env'
});

import connectDB from './db/index.js';
import app from './app.js';

connectDB()
.then(() => {
    app.on("Error", (err) => {
        console.log("Error: ", err);
        throw err;
    })
    app.listen(process.env.PORT || 5000, () => {
        console.log(`Server is listening on PORT: ${process.env.PORT || 5000}`);
    })
})
.catch((err) => {
    console.log("MongoDb connection failed !!", err);
});