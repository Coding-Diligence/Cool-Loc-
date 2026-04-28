<?php

require 'vendor/autoload.php';

use App\Router;
use App\Controllers\Auth;
use App\Controllers\Category;
use App\Controllers\Colo;
use App\Controllers\Expense;
use App\Controllers\GroupExpense;
use App\Controllers\Invitation;
use App\Controllers\Message;
use App\Controllers\MessageUser;
use App\Controllers\Task;
use App\Controllers\Tasks;
use App\Controllers\TaskUser;
use App\Controllers\User;
use App\Controllers\Users;

/* Route is defined like this :
[
  'url' => 'user/:id',
  'controller' => User::class,
  'access' => 'user' // public (no auth), user (auth), colo (user + need to be in this colo), admin (auth + admin)
]
*/

new Router([
  // USER
  [
    'url' => 'user/:id',
    'controller' => User::class,
    'access' => 'user'
  ],
  [
    'url' => 'user',
    'controller' => User::class,
    'access' => 'user'
  ],
  [
    'url' => 'users/:target', // target: all ou colo_id
    'controller' => Users::class,
    'access' => 'user'
  ],

  // COLO
  [
    'url' => 'colo/post/:action', // action: create ou leave
    'controller' => Colo::class,
    'access' => 'user'
  ],
  [
    'url' => 'colo/:id',
    'controller' => Colo::class,
    'access' => 'user'
  ],

  // EXPENSE
  [
    'url' => 'expense',
    'controller' => GroupExpense::class,
    'access' => 'user'
  ],
  [
    'url' => 'expense/:id',
    'controller' => GroupExpense::class,
    'access' => 'user'
  ],
  [
    'url' => 'expenses/:scope/:target', // scope: user, users ou expense | target: user_id, expense_id ou all
    'controller' => Expense::class,
    'access' => 'user'
  ],

  // AUTH
  [
    'url' => 'auth/token/:token',
    'controller' => Auth::class,
    'access' => 'public'
  ],
  [
    'url' => 'auth/:action',
    'controller' => Auth::class,
    'access' => 'public'
  ],

  // TASK
  [
    'url' => 'task',
    'controller' => Task::class,
    'access' => 'user'
  ],
  [
    'url' => 'tasks/:colo_id',
    'controller' => Tasks::class,
    'access' => 'user'
  ],
  [
    'url' => 'task/:id',
    'controller' => Task::class,
    'access' => 'user'
  ],
  [
    'url' => 'task/user/:id',
    'controller' => TaskUser::class,
    'access' => 'user'
  ],

  // CATEGORY
  [
    'url' => 'category',
    'controller' => Category::class,
    'access' => 'user'
  ],

  // INVITATION
  [
    'url' => 'invitation',
    'controller' => Invitation::class,
    'access' => 'user'
  ],
  [
    'url' => 'invitation/:user_id',
    'controller' => Invitation::class,
    'access' => 'user'
  ],

  // MESSAGE
  [
    'url' => 'message/user',
    'controller' => MessageUser::class,
    'access' => 'user'
  ],
  [
    'url' => 'message/user/:user_id',
    'controller' => MessageUser::class,
    'access' => 'user'
  ],
  [
    'url' => 'message',
    'controller' => Message::class,
    'access' => 'user'
  ],
  [
    'url' => 'message/:id',
    'controller' => Message::class,
    'access' => 'user'
  ]
]);
