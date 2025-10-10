import Pool from "./pool.js";

export async function getAllMessages() {
  const { rows } = await Pool.query(
    "SELECT id, username AS user, text, added FROM messages"
  );
  return rows;
}

export async function insertMessage(user, message) {
  await Pool.query("INSERT INTO messages (username, text) VALUES ($1, $2)", [
    user,
    message,
  ]);
}

export async function searchMessageByID(id) {
  const result = await Pool.query(
    "SELECT username AS user, text, added FROM messages WHERE id = $1",
    [id]
  );

  return result.rows;
}
