<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page Not Found – EINEVA Labs</title>
  <meta name="description" content="The page you are looking for could not be found. Return to EINEVA Labs homepage or explore our capabilities.">
  <meta name="robots" content="noindex, nofollow">
  <link rel="stylesheet" href="{{ asset('assets/vendor/bootstrap.min.css') }}">
  <link rel="stylesheet" href="{{ asset('assets/styles.css') }}">
  @vite(['resources/css/app.css'])
  <link rel="icon" href="{{ asset('assets/logo/einevalabs.png') }}" type="image/png" />
</head>
<body>
  <div class="container" style="text-align: center; padding: 4rem 1rem;">
    <div class="logo">
      <img src="{{ asset('assets/logo/einevalabs.png') }}" alt="EINEVA Labs" width="150" height="150" loading="eager" style="max-width: 100%; height: auto; display: inline-block;">
    </div>

    <div class="error-code" role="status" aria-label="Error 404">404</div>
    <h1 class="error-title">Page not found</h1>
    <p class="error-msg">
      The page you are looking for might have been moved, renamed, or is temporarily unavailable.
      Check the URL or head back to the homepage.
    </p>

    <div class="error-actions">
      <a href="{{ route('home') }}" class="primary">Back to Home</a>
      <a href="{{ route('contact') }}">Contact Us</a>
      <a href="{{ route('services') }}">Our Capabilities</a>
    </div>
  </div>
</body>
</html>
