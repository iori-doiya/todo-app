var express = require('express');
var router = express.Router();
var db = require('../database/todoDatabase');

// 一覧表示
router.get('/', async function(req, res) {
    const tasks = await db.getAllTasks();
    res.render('todo', { tasks: tasks });
});

// 追加
router.post('/add', async function(req, res) {
    const { title, content } = req.body;
    await db.addTask(title, content);
    res.redirect('/todo');
});

// 削除
router.post('/delete/:id', async function(req, res) {
    const id = req.params.id;
    await db.deleteTask(id);
    res.redirect('/todo');
});

module.exports = router;
