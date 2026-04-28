<?php

namespace App\Controllers;

use App\Models\ExpenseModel;
use stdClass;

class Expense extends Controller
{
  protected object $expenseUser;

  public function __construct($param)
  {
    $this->expenseUser = new ExpenseModel();

    parent::__construct($param);
  }

  /**
   * Delete an expense of a user
   * @return array
   */
  public function deleteExpense(): array
  {
    return $this->expenseUser->delete(intval($this->params['id']));
  }

  /**
   * Update an expense of a user
   * @return array
   */
  public function putExpense(): array
  {
    return $this->expenseUser->update($this->body);
  }

  /**
   * Get an expense of a user
   * @return array|stdClass
   */
  public function getExpense(): array|stdClass
  {
    return $this->expenseUser->get($this->params['scope'], $this->params['target']);
  }
}
