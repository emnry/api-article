const Article = require('./article-model');
const IDAOArticle = require('../idaoarticle'); //

class DaoArticleSequelize extends IDAOArticle {
    /**
     * Crée un nouvel article
     */
    async insert(article) {
        return await Article.create(article);}

    //all
    async selectAll() {
        return await Article.findAll();}

    //byid
    async selectById(uid) {
        return await Article.findOne({ where: { uid } });}

    //update
    async update(article) {

        const [rows] = await Article.update(
            {
                title: article.title,
                desc: article.desc,
                author: article.author,
                imgPath: article.imgPath},
            {
                where: { uid: article.uid }});

        if (rows === 0) return null;

        const newarticle = await Article.findOne({ where: { uid: article.uid } });
        // retour du nouvel article mis a jour
        return newarticle;
    }

    //delete
    async delete(uid) {
        const article = await Article.findOne({ where: { uid } });

        // Si non trouvé
        if (!article) return null;

        //Delete
        await article.destroy();
        return article;
    }
}

module.exports = DaoArticleSequelize;