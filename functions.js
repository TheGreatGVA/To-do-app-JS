const db = require('./db');

function gettasks() {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM tasks', [], (err, rows) => {
            if (err) {
                return reject(err);
            }
            resolve(rows);
        });
    });
}

function addTask(description) {
    return new Promise((resolve, reject) => {
        db.run('insert into tasks(task, completed) values(?, ?)', [description, 0], function(err) {
            if (err) {
                return reject(err);
            }
            resolve({ id: this.lastID });
        });
    });
}

async function deleteTask(id) {
    return new Promise((resolve, reject) => {
        db.run("DELETE FROM tasks WHERE id = ?", [id], function(err) {
            if (err) reject(err);
            else resolve();
        });
    });
}


function editTask(id, description, completed) {
    return new Promise((resolve, reject) => {
        db.run('UPDATE tasks SET task = ?, completed = ? WHERE id = ?', [description, completed, id], function(err) {
            if (err) {
                return reject(err);
            }
            resolve();
        });
    });
}


// functions.js (add or confirm this exists)
async function updateTaskStatus(id, completed) {
  return new Promise((resolve, reject) => {
    const completedInt = completed ? 1 : 0;
    db.run(
      "UPDATE tasks SET completed = ? WHERE id = ?",
      [completedInt, id],
      function (err) {
        if (err) {
          console.error("DB update error:", err);
          return reject(err);
        }
        resolve();
      }
    );
  });
}

module.exports = {
  gettasks,
  addTask,
  editTask,
  deleteTask,
  updateTaskStatus
};