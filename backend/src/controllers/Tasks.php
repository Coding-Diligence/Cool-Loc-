<?php

namespace App\Controllers;

use App\Models\TaskModel;
use stdClass;

class Tasks extends Controller
{
  protected object $task;

  public function __construct($param)
  {
    $this->task = new TaskModel();

    parent::__construct($param);
  }

  /**
   * Get all tasks
   * @return array|stdClass
   */
  public function getTasks(): array|stdClass
  {
    return $this->task->getAll($this->params['colo_id']);
  }
}
