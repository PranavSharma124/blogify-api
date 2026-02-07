const helloWorld = require('../controllers/server.controllers');

const routes= (app)=>{
    app.route('/').get(helloWorld);
}

module.exports = routes;