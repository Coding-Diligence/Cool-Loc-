<?php

namespace App\Models;

use PDO;
use stdClass;

class MessageModel extends SqlConnect
{

  /**
   * Add a new message
   * @param array $data
   * @return array|stdClass
   */
  public function add(array $data): array|stdClass
  {
    if (!isset($data['message']) || !isset($data['user_id'])) return $this->returnBadRequest('All fields are required: message, user_id');
    if (strlen($data['message']) > 150) return $this->returnBadRequest('Message is too long (max 150 characters)');

    $query = "
        INSERT INTO message (message, user_id, colo_id)
        VALUES (:message, :user_id, :colo_id)
      ";

    $req = $this->db->prepare($query);
    $req->execute([
      "message" => $data['message'],
      "user_id" => $data['user_id'],
      "colo_id" => $data['colo_id']
    ]);

    $messageInsert = $this->getLast();

    $userModel = new UserModel();
    $users = $userModel->getAllByColo($data['colo_id']);

    $messageUserModel = new MessageUserModel();
    foreach ($users as $user) {
      $messageUserModel->add([
        "message_id" => $messageInsert['id'],
        "user_id" => $user['id']
      ]);
    }

    return $messageInsert;
  }

  /**
   * Get last message
   * @return false|array|stdClass
   */
  public function getLast(): false|array|stdClass
  {
    $req = $this->db->prepare("SELECT * FROM message ORDER BY id DESC LIMIT 1");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Get a message
   * @param int $id
   * @return false|array|stdClass
   */
  public function get(int $id): false|array|stdClass
  {
    $req = $this->db->prepare("
        SELECT *
        FROM message
        WHERE id = :id
      ");
    $req->execute([
      "id" => $id
    ]);

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }
}
