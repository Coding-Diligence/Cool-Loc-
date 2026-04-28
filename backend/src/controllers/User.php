<?php

namespace App\Controllers;

use App\Models\UserModel;
use Random\RandomException;
use stdClass;

class User extends Controller
{
  protected object $user;

  public function __construct($param)
  {
    $this->user = new UserModel();

    parent::__construct($param);
  }

  /**
   * Add a new user
   * @return array
   * @throws RandomException
   */
  public function postUser(): array
  {
    return $this->user->add($this->body);
  }

  /**
   * Update a user
   * @return array
   */
  public function putUser(): array
  {
    $this->user->update($this->body);
    return $this->user->get($this->body['id']);
  }

  /**
   * Delete a user
   * @return array
   */
  public function deleteUser(): array
  {
    return $this->user->delete(intval($this->params['id']));
  }

  /**
   * Get user
   * @return array|string|stdClass
   */
  public function getUser(): array|string|stdClass
  {
    if (isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true && !isset($this->params['id'])) {
      return $_SESSION['user'];
    } else if (isset($this->params['id'])) {
      return $this->user->get(intval($this->params['id']));
    }
    return "No user found";
  }
}
