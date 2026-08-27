<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Indexes for columns that are filtered/sorted on often but weren't
     * already covered by a foreign key or unique index:
     *  - bookings.status: filtered on every dashboard/report query, and by
     *    the availability-conflict check on every booking create/update.
     *  - bookings(start_date, end_date): the date-range overlap check in
     *    BookingController::validateAvailabilityAndPrice() and
     *    Yacht::scopeAvailableBetween() run on every booking attempt.
     *  - yachts.status: the public yacht search filters/excludes archived
     *    yachts on nearly every request.
     *  - events.event_date: Event::scopeUpcoming() and the events listing
     *    sort/filter on this.
     *  - support_tickets.status: filtered on every support inbox load.
     */
    public function up(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->index('status');
            $table->index(['start_date', 'end_date']);
        });

        Schema::table('yachts', function (Blueprint $table) {
            $table->index('status');
        });

        Schema::table('events', function (Blueprint $table) {
            $table->index('event_date');
        });

        Schema::table('support_tickets', function (Blueprint $table) {
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::table('bookings', function (Blueprint $table) {
            $table->dropIndex(['status']);
            $table->dropIndex(['start_date', 'end_date']);
        });

        Schema::table('yachts', function (Blueprint $table) {
            $table->dropIndex(['status']);
        });

        Schema::table('events', function (Blueprint $table) {
            $table->dropIndex(['event_date']);
        });

        Schema::table('support_tickets', function (Blueprint $table) {
            $table->dropIndex(['status']);
        });
    }
};
