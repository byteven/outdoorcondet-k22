<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Unique values (slug/name) hanya boleh bentrok antar data aktif.
     * Data yang sudah di-soft-delete dianggap seperti hard delete sehingga
     * nilainya boleh dipakai data baru; saat restore, bentrok dicek ulang.
     *
     * @var array<int, array{table: string, column: string, index: string, active_column: string}>
     */
    private array $targets = [
        [
            'table' => 'categories',
            'column' => 'slug',
            'index' => 'categories_slug_unique',
            'active_column' => 'active_slug',
        ],
        [
            'table' => 'products',
            'column' => 'slug',
            'index' => 'products_slug_unique',
            'active_column' => 'active_slug',
        ],
        [
            'table' => 'packages',
            'column' => 'slug',
            'index' => 'packages_slug_unique',
            'active_column' => 'active_slug',
        ],
        [
            'table' => 'attributes',
            'column' => 'name',
            'index' => 'attributes_name_unique',
            'active_column' => 'active_name',
        ],
    ];

    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $driver = DB::connection()->getDriverName();

        foreach ($this->targets as $target) {
            $activeIndex = "{$target['table']}_{$target['active_column']}_unique";

            if (in_array($driver, ['mysql', 'mariadb'], true)) {
                DB::statement("ALTER TABLE `{$target['table']}` DROP INDEX `{$target['index']}`");
                DB::statement(
                    "ALTER TABLE `{$target['table']}` ADD COLUMN `{$target['active_column']}` "
                    ."VARCHAR(255) GENERATED ALWAYS AS (IF(`deleted_at` IS NULL, `{$target['column']}`, NULL)) STORED",
                );
                DB::statement(
                    "CREATE UNIQUE INDEX `{$activeIndex}` ON `{$target['table']}` (`{$target['active_column']}`)",
                );
            } elseif ($driver === 'sqlite') {
                DB::statement("DROP INDEX `{$target['index']}`");
                DB::statement(
                    "CREATE UNIQUE INDEX `{$activeIndex}` ON `{$target['table']}` (`{$target['column']}`) "
                    .'WHERE `deleted_at` IS NULL',
                );
            } elseif ($driver === 'pgsql') {
                DB::statement(
                    "ALTER TABLE \"{$target['table']}\" DROP CONSTRAINT \"{$target['index']}\"",
                );
                DB::statement(
                    "CREATE UNIQUE INDEX \"{$activeIndex}\" ON \"{$target['table']}\" (\"{$target['column']}\") "
                    .'WHERE "deleted_at" IS NULL',
                );
            } else {
                throw new RuntimeException("Driver database [{$driver}] belum didukung migration unique aktif.");
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        $driver = DB::connection()->getDriverName();

        foreach (array_reverse($this->targets) as $target) {
            $activeIndex = "{$target['table']}_{$target['active_column']}_unique";

            if (in_array($driver, ['mysql', 'mariadb'], true)) {
                DB::statement("DROP INDEX `{$activeIndex}` ON `{$target['table']}`");
                DB::statement("ALTER TABLE `{$target['table']}` DROP COLUMN `{$target['active_column']}`");
                DB::statement(
                    "CREATE UNIQUE INDEX `{$target['index']}` ON `{$target['table']}` (`{$target['column']}`)",
                );
            } elseif ($driver === 'sqlite') {
                DB::statement("DROP INDEX `{$activeIndex}`");
                DB::statement(
                    "CREATE UNIQUE INDEX `{$target['index']}` ON `{$target['table']}` (`{$target['column']}`)",
                );
            } elseif ($driver === 'pgsql') {
                DB::statement("DROP INDEX \"{$activeIndex}\"");
                DB::statement(
                    "ALTER TABLE \"{$target['table']}\" ADD CONSTRAINT \"{$target['index']}\" "
                    ."UNIQUE (\"{$target['column']}\")",
                );
            }
        }
    }
};
