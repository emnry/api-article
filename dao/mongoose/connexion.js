module.exports = {
    connect_mongoose : () => {

        // ----------------------------------------------------------
        // * MongoDB
        // ----------------------------------------------------------

        const mongoose = require('mongoose');

        // Si connexion réussie
        mongoose.connection.once('open', () => {
            console.log(`Connecté(e) à la base de données MongoDB`);
        });

        // Si erreur bdd
        mongoose.connection.on('error', (err) => {
            console.log(`Erreur de la base données`);
        });

        // Enclencher à la connexion
        mongoose.connect(
            'mongodb://localhost:27017/db_demo')
            .then(() => console.log('Connexion à MongoDB réussie'))
            .catch(err => console.error(err));

    }
}