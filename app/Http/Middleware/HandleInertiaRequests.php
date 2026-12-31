<?php

namespace App\Http\Middleware;

use Inertia\Middleware;
use Illuminate\Http\Request;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     */
    protected $rootView = 'app';

    /**
     * Shared props for every Inertia page: the cart badge count, the
     * capability list for the contact form, and flash messages.
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),

            'cartCount' => collect($request->session()->get('cart', []))
                ->sum(fn ($line) => is_array($line) ? (int) ($line['quantity'] ?? 0) : 0),

            /*
             * Shared so pages such as the cart can prefill the checkout email
             * for a signed-in customer. only() keeps the payload to what the
             * frontend actually reads.
             */
            'auth' => [
                'user' => fn () => $request->user()?->only('id', 'name', 'email'),
            ],

            'departments' => config('departments', []),

            'flash' => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
            ],
        ];
    }
}
