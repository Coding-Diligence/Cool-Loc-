<?php

namespace App\Controllers;

use App\Models\MessageModel;
use stdClass;

class Message extends Controller
{
  protected object $message;

  public function __construct($param)
  {
    $this->message = new MessageModel();

    parent::__construct($param);
  }

  /**
   * Add a new message
   * @return array
   */
  public function postMessage(): array
  {
    header('HTTP/1.0 201 Created');
    return $this->message->add($this->body);
  }

  /**
   * Get a message
   * @return array|stdClass
   */
  public function getMessage(): array|stdClass
  {
    return $this->message->get($this->params['id']);
  }
}
