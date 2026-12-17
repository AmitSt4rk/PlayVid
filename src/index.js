import dotenv from 'dotenv';
dotenv.config({
    path: './.env'
});

const { default: connectDB } = await import('./db/index.js');
const { default: app } = await import('./app.js');

connectDB()
.then(() => {
    app.on("Error", (err) => {
        console.log("Error: ", err);
        throw err;
    })
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is listening on PORT: ${process.env.PORT || 8000}`);
    })
})
.catch((err) => {
    console.log("MongoDb connection failed !!", err);
});