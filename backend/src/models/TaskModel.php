<?php

namespace App\Models;

use PDO;
use stdClass;

class TaskModel extends SqlConnect
{
  /**
   * Add a new task
   * @param array $data
   * @return array|stdClass
   */
  public function add(array $data): array|stdClass
  {
    if (
      !isset($data['title']) || !isset($data['description']) ||
      !isset($data['priority']) || !isset($data['category_id']) ||
      !isset($data['start_date']) || !isset($data['end_date']) ||
      !isset($data['participants'])
    ) return $this->returnBadRequest('All fields are required: title, description, priority, category_id, start_date, end_date, participants');
    if (strlen($data['title']) > 100) return $this->returnBadRequest('Title is too long (max 100 characters)');
    if (strlen($data['description']) > 255) return $this->returnBadRequest('Description is too long (max 255 characters)');

    $query = "
        INSERT INTO tasks (title, description, priority, category_id, colo_id, start_date, end_date)
        VALUES (:title, :description, :priority, :category_id, :colo_id, :start_date, :end_date)
      ";

    $req = $this->db->prepare($query);
    $req->execute([
      "title" => $data['title'],
      "description" => $data['description'],
      "priority" => $data['priority'],
      "category_id" => $data['category_id'],
      "colo_id" => $data['colo_id'],
      "start_date" => $data['start_date'],
      "end_date" => $data['end_date']
    ]);

    $task_id = $this->getLast()['id'];

    $queryTaskUser = "
      INSERT INTO task_user (task_id, user_id)
      VALUES (:task_id, :user_id)
    ";

    foreach ($data['participants'] as $userId) {
      $req = $this->db->prepare($queryTaskUser);
      $req->execute([
        "task_id" => $task_id,
        "user_id" => $userId
      ]);
    }

    return $this->getLast();
  }

  /**
   * Get the last task
   * @return array|stdClass
   */
  public function getLast(): array|stdClass
  {
    $req = $this->db->prepare("SELECT * FROM tasks ORDER BY id DESC LIMIT 1");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Update a task
   * @param array $data
   * @return array
   */
  public function update(array $data): array
  {
    $query = "UPDATE tasks SET ";

    foreach ($data as $key => $value) {
      if ($key === "title") {
        if (strlen($value) > 100) return $this->returnBadRequest('Title is too long (max 100 characters)');
      }
      if ($key === "description") {
        if (strlen($value) > 255) return $this->returnBadRequest('Description is too long (max 255 characters)');
      }
      $query .= "$key = :$key, ";
    }

    $query = substr($query, 0, -2);
    $query .= " WHERE id = :id";

    $req = $this->db->prepare($query);
    $req->execute($data);

    return $this->get($data['id']);
  }

  /**
   * Get a task
   * @param int $task_id
   * @return array
   */
  public function get(int $task_id): array
  {
    $query = "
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
      WHERE t.id = :task_id AND t.colo_id = u.colo_id
    ";

    $req = $this->db->prepare($query);
    $req->execute([
      "task_id" => $task_id
    ]);

    $taskData = [];
    while ($row = $req->fetch(PDO::FETCH_ASSOC)) {
      $taskIndex = array_search($row['task_id'], array_column($taskData, 'task_id'));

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

        $taskData[] = $task;
        $taskIndex = array_key_last($taskData);
      }

      $taskData[$taskIndex]['members'][] = [
        'first_name' => $row['first_name'],
        'last_name' => $row['last_name'],
        'user_id' => $row['user_id'],
      ];
    }

    return $taskData[0];
  }

  /**
   * Delete a task
   * @param int $id
   * @return void
   */
  public function delete(int $id): void
  {
    $req = $this->db->prepare("DELETE FROM tasks WHERE id = :id");
    $req->execute([
      "id" => $id
    ]);
  }

  /**
   * Get all tasks
   * @param int $coloId
   * @return false|array
   */
  public function getAll(int $coloId): false|array
  {
    $req = $this->db->prepare("
        SELECT t.id task_id, t.title, t.description, t.priority, t.is_finished, t.category_id, t.start_date, t.end_date, t.created_at, c.title category_name
        FROM tasks AS t
        LEFT JOIN categories AS c
        ON t.category_id = c.id
        WHERE t.colo_id = :colo_id
      ");
    $req->execute([
      "colo_id" => $coloId
    ]);

    return $req->rowCount() > 0 ? $req->fetchAll(PDO::FETCH_ASSOC) : [];
  }
}
