const {v4: uuidv4} = require('uuid');
const DAOFactory = require('../dao/dao-factory');
const {makeService} = require("./service-helper");


module.exports = {
    // Un fonction du metier
    create: async (article) => {

        // L'objet jeu a insérer
        const generatedId = uuidv4();
        article = {...article, uid: generatedId};
        const monNewArticle = await DAOFactory.getDAOArticle().insert(article);

        // logger.info(`Code: 200 | Message: Jeu crée avec succès`);
        // return { code: "200", message: "Jeu crée avec succès", data: monNewGame };
        return makeService("200", "Article crée avec succès", monNewArticle);
    },

    //all
    getAll: async () => {
        const toutMesArticles = await DAOFactory.getDAOArticle().selectAll();
        return toutMesArticles;
    },

    //byid
    getById: async (uid) => {
        const article = await DAOFactory.getDAOArticle().selectById(uid);

        if (article == null) {
            return makeService("404", "Article non trouvé ", null);
        }
        return makeService("200", "Article trouvé ", article);
    },

    //update
    update: async (uid, article) => {
        const dao = DAOFactory.getDAOArticle();
        const updatedArticle = await dao.update(uid, article);

        if (!updatedArticle) {
            return makeService("404", "Impossible de modifier : article introuvable", null);
        }
        return makeService("200", "L'article a été mis à jour avec succès", updatedArticle);
    },

    //delete
    delete: async (uid) => {
        const deletedArticle = await DAOFactory.getDAOArticle().delete(uid);
        if (deletedArticle == null) {
            return makeService("404", "Article non trouvé ", null);
        }

        return makeService("200", "Article supprimé ", deletedArticle);
    }
}