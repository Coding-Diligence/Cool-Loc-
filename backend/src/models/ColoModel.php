<?php

namespace App\Models;

use PDO;
use stdClass;

class ColoModel extends SqlConnect
{

  /**
   * Add a new colo
   * @param array $data
   * @return array|stdClass
   */
  public function add(array $data): array|stdClass
  {
    if (!isset($data['name']) || $data['name'] === "") return $this->returnBadRequest('Name is required');
    if (strlen($data['name']) > 100) return $this->returnBadRequest('Name is too long (max 100 characters)');

    $query = "
        INSERT INTO colo (name, admin_id)
        VALUES (:name, :admin_id)
      ";

    $req = $this->db->prepare($query);
    $req->execute($data);

    $userQuery = "
        UPDATE users
        SET colo_id = :colo_id, in_colo_since = NOW()
        WHERE id = :admin_id
        ";

    $req = $this->db->prepare($userQuery);
    $req->execute([
      "colo_id" => $this->getLast()['id'],
      "admin_id" => $data['admin_id']
    ]);

    return $this->getLast();
  }

  /**
   * Get last colo
   * @return false|array|stdClass
   */
  public function getLast(): false|array|stdClass
  {
    $req = $this->db->prepare("SELECT * FROM colo ORDER BY id DESC LIMIT 1");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Delete a colo
   * @param int $id
   * @return bool
   */
  public function delete(int $id): bool
  {
    $req = $this->db->prepare("DELETE FROM colo WHERE id = :id");
    $req->execute([
      "id" => $id
    ]);
    return $req->rowCount() > 0;
  }

  /**
   * Get a colo
   * @param int $id
   * @return false|array|stdClass
   */
  public function get(int $id): false|array|stdClass
  {
    $req = $this->db->prepare("SELECT * FROM colo WHERE id = :id");
    $req->execute(["id" => $id]);

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Leave a colo
   * @param string $token
   * @return bool
   */
  public function leave(string $token): bool
  {
    $req = $this->db->prepare("UPDATE users SET colo_id = NULL WHERE token = :token");
    $req->execute(
      ["token" => $token]
    );
    return $req->rowCount() > 0;
  }
}
