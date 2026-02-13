const IDAOArticle = require("../idaoarticle");

// Puisqu'il n'y a pas de base de données les données sont stockées en local
let DB_Articles = [
    { id: '1', title: 'article 1', desc: 'Description1', author: 'Auteur1', imgPath: 'https://dogtime.com/wp-content/uploads/sites/12/2011/01/GettyImages-653001154-e1691965000531.jpg' },
    { id: '2', title: 'article 2', desc: 'Description2', author: 'Auteur2', imgPath: 'https://dogtime.com/wp-content/uploads/sites/12/2011/01/GettyImages-653001154-e1691965000531.jpg' },
    { id: '3', title: 'article 3', desc: 'Description3', author: 'Auteur3', imgPath: 'https://dogtime.com/wp-content/uploads/sites/12/2011/01/GettyImages-653001154-e1691965000531.jpg' }
];

class DAOArticleMock extends IDAOArticle {

    /**
     * Override explicitement si la methode existe dans le parent
     */
    async insert(article) {
        DB_Articles.push(article);
        return article;
    }

    /**
     * Override explicitement si la methode existe dans le parent
     */

    //all
    async selectAll() {
        return DB_Articles;
    }

    //byid
    async selectById(id) {
        return DB_Articles.find(article => article.id === id);
    }

    //update
    async update(id, article) {
        const index = DB_Articles.findIndex(a => a.id === id);
        DB_Articles[index] = article;
        return article;
    }

    //delete
    async delete(id) {
        DB_Articles = DB_Articles.filter(article => article.id !== id);
        return true;
    }
}

module.exports = DAOArticleMock;