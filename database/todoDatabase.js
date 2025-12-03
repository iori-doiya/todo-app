const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database/todo.db');

// 初回だけ実行される（tasks テーブルが無ければ作成）
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            content TEXT NOT NULL
        )
    `);
});

module.exports = {
    getAllTasks() {
        return new Promise((resolve, reject) => {
            db.all("SELECT * FROM tasks", (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    },

    addTask(title, content) {
        return new Promise((resolve, reject) => {
            db.run(
                "INSERT INTO tasks (title, content) VALUES (?, ?)",
                [title, content],
                function (err) {
                    if (err) reject(err);
                    else resolve(this.lastID);
                }
            );
        });
    },

    deleteTask(id) {
        return new Promise((resolve, reject) => {
            db.run(
                "DELETE FROM tasks WHERE id = ?",
                [id],
                function (err) {
                    if (err) reject(err);
                    else resolve();
                }
            );
        });
    }
};
