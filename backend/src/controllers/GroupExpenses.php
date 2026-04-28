<?php

namespace App\Controllers;

use App\Models\ExpenseModel;
use stdClass;

class GroupExpenses extends Controller
{
  protected object $expenses;

  public function __construct($param)
  {
    $this->expenses = new ExpenseModel();

    parent::__construct($param);
  }

  /**
   * Get all expenses
   * @return array|stdClass
   */
  public function getAll(): array|stdClass
  {
    return $this->expenses->getAll();
  }
}
