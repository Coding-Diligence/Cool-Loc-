<?php

namespace App\Controllers;

use App\Models\UserModel;
use Random\RandomException;
use stdClass;

class Users extends Controller
{
  protected object $users;

  public function __construct($params)
  {
    $this->users = new UserModel();

    parent::__construct($params);
  }

  /**
   * Get all users
   * @return array|stdClass
   */
  public function getUsers(): array|stdClass
  {
    return $this->users->getAll($this->params['target']);
  }
}
