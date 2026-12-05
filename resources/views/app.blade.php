<!doctype html>
<html lang="en">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>EINEVA Labs | Software Engineering, Immersive CGI & Cybersecurity - Zimbabwe</title>
  <meta name="description" content="Software engineering, immersive CGI & film, frontend development and cybersecurity research. EINEVA Labs is an African technology research lab building, securing and explaining complex systems.">
  <meta name="author" content="EINEVA Labs">
  <meta name="theme-color" content="#ffffff">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{{ url()->current() }}">
  <meta property="og:title" content="EINEVA Labs | Software Engineering, Immersive CGI & Cybersecurity - Zimbabwe">
  <meta property="og:description" content="An African technology research lab. Software engineering, immersive CGI & film, frontend development and cybersecurity — under one roof, because the hard problems need all three.">
  <meta property="og:image" content="{{ asset('assets/images/og-share.png') }}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="EINEVA Labs - Software engineering, immersive CGI & film, frontend development and cybersecurity">
  <meta property="og:locale" content="en_ZW">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="EINEVA Labs | Software Engineering, Immersive CGI & Cybersecurity - Zimbabwe">
  <meta name="twitter:description" content="An African technology research lab. Software engineering, immersive CGI & film, frontend development and cybersecurity — under one roof, because the hard problems need all three.">
  <meta name="twitter:image" content="{{ asset('assets/images/og-share.png') }}">
  <link rel="manifest" href="{{ asset('manifest.json') }}">
  <link rel="stylesheet" href="{{ asset('assets/vendor/bootstrap.min.css') }}">
  <link rel="stylesheet" href="{{ asset('assets/styles.css') }}">
  <link rel="stylesheet" href="{{ asset('assets/motion.css') }}">
  <link rel="stylesheet" href="{{ asset('assets/hero3d.css') }}">
  <link rel="icon" href="{{ asset('assets/logo/einevalabs.png') }}" type="image/png" />
  <link rel="shortcut icon" href="{{ asset('assets/logo/einevalabs.png') }}" type="image/png" />
  <link rel="apple-touch-icon" href="{{ asset('assets/logo/einevalabs.png') }}" />

<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-LWDW7M7KBX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-LWDW7M7KBX');
</script>

  @vite(['resources/css/app.css', 'resources/js/app.jsx'])
  @inertiaHead
</head>

<body>
  @inertia
  <script src="{{ asset('assets/loader.js') }}" defer></script>
</body>

</html>
