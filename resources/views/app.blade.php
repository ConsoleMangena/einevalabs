<!doctype html>
<html lang="en" data-theme="dark" class="dark">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>EINEVA Labs | Technology &amp; Geospatial Company</title>
  <meta name="description" content="Eineva Labs is a technology and geospatial company providing software engineering, cybersecurity, GIS configuration, remote sensing, and tracking systems that give organizations secure, real-time visibility over their operations and assets.">
  <meta name="author" content="EINEVA Labs">
  <meta name="theme-color" content="#0A0A0A">
  <script>
    (function () {
      try {
        var saved = localStorage.getItem('eineva-theme');
        var theme = saved === 'light' ? 'light' : 'dark';
        document.documentElement.dataset.theme = theme;
        document.documentElement.classList.toggle('dark', theme === 'dark');
        document.documentElement.style.colorScheme = theme;
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', theme === 'dark' ? '#0A0A0A' : '#FFFFFF');
      } catch (e) {
        document.documentElement.dataset.theme = 'dark';
        document.documentElement.classList.add('dark');
        document.documentElement.style.colorScheme = 'dark';
      }
    })();
  </script>
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{{ url()->current() }}">
  <meta property="og:title" content="EINEVA Labs | Technology &amp; Geospatial Company">
  <meta property="og:description" content="Eineva Labs is a technology and geospatial company providing software engineering, cybersecurity, GIS configuration, remote sensing, and tracking systems that give organizations secure, real-time visibility over their operations and assets.">
  <meta property="og:image" content="{{ asset('assets/images/og-share.png') }}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="EINEVA Labs: Secure Systems. Spatial Intelligence.">
  <meta property="og:locale" content="en_ZW">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="EINEVA Labs | Technology &amp; Geospatial Company">
  <meta name="twitter:description" content="Eineva Labs is a technology and geospatial company providing software engineering, cybersecurity, GIS configuration, remote sensing, and tracking systems that give organizations secure, real-time visibility over their operations and assets.">
  <meta name="twitter:image" content="{{ asset('assets/images/og-share.png') }}">
  <link rel="manifest" href="{{ asset('manifest.json') }}">
  <link rel="alternate" type="application/rss+xml" title="EINEVA Labs — Field Notes &amp; Blog" href="{{ route('posts.feed') }}">
  <link rel="stylesheet" href="{{ asset('assets/vendor/bootstrap.min.css') }}">
  <link rel="stylesheet" href="{{ asset('assets/styles.css') }}">
  <link rel="stylesheet" href="{{ asset('assets/motion.css') }}">
  <link rel="stylesheet" href="{{ asset('assets/hero3d.css') }}">
  <link rel="icon" href="{{ asset('favicon.ico') }}" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="{{ asset('assets/logo/favicon-32.png') }}" />
  <link rel="icon" type="image/png" sizes="64x64" href="{{ asset('assets/logo/favicon-64.png') }}" />
  <link rel="icon" type="image/png" sizes="192x192" href="{{ asset('assets/logo/favicon-192.png') }}" />
  <link rel="apple-touch-icon" sizes="180x180" href="{{ asset('assets/logo/apple-touch-icon.png') }}" />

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
  @include('seo.schema', ['schemas' => \App\Support\Schema::resolve($page ?? [])])
</head>

<body>
  @inertia
  <script src="{{ asset('assets/loader.js') }}" defer></script>
</body>

</html>
