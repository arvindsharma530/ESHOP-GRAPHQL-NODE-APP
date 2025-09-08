const express = require('express');
const mongoose = require('mongoose');
const {graphqlHTTP} = require('express-graphql');

const schema = require('./Schemas');
const isAuth = require('./moddleware/auth');

mongoose.connect('mongodb+srv://admin123:admin123@cluster0.pmxogqq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0').then(() => {console.log('Connected to MongoDB..'); })
.catch(err => console.error('Could not cnnect to MongoDb..', err));

const app = express();

app.use(isAuth)

app.use("/graphql", graphqlHTTP({
    schema,
    graphiql:true
}));


const PORT =5002;
app.listenerCount(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}/graphql`);
});

