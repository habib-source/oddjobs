<?php

use App\Enums\OddjobStatus;
use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('oddjobs', function (Blueprint $table) {
            $table->uuid('uuid')->primary();

            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('assigned_to')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('category_id')->nullable()->constrained()->nullOnDelete();

            $table->string('title', 200);
            $table->text('description');
            $table->decimal('pay_amount', 12, 2)->default(0);
            $table->enum('pay_method', PaymentMethod::values())->default('cash');
            $table->string('location')->nullable();

            $table->enum('status', OddjobStatus::values())->default('open');
            $table->enum('payment_status', PaymentStatus::values())->default('unpaid');

            $table->timestampTz('published_at')->nullable();
            $table->timestampTz('assigned_at')->nullable();
            $table->timestampTz('completed_at')->nullable();
            $table->timestampTz('cancelled_at')->nullable();
            $table->timestampTz('paid_at')->nullable();

            $table->timestampsTz();
            $table->softDeletesTz();

            $table->index('status');
            $table->index('category_id');
            $table->index('user_id');
            $table->index('assigned_to');
            $table->index('published_at');
        });

        if (DB::getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE oddjobs ADD CONSTRAINT oddjobs_pay_amount_check      CHECK (pay_amount >= 0)');
        }
        if (DB::getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE oddjobs ADD CONSTRAINT oddjobs_title_len_check       CHECK (char_length(title) BETWEEN 3 AND 200)');
        }
        if (DB::getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE oddjobs ADD CONSTRAINT oddjobs_description_len_check CHECK (char_length(description) >= 10)');
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('oddjobs');
    }
};
