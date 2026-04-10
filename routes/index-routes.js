
const userRoutes = require('./user-routes');

const mainRoutes=(app)=>{
    app.use('/api/v1', userRoutes);
}

module.exports = mainRoutes;