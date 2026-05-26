const Article = require('../models/articles');

exports.getAllArticles = (req, res) => {
    res.json(Article.getAllArticles());
};

exports.getArticleById = (req, res) => {
    const article = Article.getArticle(parseInt(req.params.id));
    if (article) {
        return res.json(article);
    }
    return res.status(404).json({ error: 'Article not found' });
};

exports.createArticle = (req, res) => {
    const { title, content } = req.body;
    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content required' });
    }
    const newArticle = Article.createArticle(title, content);
    res.status(201).location(`/api/articles/${newArticle.id}`).end();
};

exports.updateArticle = (req, res) => {
    const id = parseInt(req.params.id);
    const { title, content } = req.body;
    
    const updatedArticle = Article.updateArticle(id, title, content);
    if (updatedArticle) {
        return res.json(updatedArticle);
    }
    return res.status(404).json({ error: 'Article not found' });
};

exports.deleteArticle = (req, res) => {
    const id = parseInt(req.params.id);
    const isDeleted = Article.deleteArticle(id);
    
    if (isDeleted) {
        return res.json({ message: 'Article deleted successfully' });
    }
    return res.status(404).json({ error: 'Article not found' });
};