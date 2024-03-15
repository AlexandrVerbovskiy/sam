<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('tenant_api_users', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('dashboards_api_user_id');
            $table->string("tenant");
            $table->foreign('dashboards_api_user_id')->references('id')->on('dashboards_api_users');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tenant_api_users');
    }
};
