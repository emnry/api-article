const Article = require('./article-model');
const IDAOArticle = require('../idaoarticle');

class DaoArticleMongoose extends IDAOArticle {
    /**
     * Override explicitement dans la classe enfant
     */
    async insert(article){
        // Intancier l'objet
        const newArticle = new Article(article);
        // Save
        return await newArticle.save();

    }

    //all
    async selectAll(){
        return await Article.find();
    }
    //byid
    async selectById(id){
        return await Article.findOne({uid: id});
    }
    //delete
    async delete(uid){
        return await Article.findOneAndDelete(
            {uid: uid },
            {new: true, runValidators: true }
        );
    }
    //update
    async update(article){
        return await Article.findOneAndUpdate(
            { uid: article.uid },
            { title: article.title },
            { runValidators: true }
        );
    }
}
module.exports = DaoArticleMongoose;