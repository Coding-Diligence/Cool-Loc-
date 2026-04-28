<?php

namespace App\Models;

use PDO;
use stdClass;

class GroupExpenseModel extends SqlConnect
{

  /**
   * Add a new group expense
   * @param array $data
   * @return array|stdClass
   */
  public function add(array $data): array|stdClass
  {
    if (
      !isset($data['title']) || $data['title'] === "" || !isset($data['amount']) ||
      !isset($data['distribution']) || $data['distribution'] === "" || !isset($data['colo_id']) ||
      !isset($data['limit_date']) || !isset($data['user_id'])
    ) return $this->returnBadRequest('All fields are required: title, amount, distribution, colo_id, limit_date, user_id');

    if (strlen($data['title']) > 100) return $this->returnBadRequest('Title is too long (max 100 characters)');
    if (strlen($data['distribution']) > 30) return $this->returnBadRequest('Distribution is too long (max 30 characters)');

    $query = "
        INSERT INTO group_expenses (title, amount, distribution, colo_id, limit_date, user_id)
        VALUES (:title, :amount, :distribution, :colo_id, :limit_date, :user_id)
      ";

    $req = $this->db->prepare($query);
    $req->execute([
      "title" => $data['title'],
      "amount" => $data['amount'],
      "distribution" => $data['distribution'],
      "colo_id" => $data['colo_id'],
      "limit_date" => $data['limit_date'],
      "user_id" => $data['user_id']
    ]);

    $expenseId = $this->getLast()['id'];

    $userModel = new UserModel();
    if ($data['distribution'] === 'all') {
      $users = $userModel->getAllByColo($data['colo_id']);
      $amount = $data['amount'] / count($users);

      foreach ($users as $user) {
        $query = "
            INSERT INTO expenses (user_id, group_expense_id, amount)
            VALUES (:user_id, :group_expense_id, :amount)
          ";

        $req = $this->db->prepare($query);
        $req->execute([
          "user_id" => $user['id'],
          "group_expense_id" => $expenseId,
          "amount" => $amount
        ]);
      }
    } else {
      $amount = $data['amount'] / count($data['participants']);
      foreach ($data['participants'] as $user) {
        $query = "
            INSERT INTO expenses (user_id, group_expense_id, amount)
            VALUES (:user_id, :group_expense_id, :amount)
          ";

        $req = $this->db->prepare($query);
        $req->execute([
          "user_id" => $user,
          "group_expense_id" => $expenseId,
          "amount" => $amount
        ]);
      }
    }
    return $this->getLast();
  }

  /**
   * Delete a group expense
   * @param int $id
   * @return void
   */
  public function delete(int $id): void
  {
    $req = $this->db->prepare("DELETE FROM group_expenses WHERE id = :id");
    $req->execute(["id" => $id]);
  }

  /**
   * Get group expenses
   * @param int $id
   * @return array|stdClass
   */
  public function get(int $id): array|stdClass
  {
    $req = $this->db->prepare("
        SELECT *
        FROM group_expenses
        WHERE id = :id
      ");
    $req->execute(["id" => $id]);

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Archive a group expense
   * @param int $id
   * @return void
   */
  public function archive(int $id): void
  {
    $req = $this->db->prepare("
        UPDATE group_expenses
        SET archived = 1
        WHERE id = :id
      ");
    $req->execute([
      "id" => $id
    ]);
  }

  /**
   * Get last group expense
   * @return void
   */
  public function getLast()
  {
    $req = $this->db->prepare("SELECT * FROM group_expenses ORDER BY id DESC LIMIT 1");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }
}
