<?php

namespace App\Controllers;

use App\Models\UserModel;
use App\Services\BearerToken\BearerToken;
use App\Services\HttpCode\Http4xx\Return401;
use Random\RandomException;

class Auth extends Controller
{
  protected object $user;

  public function __construct($param)
  {
    $this->user = new UserModel();

    parent::__construct($param);
  }

  /**
   * Get user by token
   * @return string|array|null
   */
  public function getAuth(): string|array|null
  {
    $token = (new BearerToken())->getBearerToken();

    if (!isset($token)) {
      return (new Return401())->returnCode();
    }

    $dbUser = $this->user->getByToken($token);

    // check if dbUser is not empty and is an array
    if (!empty((array) $dbUser)) {
      return $dbUser;
    }
    return (new Return401())->returnCode();
  }

  /**
   * Login or register a user
   * @return array
   * @throws RandomException
   */
  public function postAuth(): array
  {
    $action = $this->params['action'];

    if ($action === 'login') {
      return $this->login();
    } else {
      return $this->register();
    }
  }

  /**
   * Login a user
   * @return array
   */
  private function login(): array
  {
    $user = $this->user->getByEmail($this->body['email']);

    $checkUser = (array)$user;

    if (empty($checkUser)) {
      header('HTTP/1.0 404 Not Found');

      return ([
        'code' => '404',
        'message' => 'User not found'
      ]);
    }

    if (password_verify($this->body['password'], $user['password'])) {

      return [
        'token' => $user['token'],
      ];
    }

    return $this->return401();
  }

  /**
   * Register a user
   * @return array
   * @throws RandomException
   */
  private function register(): array
  {

    if (!$this->isPasswordValid($this->body['password'])) {
      header('HTTP/1.0 400 Bad Request');

      return ([
        'code' => '400',
        'message' => 'Password must contain at least 8 characters, 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character'
      ]);
    }

    if (!$this->isEmailValid($this->body['email'])) {
      header('HTTP/1.0 400 Bad Request');

      return ([
        'code' => '400',
        'message' => 'Invalid email'
      ]);
    }

    return $this->user->add($this->body);
  }

  /**
   * Check if the password is valid
   * @param string $password
   * @return false|int
   */
  public function isPasswordValid(string $password): false|int
  {
    $regex = "/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/";
    return preg_match($regex, $password);
  }

  /**
   * Check if the email is valid
   * @param string $email
   * @return false|int
   */
  public function isEmailValid(string $email): false|int
  {
    $regex = "/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/";
    return preg_match($regex, $email);
  }

  protected function return401(): array
  {
    header('HTTP/1.0 401 Unauthorized');

    return ([
      'code' => '401',
      'message' => 'Unauthorized'
    ]);
  }
}
