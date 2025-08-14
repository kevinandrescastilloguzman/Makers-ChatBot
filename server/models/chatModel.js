const db = require('../db/db');

const saveChat = async (question, answer) => {
  await db.query(
    'INSERT INTO chats (question, answer, created_at) VALUES ($1, $2, NOW())',
    [question, answer]
  );
};

module.exports = { saveChat };

