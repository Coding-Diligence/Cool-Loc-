<?php

namespace App\Models;

use PDO;

class SqlConnect
{
  public object $db;
  private string $host;
  private string $port;
  private string $dbname;
  private string $password;
  private string $user;

  public function __construct()
  {
    $this->host = '127.0.0.1';
    $this->port = '8889';
    $this->dbname = 'app-colo';
    $this->user = 'root';
    $this->password = 'root';

    try {
      $this->db = new PDO(
        'mysql:host=' . $this->host . ';port=' . $this->port . ';dbname=' . $this->dbname,
        $this->user,
        $this->password
      );
      $this->db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_SILENT); // ERRMODE_EXCEPTION
      $this->db->setAttribute(PDO::ATTR_PERSISTENT, false);
    } catch (Exception $e) {
      header('HTTP/1.0 502 Bad Gateway');
      echo json_encode([
        'code' => '502',
        'message' => 'Bad Gateway: ' . $e->getMessage()
      ]);
    }
  }

  public function transformDataInDot($data): array
  {
    $dataFormated = [];

    foreach ($data as $key => $value) {
      $dataFormated[':' . $key] = $value;
    }

    return $dataFormated;
  }

  /**
   * Return a 400 Bad Request
   * @param string $message
   * @return array
   */
  public function returnBadRequest(string $message): array
  {
    header('HTTP/1.0 400 Bad Request');
    return ([
      'code' => '400',
      'message' => $message
    ]);
  }
}
