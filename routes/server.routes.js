const helloWorld = require('../controllers/server.controllers');
const express = require('express');
const router = express.Router();
const postController = require('../controllers/server.controllers.js');

const routes= (app)=>{
    app.route('/').get(helloWorld);
}


router.get('/', postController.getAllPosts);

module.exports = router;

module.exports = routes;