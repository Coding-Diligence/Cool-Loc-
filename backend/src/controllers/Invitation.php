<?php

namespace App\Controllers;

use App\Models\InvitationModel;
use App\Models\UserModel;
use stdClass;

class Invitation extends Controller
{
  protected object $invitation;

  public function __construct($param)
  {
    $this->invitation = new InvitationModel();

    parent::__construct($param);
  }

  /**
   * Add a new invitation
   * @return array
   */
  public function postInvitation(): array
  {
    $userModel = new UserModel();
    $user = $userModel->getByEmail($this->body['user_email']);

    $checkUser = (array)$user;

    if (empty($checkUser)) {
      header('HTTP/1.0 404 Not Found');
      return [
        'code' => 404,
        'message' => 'User not found'
      ];
    }

    if (!isset($this->body['invited_by']) || !isset($this->body['colo_id'])) {
      header('HTTP/1.0 400 Bad Request');
      return [
        'code' => 400,
        'message' => 'Bad Request: All fields are required: invited_by, colo_id'
      ];
    }

    $data = [
      'user_id' => $user['id'],
      'invited_by' => $this->body['invited_by'],
      'colo_id' => $this->body['colo_id']
    ];

    header('HTTP/1.0 201 Created');
    return $this->invitation->add($data);
  }

  /**
   * Delete an invitation
   * @return array
   */
  public function deleteInvitation(): array
  {
    return $this->invitation->delete(intval($this->params['user_id']));
  }

  /**
   * Get an invitation
   * @return array|stdClass
   */
  public function getInvitation(): array|stdClass
  {
    return $this->invitation->get(intval($this->params['user_id']));
  }
}
