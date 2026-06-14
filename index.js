import express from 'express';
import { PORT, mongoDBURL } from "./config.js";
import mongoose from 'mongoose';
import { Book } from "./models/bookmodel.js";
import booksRoute from "./routes/booksRoute.js";
import cors from 'cors';

const app = express();


app.use(express.json());
app.use(cors());
//app.use(cors({
//  origin: 'http://localhost:3000', // Replace with your frontend URL
 // methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed HTTP methods
  //allowedHeaders: ['Content-Type'], // Allowed headers 
//}

//));

app.get("/", (request, response) => {
    console.log(request);
  return response.status(234).send ("Welcome to the MERN Bookstore!");
});


app.use('/books', booksRoute);

mongoose.connect(mongoDBURL)
.then(() => {
    console.log("APP Connected to MongoDB");
    app.listen(PORT, () => {
  console.log(`App is listening to port ${PORT}`);
});
})
.catch((error) => {
    console.log(error);
});