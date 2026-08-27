<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: sans-serif; font-size: 12px; color: #1E2340; }
        .header { display: flex; justify-content: space-between; border-bottom: 2px solid #142248; padding-bottom: 12px; margin-bottom: 20px; }
        h1 { color: #142248; margin: 0; font-size: 20px; }
        p.meta { color: #6B7280; margin: 4px 0 0; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        td { padding: 6px 4px; }
        td.label { color: #6B7280; width: 40%; }
        td.value { font-weight: bold; }
        .total-box { margin-top: 20px; background: #EEF1FB; padding: 14px 18px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; }
        .total-box .amount { font-size: 22px; font-weight: bold; color: #142248; }
        .status { display: inline-block; padding: 3px 10px; border-radius: 20px; background: #D1FAE5; color: #065F46; font-size: 11px; font-weight: bold; text-transform: uppercase; }
        .footer { margin-top: 30px; color: #9CA3AF; font-size: 10px; text-align: center; }
    </style>
</head>
<body>
    <div class="header">
        <div>
            <h1>Smart Yacht Event Planner</h1>
            <p class="meta">Payment Receipt</p>
        </div>
        <span class="status">{{ $payment->payment_status }}</span>
    </div>

    <table>
        <tr>
            <td class="label">Transaction ID</td>
            <td class="value">{{ $payment->transaction_id }}</td>
            <td class="label">Date</td>
            <td class="value">{{ $payment->created_at->format('d M Y, H:i') }}</td>
        </tr>
        <tr>
            <td class="label">Payment method</td>
            <td class="value">{{ ucfirst(str_replace('_', ' ', $payment->payment_method)) }}</td>
            <td class="label">Customer</td>
            <td class="value">{{ $payment->user->name }}</td>
        </tr>
        <tr>
            <td class="label">Booking reference</td>
            <td class="value">{{ $payment->booking->reference }}</td>
            <td class="label">Yacht</td>
            <td class="value">{{ $payment->booking->yacht->name }}</td>
        </tr>
        <tr>
            <td class="label">Marina</td>
            <td class="value">{{ $payment->booking->yacht->marina->name ?? '—' }}</td>
            <td class="label">Charter dates</td>
            <td class="value">{{ $payment->booking->start_date->toDateString() }} → {{ $payment->booking->end_date->toDateString() }}</td>
        </tr>
    </table>

    <div class="total-box">
        <span>Amount paid</span>
        <span class="amount">${{ number_format($payment->amount, 2) }}</span>
    </div>

    <p class="footer">This is a system-generated receipt from Smart Yacht Event Planner &amp; Memory Vault.</p>
</body>
</html>
