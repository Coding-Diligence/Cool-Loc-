<?php

namespace App\Models;

use PDO;
use stdClass;

class InvitationModel extends SqlConnect
{

  /**
   * Add a new invitation
   * @param array $data
   * @return array|stdClass
   */
  public function add(array $data): array|stdClass
  {
    if (!isset($data['user_id']) || !isset($data['invited_by']) || !isset($data['colo_id'])) return $this->returnBadRequest('All fields are required: user_id, invited_by, colo_id');
    if (!is_int($data['user_id']) || !is_int($data['invited_by']) || !is_int($data['colo_id'])) return $this->returnBadRequest('All fields must be integers');

    $userModel = new UserModel();
    $user = $userModel->get($data['user_id']);
    $invited = (array)$this->get($data['user_id']);

    if (empty($user)) return $this->returnBadRequest('Utilisateur non trouvé');
    if (!empty($invited)) return $this->returnBadRequest('Utilisateur déjà invité');
    if ($user['colo_id'] === $data['colo_id']) return $this->returnBadRequest('Utilisateur déjà membre de cette colocation');

    $query = "
        INSERT INTO invitations (user_id, invited_by, colo_id)
        VALUES (:user_id, :invited_by, :colo_id)
      ";

    $req = $this->db->prepare($query);
    $req->execute($data);

    return $this->getLast();
  }

  /**
   * Get an invitation
   * @param int $userId
   * @return array|stdClass
   */
  public function get(int $userId): array|stdClass
  {
    $req = $this->db->prepare("
        SELECT i.id, i.user_id, i.invited_by, i.colo_id, u.first_name, u.last_name, c.name AS colo_name
        FROM invitations AS i
        INNER JOIN users AS u
        ON i.invited_by = u.id
        INNER JOIN colo AS c
        ON i.colo_id = c.id
        WHERE user_id = :user_id
      ");
    $req->execute([
      "user_id" => $userId
    ]);

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Get last invitation
   * @return array|stdClass
   */
  public function getLast(): array|stdClass
  {
    $req = $this->db->prepare("SELECT * FROM invitations ORDER BY id DESC LIMIT 1");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Delete an invitation
   * @param int $user_id
   * @return void
   */
  public function delete(int $user_id): void
  {
    $req = $this->db->prepare("DELETE FROM invitations WHERE user_id = :user_id");
    $req->execute([
      "user_id" => $user_id
    ]);
  }
}
