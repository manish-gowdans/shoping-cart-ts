//Main entry point
import 'reflect-metadata';
import {app} from './server';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>
{
    console.log(`Server is running at port: ${PORT}`)
});