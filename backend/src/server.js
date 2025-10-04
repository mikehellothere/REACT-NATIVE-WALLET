import express from 'express';
import dotenv from 'dotenv';
import { initDB } from './config/db.js';
import transactionsRoute from './routes/transactionsRoute.js';



dotenv.config();



const app = express();

//middleware
app.use(express.json());
//custom middleware when app is used, this will run on every request, important for authentication later on
app.use((req, res, next) => {
    console.log("A successful request has been received, the method is", req.method);
    next();
});


const PORT = process.env.PORT || 5001;



app.get('/health', (req, res) => {
    res.send('SHIIIEET ITS WORKING! displayed on the localhost:PORT home screen');
});

// routes 
app.use('/api/transactions', transactionsRoute);




console.log('Starting server on port:', process.env.PORT);

initDB().then(() => {
    app.listen(5001, () => {
        console.log('Server is running on PORT:', process.env.PORT);
    });
});
