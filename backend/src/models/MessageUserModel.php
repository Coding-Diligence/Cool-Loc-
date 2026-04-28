<?php

namespace App\Models;

use PDO;
use stdClass;

class MessageUserModel extends SqlConnect
{

  /**
   * Add a new message to a user
   * @param array $data
   * @return array|stdClass
   */
  public function add(array $data): array|stdClass
  {
    $query = "
        INSERT INTO message_user (message_id, user_id)
        VALUES (:message_id, :user_id)
      ";

    $req = $this->db->prepare($query);
    $req->execute($data);

    return $this->getLast();
  }

  /**
   * Get the last message
   * @return array|stdClass
   */
  public function getLast(): array|stdClass
  {
    $req = $this->db->prepare("SELECT * FROM message_user ORDER BY id DESC LIMIT 1");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Get all messages for a user
   * @param int $userId
   * @return false|array|stdClass
   */
  public function get(int $userId): false|array|stdClass
  {
    $req = $this->db->prepare("
        SELECT
            mu.id, mu.message_id, mu.seen_at,
            m.message, m.created_at, m.user_id author_id,
            u.first_name author_first_name, u.last_name author_last_name
        FROM message_user AS mu
        INNER JOIN message AS m
        ON mu.message_id = m.id
        INNER JOIN users AS u
        ON m.user_id = u.id
        WHERE mu.user_id = :user_id
      ");
    $req->execute([
      "user_id" => $userId
    ]);

    return $req->rowCount() > 0 ? $req->fetchAll(PDO::FETCH_ASSOC) : [];
  }

  /**
   * Update a message as seen
   * @param array $data
   * @return bool
   */
  public function update(array $data): bool
  {
    $req = $this->db->prepare("UPDATE message_user SET seen_at = NOW() WHERE message_id = :message_id AND user_id = :user_id");
    $req->execute([
      "message_id" => $data['message_id'],
      "user_id" => $data['user_id']
    ]);
    return $req->rowCount() > 0;
  }
}
