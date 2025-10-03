const app = require('./src/app');
const config = require('./src/config/config');

app.listen(config.port, () => {
    console.log(`Server is running in ${config.env} mode on http://localhost:${config.port}`);
});