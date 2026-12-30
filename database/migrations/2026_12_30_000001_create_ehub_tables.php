<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('role')->default('Event Manager')->after('email');
            $table->string('phone')->nullable()->after('role');
            $table->string('status')->default('Active')->after('phone');
        });

        Schema::create('site_settings', function (Blueprint $table) {
            $table->id();
            $table->string('group')->default('general');
            $table->string('key')->unique();
            $table->text('value')->nullable();
            $table->timestamps();
        });

        Schema::create('banners', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('subtitle')->nullable();
            $table->text('description')->nullable();
            $table->string('date')->nullable();
            $table->string('time')->nullable();
            $table->string('location')->nullable();
            $table->string('badge')->nullable();
            $table->string('cta_text')->nullable();
            $table->string('cta_link')->nullable();
            $table->string('secondary_cta')->nullable();
            $table->string('secondary_link')->nullable();
            $table->string('image');
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('icon')->default('fa-layer-group');
            $table->text('short_desc');
            $table->text('full_desc')->nullable();
            $table->json('features')->nullable();
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('category');
            $table->string('badge')->nullable();
            $table->string('event_date');
            $table->string('time')->nullable();
            $table->string('venue');
            $table->string('city')->nullable();
            $table->text('short_desc')->nullable();
            $table->text('full_desc')->nullable();
            $table->json('agenda')->nullable();
            $table->string('price')->nullable();
            $table->integer('seats_remaining')->default(50);
            $table->integer('total_seats')->default(200);
            $table->string('image');
            $table->boolean('registration_open')->default(true);
            $table->timestamps();
        });

        Schema::create('speakers', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('role');
            $table->string('event_name')->nullable();
            $table->text('bio')->nullable();
            $table->string('image');
            $table->boolean('is_featured')->default(true);
            $table->timestamps();
        });

        Schema::create('gallery_items', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('category');
            $table->string('event_title')->nullable();
            $table->string('image');
            $table->timestamps();
        });

        Schema::create('testimonials', function (Blueprint $table) {
            $table->id();
            $table->text('quote');
            $table->string('author');
            $table->string('designation')->nullable();
            $table->string('company')->nullable();
            $table->string('avatar')->nullable();
            $table->integer('rating')->default(5);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('blog_posts', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('category');
            $table->string('published_date');
            $table->string('read_time')->default('5 min read');
            $table->string('author')->default('Editorial Desk');
            $table->text('excerpt')->nullable();
            $table->longText('content')->nullable();
            $table->string('image');
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });

        Schema::create('registrations', function (Blueprint $table) {
            $table->id();
            $table->string('reg_code')->unique();
            $table->string('name');
            $table->string('email');
            $table->string('company');
            $table->string('designation');
            $table->string('phone');
            $table->string('event_name');
            $table->text('notes')->nullable();
            $table->string('status')->default('Confirmed');
            $table->string('ticket_type')->default('Verified Pass');
            $table->timestamps();
        });

        Schema::create('inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('inq_code')->unique();
            $table->string('name');
            $table->string('email');
            $table->string('phone');
            $table->string('service');
            $table->text('message');
            $table->string('status')->default('Opened');
            $table->string('assigned_to')->default('Operations Desk');
            $table->string('follow_up_date')->nullable();
            $table->string('follow_up_time')->nullable();
            $table->text('comments')->nullable();
            $table->timestamps();
        });

        Schema::create('newsletter_subscribers', function (Blueprint $table) {
            $table->id();
            $table->string('email')->unique();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('newsletter_subscribers');
        Schema::dropIfExists('inquiries');
        Schema::dropIfExists('registrations');
        Schema::dropIfExists('blog_posts');
        Schema::dropIfExists('testimonials');
        Schema::dropIfExists('gallery_items');
        Schema::dropIfExists('speakers');
        Schema::dropIfExists('events');
        Schema::dropIfExists('services');
        Schema::dropIfExists('banners');
        Schema::dropIfExists('site_settings');

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['role', 'phone', 'status']);
        });
    }
};
