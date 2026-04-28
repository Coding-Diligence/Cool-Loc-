<?php

namespace App\Models;

use PDO;
use stdClass;

class ExpenseModel extends SqlConnect
{

  /**
   * Delete an expense
   * @param int $id
   * @return void
   */
  public function delete(int $id): void
  {
    $req = $this->db->prepare("DELETE FROM expenses WHERE id = :id");
    $req->execute(["id" => $id]);
  }

  /**
   * Update an expense
   * @param array $data
   * @return stdClass|array|false
   */
  public function update(array $data): stdClass|array|false
  {
    $query = "
        UPDATE expenses
        SET finished_at = NOW()
        WHERE user_id = :user_id AND group_expense_id = :group_expense_id
      ";

    $req = $this->db->prepare($query);
    $req->execute($data);

    $expenseData = $this->get("user", $data['user_id']);
    foreach ($expenseData as $key => $expense) {
      if ($expense['expense_id'] === $data['group_expense_id']) {
        return $expense;
      }
    }
    return new stdClass();
  }

  /**
   * Get an expense
   * @param string $scope
   * @param int|string $target
   * @return stdClass|array|false
   */
  public function get(string $scope, int|string $target): false|array|stdClass
  {
    if ($scope === "users") {
      $query = "
          SELECT ge.title, e.finished_at, e.amount user_amount, e.amount_paid user_amount_paid, ge.amount, e.user_id, ge.user_id admin_id, ge.limit_date, ge.id expense_id, ge.archived, u.first_name, u.last_name
          FROM expenses AS e
          LEFT JOIN group_expenses AS ge
          ON e.group_expense_id = ge.id
          INNER JOIN users AS u
          ON e.user_id = u.id
          WHERE e.group_expense_id = :group_expense_id AND ge.colo_id = u.colo_id
          ORDER BY ge.limit_date DESC
        ";

      $req = $this->db->prepare($query);
      $req->execute([
        "group_expense_id" => intval($target)
      ]);

      return $req->rowCount() > 0 ? $req->fetchAll(PDO::FETCH_ASSOC) : new stdClass();
    } else if ($scope === "user") {
      $query = "
          SELECT
            e.id, ge.title, e.finished_at, e.amount user_amount, e.amount_paid user_amount_paid, 
              ge.amount, ge.user_id admin_id, ge.limit_date, ge.id expense_id, ge.archived,
              au.first_name admin_first_name, au.last_name admin_last_name,
              u.first_name, u.last_name
          FROM `expenses` AS e
          INNER JOIN group_expenses AS ge
          ON ge.id = e.group_expense_id
          INNER JOIN users AS au
          ON au.id = ge.user_id
          INNER JOIN users AS u
          ON u.id = e.user_id
          WHERE e.user_id = :user_id AND ge.colo_id = u.colo_id
          ORDER BY ge.limit_date DESC;
        ";

      $req = $this->db->prepare($query);
      $req->execute([
        "user_id" => intval($target)
      ]);

      return $req->rowCount() > 0 ? $req->fetchAll(PDO::FETCH_ASSOC) : new stdClass();
    }
    return new stdClass();
  }

  /**
   * Get all expenses
   * @return stdClass|array|false
   */
  public function getAll(): false|array|stdClass
  {
    $req = $this->db->prepare("SELECT * FROM expenses");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetchAll(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Get last expense
   * @return stdClass|array|false
   */
  public function getLast(): false|array|stdClass
  {
    $req = $this->db->prepare("SELECT * FROM expenses ORDER BY id DESC LIMIT 1");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }
}
