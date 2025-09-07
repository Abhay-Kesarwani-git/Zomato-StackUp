// Started a Server 
require('dotenv').config();
const app = require('./src/app');
const ConnectDB = require('./src/db/db');

ConnectDB();

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`App is running on PORT ${PORT}`);
});


