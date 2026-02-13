const express = require("express");
const router = express.Router();
const ArticleService = require('../services/article-service');

router.get("/articles", async (request, response) => {
    const unObjet = await ArticleService.getAll();
    return response.json({code: "200", message: "Listes de tout les articles", data: unObjet});
});

router.post("/articles", async (request, response) => {
    const data = request.body;

    const servicesResponse = await ArticleService.create(data);
    return response.json(servicesResponse);
});

router.delete("/articles/:uid", async (request, response) => {
    const uid = request.params.uid;
    const servicesResponse = await ArticleService.delete(uid);
    return response.json(servicesResponse);
});

router.get("/articles/:uid", async (request, response) => {
    const uid = request.params.uid;
    const servicesResponse = await ArticleService.getById(uid);
    return response.json(servicesResponse);
})

router.put("/articles/:uid", async (request, response) => {
    const uid = request.params.uid;
    const data = request.body;
    const servicesResponse = await ArticleService.update(uid,data);
    return response.json(servicesResponse);
})
module.exports = router;