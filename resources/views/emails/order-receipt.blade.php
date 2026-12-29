<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Order Receipt</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #111111; line-height: 1.5; margin: 0; padding: 24px; background: #f6f6f6;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e5e5; border-radius: 8px; padding: 28px;">
    <h1 style="font-size: 20px; margin: 0 0 8px;">Thank you for your order</h1>
    <p style="margin: 0 0 20px; color: #555555;">
      Your payment has been confirmed by Pesepay. Here is your receipt from <strong>EINEVA Labs</strong>.
    </p>

    <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
      <tr>
        <td style="padding: 6px 0; color: #666666;">Reference</td>
        <td style="padding: 6px 0; text-align: right; font-family: monospace; font-weight: 600;">{{ $order->reference_number ?: $order->ulid }}</td>
      </tr>
      <tr>
        <td style="padding: 6px 0; color: #666666;">Status</td>
        <td style="padding: 6px 0; text-align: right; font-weight: 600; color: #166534;">Paid</td>
      </tr>
      <tr>
        <td style="padding: 6px 0; color: #666666;">Date</td>
        <td style="padding: 6px 0; text-align: right;">{{ optional($order->paid_at ?? now())->format('F d, Y H:i') }}</td>
      </tr>
    </table>

    <table style="width: 100%; border-collapse: collapse; font-size: 14px; border-top: 1px solid #e5e5e5; margin-bottom: 20px;">
      <thead>
        <tr>
          <th style="text-align: left; padding: 10px 0; border-bottom: 1px solid #e5e5e5;">Item</th>
          <th style="text-align: center; padding: 10px 0; border-bottom: 1px solid #e5e5e5;">Qty</th>
          <th style="text-align: right; padding: 10px 0; border-bottom: 1px solid #e5e5e5;">Total</th>
        </tr>
      </thead>
      <tbody>
        @foreach($items as $line)
        <tr>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0;">{{ $line['name'] ?? 'Item' }}</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; text-align: center;">{{ $line['quantity'] ?? 1 }}</td>
          <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; text-align: right; font-family: monospace;">${{ number_format((float) ($line['line_total'] ?? 0), 2) }}</td>
        </tr>
        @endforeach
      </tbody>
      <tfoot>
        <tr>
          <td colspan="2" style="padding: 12px 0; font-weight: 700;">Total ({{ $order->currency }})</td>
          <td style="padding: 12px 0; text-align: right; font-weight: 700; font-family: monospace;">${{ $order->formatted_total }}</td>
        </tr>
      </tfoot>
    </table>

    <p style="font-size: 13px; color: #555555; margin: 0 0 12px;">
      You can check your order status any time at <a href="{{ route('orders.status') }}" style="color: #dc2626;">{{ route('orders.status') }}</a> using your reference number and email address.
    </p>
    <p style="font-size: 13px; color: #555555; margin: 0;">
      Questions about dispatch or pickup in Zimbabwe? Reply to <a href="mailto:info@eineva.co.zw" style="color: #dc2626;">info@eineva.co.zw</a> or call +263 78 957 5175.
    </p>
  </div>
</body>
</html>
