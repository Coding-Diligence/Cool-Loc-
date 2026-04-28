<?php

namespace App\Services\HttpCode\Http4xx;

use App\Services\HttpCode\ReturnHttpCode;

class Return400 extends ReturnHttpCode
{
  public function __construct()
  {
    parent::__construct(400, 'Bad Request');
  }
}
