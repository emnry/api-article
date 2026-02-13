const { DataTypes } = require('sequelize');
const sequelize = require('./database'); // ton instance Sequelize

const Article = sequelize.define('Article', {
    uid: {
        type: DataTypes.STRING,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false},
    desc: {
        type: DataTypes.STRING,
        allowNull: true},
    author: {
        type: DataTypes.STRING,
        allowNull: true},
    imgPath: {
        type: DataTypes.STRING,
        allowNull: true}
}, {
    tableName: 'articles'
});

module.exports = Article;