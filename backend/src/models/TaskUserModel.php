<?php

namespace App\Models;

use PDO;
use stdClass;

class TaskUserModel extends SqlConnect
{

  /**
   * Add a new task to a user
   *
   * @param array $data
   * @return array
   */
  public function add(array $data): array
  {
    if (!isset($data['task_id']) || !isset($data['user_id'])) return $this->returnBadRequest('All fields are required: task_id, user_id');
    if (!is_int($data['task_id']) || !is_int($data['user_id'])) return $this->returnBadRequest('All fields must be integers');

    $query = "
        INSERT INTO task_user (task_id, user_id)
        VALUES (:task_id, :user_id)
      ";

    $req = $this->db->prepare($query);
    $req->execute($data);

    return $this->getLast();
  }

  /**
   * Get the last task added
   *
   * @return array | stdClass
   */
  public function getLast(): array|stdClass
  {
    $req = $this->db->prepare("SELECT * FROM task_user ORDER BY id DESC LIMIT 1");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Delete a task from a user
   *
   * @param int $id
   * @return void
   */
  public function delete(int $id): void
  {
    $req = $this->db->prepare("DELETE FROM task_user WHERE id = :id");
    $req->execute(["id" => $id]);
  }

  public function update(array $data): bool
  {
    $queryTask = "
          UPDATE tasks
          SET is_finished = NOT is_finished
          WHERE id = :task_id
        ";

    $req = $this->db->prepare($queryTask);
    $req->execute([
      "task_id" => $data['task_id']
    ]);
    return true;
  }

  /**
   * Get all tasks from a user
   *
   * @param int $id
   * @return array
   */
  public function get(int $id): array
  {
    $req = $this->db->prepare("
        SELECT
          t.id task_id, t.title, t.description, t.priority, t.is_finished, t.category_id, t.start_date, t.end_date, t.created_at, 
          c.title category_name, 
          u.first_name, u.last_name, u.id user_id
        FROM tasks AS t
        LEFT JOIN categories AS c
        ON t.category_id = c.id
        INNER JOIN task_user AS tu
        ON t.id = tu.task_id
        INNER JOIN users AS u
        ON tu.user_id = u.id
        WHERE t.id IN (
            SELECT task_id 
            FROM task_user 
            WHERE user_id = :user_id
        ) AND t.colo_id = u.colo_id
     ");
    $req->execute([
      "user_id" => $id
    ]);

    $tasks = [];
    while ($row = $req->fetch(PDO::FETCH_ASSOC)) {
      $taskIndex = array_search($row['task_id'], array_column($tasks, 'task_id'));

      if ($taskIndex === false) {
        $task = [
          'task_id' => $row['task_id'],
          'title' => $row['title'],
          'description' => $row['description'],
          'priority' => $row['priority'],
          'is_finished' => $row['is_finished'],
          'category_id' => $row['category_id'],
          'start_date' => $row['start_date'],
          'end_date' => $row['end_date'],
          'created_at' => $row['created_at'],
          'category_name' => $row['category_name'],
          'members' => []
        ];

        $tasks[] = $task;
        $taskIndex = array_key_last($tasks);
      }

      $tasks[$taskIndex]['members'][] = [
        'first_name' => $row['first_name'],
        'last_name' => $row['last_name'],
        'user_id' => $row['user_id'],
      ];
    }

    return $tasks;
  }
}
