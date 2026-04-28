<?php

namespace App\Controllers;

use App\Models\MessageUserModel;
use stdClass;

class MessageUser extends Controller
{
  protected object $messageUser;

  public function __construct($param)
  {
    $this->messageUser = new MessageUserModel();

    parent::__construct($param);
  }

  /**
   * Add a new message
   * @return array
   */
  public function postMessageUser(): array
  {
    header('HTTP/1.0 201 Created');
    return $this->messageUser->add($this->body);
  }

  /**
   * Get all messages of a user
   * @return array|stdClass
   */
  public function getMessageUser(): array|stdClass
  {
    return $this->messageUser->get($this->params['user_id']);
  }

  /**
   * Update a message
   * @return array
   */
  public function putMessageUser(): array
  {
    return $this->messageUser->update($this->body);
  }
}
