

<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\FrontendController;

Route::get('/navbar', [FrontendController::class, 'navbar']);
Route::get('/hero', [FrontendController::class, 'hero']);

Route::get('/', function () {
    return view('welcome');
});
