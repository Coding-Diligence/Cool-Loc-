<?php

namespace App;

use App\Services\BearerToken\BearerToken;
use App\Services\HttpCode\Http4xx\Return401;
use App\Services\HttpCode\Http4xx\Return404;

class Router
{
  protected array $routes;
  protected string $url;

  public function __construct(array $routes)
  {
    $this->routes = $routes;
    $this->url = $_SERVER['REQUEST_URI'];
    $this->run();
  }

  protected function run(): void
  {
    (bool)$is401 = true;
    (bool)$is404 = true;
    (string)$url = parse_url($this->url, PHP_URL_PATH);

    foreach ($this->routes as $routeData) {
      (string)$route = $routeData['url'];
      $controller = $routeData['controller'];
//      $access = $routeData['access'];

      // TODO: Temporary fix to allow all routes to be public until access control is implemented
      $access = 'public';

      if ($this->matchRule($url, $route)) {
        if ($this->hasAccess($access)) {
          (array)$params = $this->extractParams($url, $route);
          new $controller($params);

          $is401 = false;
          $is404 = false;

          break;
        } else {
          $is404 = false;
        }
      }
    }

    if ($is404) {
      echo json_encode((new Return404())->returnCode());
    } else if ($is401) {
      echo json_encode((new Return401())->returnCode());
    }
  }

  protected function matchRule($url, $rule): bool
  {
    (array)$urlParts = explode('/', trim($url, '/'));
    (array)$ruleParts = explode('/', trim($rule, '/'));

    if (count($urlParts) !== count($ruleParts)) {
      return false;
    }

    foreach ($ruleParts as $index => $rulePart) {
      if ($rulePart !== $urlParts[$index] && strpos($rulePart, ':') !== 0) {
        return false;
      }
    }

    return true;
  }

  protected function hasAccess($access): bool
  {
    if ($access === 'public') {
      return true;
    } else {
      $token = (new BearerToken())->getBearerToken();

      if (!$token) {
        return false;
      }

      $userModel = new \App\Models\UserModel();
      $dbUser = $userModel->getByToken($token);

      if (!empty((array) $dbUser) && $access === 'user') {
        return true;
      }
    }
    return false;
  }

  protected function extractParams($url, $rule): array
  {
    (array)$params = [];
    (array)$urlParts = explode('/', trim($url, '/'));
    (array)$ruleParts = explode('/', trim($rule, '/'));

    foreach ($ruleParts as $index => $rulePart) {
      if (str_starts_with($rulePart, ':') && isset($urlParts[$index])) {
        $paramName = substr($rulePart, 1);
        $params[$paramName] = $urlParts[$index];
      }
    }

    return $params;
  }
}
