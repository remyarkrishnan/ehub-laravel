<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PublicSiteController;
use Illuminate\Support\Facades\Route;

// Public Website Routes
Route::get('/', [PublicSiteController::class, 'home'])->name('home');
Route::get('/about', [PublicSiteController::class, 'about'])->name('about');

Route::post('/registrations', [PublicSiteController::class, 'storeRegistration'])->name('registrations.store');
Route::post('/inquiries', [PublicSiteController::class, 'storeInquiry'])->name('inquiries.store');
Route::post('/newsletter', [PublicSiteController::class, 'storeNewsletter'])->name('newsletter.store');

// Authentication Routes
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login'])->name('login.attempt');
});

Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth')
    ->name('logout');

// Admin Suite Routes
Route::prefix('admin')->middleware('auth')->name('admin.')->group(function () {
    Route::get('/', [AdminController::class, 'dashboard'])->name('dashboard');

    Route::get('/registrations/export', [AdminController::class, 'exportRegistrations'])->name('registrations.export');
    Route::patch('/registrations/{registration}', [AdminController::class, 'updateRegistration'])->name('registrations.update');
    Route::delete('/registrations/{registration}', [AdminController::class, 'destroyRegistration'])->name('registrations.destroy');

    Route::patch('/inquiries/{inquiry}', [AdminController::class, 'updateInquiry'])->name('inquiries.update');
    Route::delete('/inquiries/{inquiry}', [AdminController::class, 'destroyInquiry'])->name('inquiries.destroy');

    Route::post('/events', [AdminController::class, 'storeEvent'])->name('events.store');
    Route::delete('/events/{event}', [AdminController::class, 'destroyEvent'])->name('events.destroy');

    Route::patch('/visibility', [AdminController::class, 'updateVisibility'])->name('visibility.update');
    Route::patch('/settings', [AdminController::class, 'updateSettings'])->name('settings.update');
    Route::post('/reset-defaults', [AdminController::class, 'resetDefaults'])->name('reset');
});
