<?php

namespace App\Controllers;

use App\Models\CategoryModel;
use stdClass;

class Category extends Controller
{
  protected object $category;

  public function __construct($param)
  {
    $this->category = new CategoryModel();

    parent::__construct($param);
  }

  /**
   * Add a new category
   * @return array
   */
  public function postCategory(): array
  {
    header('HTTP/1.0 201 Created');
    return $this->category->add($this->body);
  }

  /**
   * Get a category
   * @return array|stdClass
   */
  public function getCategory(): array|stdClass
  {
    return $this->category->get();
  }
}
