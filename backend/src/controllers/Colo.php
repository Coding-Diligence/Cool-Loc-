<?php

namespace App\Controllers;

use App\Models\ColoModel;
use stdClass;

class Colo extends Controller
{
  protected object $colo;

  public function __construct($param)
  {
    $this->colo = new ColoModel();

    parent::__construct($param);
  }

  /**
   * Add a new colo
   * @return array
   */
  public function postColo(): array
  {
    $action = $this->params['action'];

    if ($action === 'create') {
      header('HTTP/1.0 201 Created');
      return $this->colo->add($this->body);
    } else if ($action === 'leave') {
      $this->colo->leave($this->body['token']);

      return [
        'code' => 200,
        'message' => 'User left colo'
      ];
    } else {
      header('HTTP/1.0 404 Not Found');
      return [
        'code' => 404,
        'message' => 'Action not found'
      ];
    }
  }

  /**
   * Delete a colo
   * @return array
   */
  public function deleteColo(): array
  {
    return $this->colo->delete(intval($this->params['id']));
  }

  /**
   * Get colo by id
   * @return array|stdClass
   */
  public function getColo(): array|stdClass
  {
    return $this->colo->get(intval($this->params['id']));
  }
}
