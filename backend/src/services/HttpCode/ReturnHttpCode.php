<?php

namespace App\Services\HttpCode;

abstract class ReturnHttpCode
{
  protected int $code;
  protected string $message;
  protected array $response;
  protected string $frontendUrl;

  public function __construct(int $code, string $message)
  {
    $this->code = $code;
    $this->message = $message;

    $this->response = [
      'code' => $this->code,
      'message' => $this->message
    ];

    $config = require 'config.php';

    $this->frontendUrl = $config['debug'] ? $config['frontendUrl']['dev'] : $config['frontendUrl']['prod'];
  }

  public function returnCode(): array
  {
    header('Access-Control-Allow-Origin: ' . $this->frontendUrl);
    header('Content-type: application/json; charset=utf-8');
    header('HTTP/1.0 ' . $this->code . ' ' . $this->message);
    return $this->response;
  }
}
