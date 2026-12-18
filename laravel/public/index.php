<?php
// Sirf public folder ko web root banayein. .env aur PHP classes bahar rehni chahiye.
require __DIR__.'/../vendor/autoload.php';
$app = require __DIR__.'/../bootstrap/app.php';
$app->handleRequest(Illuminate\Http\Request::capture());
