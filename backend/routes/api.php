

<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\NavbarController;


Route::get('/navbar', [NavbarController::class, 'index']);
Route::post('/navbar', [NavbarController::class, 'store']);
Route::put('/navbar/{id}', [NavbarController::class, 'update']);
Route::delete('/navbar/{id}', [NavbarController::class, 'destroy']);
Route::get('/', function () {
    return view('welcome');
});
