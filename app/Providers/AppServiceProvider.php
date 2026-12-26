<?php

namespace App\Providers;

use App\Models\User;
use App\UserRole;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();

        // Saat diakses lewat reverse proxy (mis. Vercel -> Tailscale Funnel),
        // paksa URL absolut mengikuti APP_URL agar redirect/asset tidak bocor
        // ke host internal proxy.
        $appUrl = rtrim((string) config('app.url'), '/');

        if (! app()->runningInConsole() && $appUrl !== '') {
            URL::forceRootUrl($appUrl);

            if (str_starts_with($appUrl, 'https://')) {
                URL::forceScheme('https');
            }
        }

        Gate::define('access-admin', fn (User $user): bool => $user->role === UserRole::Admin);
        Gate::define('access-customer', fn (User $user): bool => $user->role === UserRole::Customer);
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): Password => Password::min(8)
            ->letters()
            ->numbers()
        );
    }
}
