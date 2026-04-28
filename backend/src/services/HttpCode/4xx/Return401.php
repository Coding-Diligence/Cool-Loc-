<?php

namespace App\Services\HttpCode\Http4xx;

use App\Services\HttpCode\ReturnHttpCode;

class Return401 extends ReturnHttpCode
{
  public function __construct()
  {
    parent::__construct(401, 'Unauthorized');
  }
}
