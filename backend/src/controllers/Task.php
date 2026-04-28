<?php

namespace App\Controllers;

use App\Models\TaskModel;
use stdClass;

class Task extends Controller
{
  protected object $task;

  public function __construct($param)
  {
    $this->task = new TaskModel();

    parent::__construct($param);
  }

  /**
   * Add a new task
   * @return array
   */
  public function postTask(): array
  {
    $this->task->add($this->body);

    return $this->task->getLast();
  }

  /**
   * Update a task
   * @return array
   */
  public function putTask(): array
  {
    $this->task->update($this->body);
    return $this->task->get($this->body['id']);
  }

  /**
   * Delete a task
   * @return array
   */
  public function deleteTask(): array
  {
    return $this->task->delete(intval($this->params['id']));
  }

  /**
   * Get task by id
   * @return array|stdClass
   */
  public function getTask(): array|stdClass
  {
    return $this->task->get(intval($this->params['id']));
  }
}
