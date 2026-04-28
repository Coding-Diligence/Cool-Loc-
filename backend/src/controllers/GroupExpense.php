<?php

namespace App\Controllers;

use App\Models\GroupExpenseModel;
use stdClass;

class GroupExpense extends Controller
{
  protected object $expense;

  public function __construct($param)
  {
    $this->expense = new GroupExpenseModel();

    parent::__construct($param);
  }

  /**
   * Add a new group expense
   * @return array
   */
  public function postGroupExpense(): array
  {
    header('HTTP/1.0 201 Created');
    return $this->expense->add($this->body);
  }

  /**
   * Delete a group expense
   * @return array
   */
  public function deleteGroupExpense(): array
  {
    return $this->expense->archive(intval($this->params['id']));
  }

  /**
   * Get a group expense
   * @return array|stdClass
   */
  public function getGroupExpense(): array|stdClass
  {
    return $this->expense->get(intval($this->params['id']));
  }
}
