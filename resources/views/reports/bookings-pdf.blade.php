<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: sans-serif; font-size: 12px; color: #1E2340; }
        h1 { color: #142248; margin-bottom: 4px; }
        p.meta { color: #6B7280; margin-top: 0; }
        table { width: 100%; border-collapse: collapse; margin-top: 16px; }
        th, td { border-bottom: 1px solid #E5E7EB; padding: 8px 6px; text-align: left; }
        th { background: #EEF1FB; text-transform: uppercase; font-size: 10px; letter-spacing: 0.05em; color: #6B7280; }
    </style>
</head>
<body>
    <h1>Smart Yacht Event Planner — Booking Report</h1>
    <p class="meta">Generated {{ now()->format('d M Y, H:i') }}</p>

    <table>
        <thead>
            <tr>
                <th>Reference</th>
                <th>Customer</th>
                <th>Yacht</th>
                <th>Start</th>
                <th>End</th>
                <th>Guests</th>
                <th>Total</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($bookings as $b)
                <tr>
                    <td>{{ $b->reference }}</td>
                    <td>{{ $b->user->name }}</td>
                    <td>{{ $b->yacht->name }}</td>
                    <td>{{ $b->start_date->toDateString() }}</td>
                    <td>{{ $b->end_date->toDateString() }}</td>
                    <td>{{ $b->guest_count }}</td>
                    <td>${{ number_format($b->total_price, 2) }}</td>
                    <td>{{ ucfirst($b->status) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
