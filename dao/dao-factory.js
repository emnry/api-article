module.exports = {

    /**
     * Retourne un IDAOGame
     */
    getDAOArticle : () => {
        // En amont on aura une config qui permet de savoir le quel on active
        // MODE : SEQUELIZE
        if (process.env.BDD_MODE === "sequelize") {
            const DAOArticleSequelize = require("./sequelize/daoArticle-sequelize");
            return new DAOArticleSequelize();
        }
        // MODE : Mongoose
        else if (process.env.BDD_MODE === "mongodb") {
            const DAOArticleMongoose = require("./mongoose/daoArticle-mongoose");
            return new DAOArticleMongoose();
        }
        // MODE : Mongoose
        else if (process.env.BDD_MODE === "mock") {
            const DAOArticleMock = require("./mock/daoArticle-mock");
            return new DAOArticleMock();
        }
    }
}