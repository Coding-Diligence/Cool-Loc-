<?php

namespace App\Models;

use PDO;
use Random\RandomException;
use stdClass;

class UserModel extends SqlConnect
{
  /**
   * Add a new user
   * @param array $data
   * @return array|stdClass
   * @throws RandomException
   */
  public function add(array $data): array|stdClass
  {
    $query = "
        INSERT INTO users (first_name, last_name, email, password, colo_id, token)
        VALUES (:first_name, :last_name, :email, :password, :colo_id, :token)
      ";

    $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);

    $data['token'] = bin2hex(random_bytes(20));

    $req = $this->db->prepare($query);
    $req->execute($data);

    if ($req->rowCount() === 0) {
      if ($req->errorInfo()[0] === "23000" && $req->errorInfo()[1] === 1062) {
        header("HTTP/1.1 409 Conflict");
        return [
          "code" => 409,
          "message" => "Email already exists"
        ];
      }
    }
    return $this->getLast();
  }

  /**
   * Get the last user
   * @return array|stdClass
   */
  public function getLast(): array|stdClass
  {
    $req = $this->db->prepare("SELECT * FROM users ORDER BY id DESC LIMIT 1");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Update a user
   * @param array $data
   * @return array|stdClass
   */
  public function update(array $data): array|stdClass
  {
    $query = "UPDATE users SET ";

    foreach ($data as $key => $value) {
      if ($key === "password") {
        $data['password'] = password_hash($value, PASSWORD_DEFAULT);
      } else if ($key === "token" || $key === "id") {
        continue;
      } else if ($key === "colo_id") {
        $query .= "in_colo_since = NOW(),";
      }
      $query .= "$key = :$key, ";
    }

    $query = substr($query, 0, -2); // remove the last comma and space
    $query .= " WHERE id = :id";

    $req = $this->db->prepare($query);
    $req->execute($data);

    return $this->get($data['id']);
  }

  /**
   * Get a user
   * @param int $id
   * @return array|stdClass
   */
  public function get(int $id): array|stdClass
  {
    $req = $this->db->prepare("SELECT u.id user_id, u.first_name, u.last_name, u.email, u.password, u.token, u.is_admin, u.colo_id, u.created_at, c.name, c.address, c.admin_id colo_admin_id
        FROM users AS u
        LEFT JOIN colo AS c ON u.colo_id = c.id
        WHERE u.id = :id;
      ");
    $req->execute(["id" => $id]);

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Delete a user
   * @param int $id
   * @return bool
   */
  public function delete(int $id): bool
  {
    $req = $this->db->prepare("DELETE FROM users WHERE id = :id");
    $req->execute([
      "id" => $id
    ]);
    return $req->rowCount() > 0;
  }

  /**
   * Get a user by email
   * @param string $email
   * @return array|stdClass
   */
  public function getByEmail(string $email): array|stdClass
  {
    $req = $this->db->prepare("SELECT id, first_name, last_name, email, password, token, is_admin, colo_id FROM users WHERE email = :email");
    $req->execute(["email" => $email]);

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Get a user by token
   * @param string $token
   * @return array|stdClass
   */
  public function getByToken(string $token): array|stdClass
  {
    $req = $this->db->prepare("
        SELECT u.id user_id, u.first_name, u.last_name, u.email, u.password, u.token, u.is_admin, u.colo_id, u.created_at, c.name, c.address, c.admin_id colo_admin_id
        FROM users AS u
        LEFT JOIN colo AS c ON u.colo_id = c.id
        WHERE u.token = :token;
      ");
    $req->execute([
      "token" => $token
    ]);

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Get all users
   * @param string $target
   * @return false|array|stdClass
   */
  public function getAll(string $target): false|array|stdClass
  {
    if ($target !== "all") {
      return $this->getAllByColo(intval($target));
    }

    $req = $this->db->prepare("SELECT u.id user_id, u.first_name, u.last_name, u.email, u.password, u.is_admin, u.colo_id, c.name, c.address, c.admin_id
        FROM users AS u
        LEFT JOIN colo AS c ON u.colo_id = c.id
      ");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetchAll(PDO::FETCH_ASSOC) : new stdClass();

  }

  /**
   * Get all users by colo
   * @param int $id
   * @return false|array|stdClass
   */
  public function getAllByColo(int $id): false|array|stdClass
  {
    $req = $this->db->prepare("
        SELECT 
            u.id, u.first_name, u.last_name, u.email, u.colo_id, u.created_at, u.in_colo_since, 
          COALESCE(COUNT(tu.task_id), 0) AS tasks_todo
        FROM users AS u
        LEFT JOIN task_user AS tu ON u.id = tu.user_id 
            AND tu.task_id IN (
                SELECT id
                FROM tasks
                WHERE colo_id = :colo_id AND is_finished = 0
            )
        WHERE u.colo_id = :colo_id
        GROUP BY u.id, u.first_name, u.last_name, u.email, u.colo_id, u.created_at, u.in_colo_since
        ORDER BY u.created_at DESC;
      ");
    $req->execute([
      "colo_id" => $id
    ]);

    return $req->rowCount() > 0 ? $req->fetchAll(PDO::FETCH_ASSOC) : new stdClass();
  }
}
