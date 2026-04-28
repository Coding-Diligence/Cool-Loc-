<?php

namespace App\Services\HttpCode\Http4xx;

use App\Services\HttpCode\ReturnHttpCode;

class Return404 extends ReturnHttpCode
{
  public function __construct()
  {
    parent::__construct(404, 'Not Found');
  }
}
