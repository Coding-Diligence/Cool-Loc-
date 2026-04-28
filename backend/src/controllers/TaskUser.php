<?php

namespace App\Controllers;

use App\Models\TaskUserModel;
use stdClass;

class TaskUser extends Controller
{
  protected object $taskUser;

  public function __construct($param)
  {
    $this->taskUser = new TaskUserModel();

    parent::__construct($param);
  }

  /**
   * Add a new task to a user
   * @return array
   */
  public function postTaskUser(): array
  {
    header('HTTP/1.0 201 Created');
    return $this->taskUser->add($this->body);
  }

  /**
   * Delete all tasks
   * @return array
   */
  public function deleteTaskUser(): array
  {
    return $this->taskUser->delete(intval($this->params['id']));
  }

  /**
   * Update a task
   * @return array
   */
  public function putTaskUser(): array
  {
    return $this->taskUser->update($this->body);
  }

  /**
   * Get all tasks of a user
   * @return array|stdClass
   */
  public function getTaskUser(): array|stdClass
  {
    return $this->taskUser->get($this->params['id']);
  }
}
