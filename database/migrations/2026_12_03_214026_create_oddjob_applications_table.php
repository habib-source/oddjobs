<?php

use App\Enums\ApplicationStatus;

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
        Schema::create('oddjob_applications', function (Blueprint $table) {
            $table->uuid('uuid')->primary();

            $table->foreignUuid('oddjob_id')->constrained('oddjobs', 'uuid')->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();

            $table->text('message');
            $table->decimal('proposed_pay', 12, 2)->nullable();
            $table->enum('status', ApplicationStatus::values())->default('pending');

            $table->timestampTz('responded_at')->nullable();
            $table->timestampTz('withdrawn_at')->nullable();

            $table->timestampsTz();

            $table->unique(['oddjob_id', 'user_id']);
            $table->index('user_id');
            $table->index('status');
        });

        if (DB::getDriverName() === 'pgsql') {
            DB::statement('ALTER TABLE oddjob_applications ADD CONSTRAINT oddjob_applications_proposed_pay_check CHECK (proposed_pay IS NULL OR proposed_pay >= 0)');
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('oddjob_applications');
    }
};
