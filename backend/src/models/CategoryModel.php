<?php

namespace App\Models;

use PDO;
use stdClass;

class CategoryModel extends SqlConnect {

  /**
   * Add a new category
   * @param array $data
   * @return array|stdClass
   */
  public function add(array $data): array|stdClass
  {
    if (!isset($data['name']) || $data['name'] === "") return $this->returnBadRequest('Name is required');
    if (strlen($data['name']) > 50) return $this->returnBadRequest('Name is too long (max 50 characters)');

    $query = "
        INSERT INTO categories (name)
        VALUES (:name)
      ";

    $req = $this->db->prepare($query);
    $req->execute($data);

    return $this->getLast();
  }

  /**
   * Get last category
   * @return void
   */
  public function getLast()
  {
    $req = $this->db->prepare("SELECT * FROM categories ORDER BY id DESC LIMIT 1");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetch(PDO::FETCH_ASSOC) : new stdClass();
  }

  /**
   * Get a category
   * @return false|array|stdClass
   */
  public function get(): false|array|stdClass
  {
    $req = $this->db->prepare("SELECT * FROM categories");
    $req->execute();

    return $req->rowCount() > 0 ? $req->fetchAll(PDO::FETCH_ASSOC) : new stdClass();
  }
}
