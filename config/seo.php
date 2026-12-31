<?php

/*
| Server-rendered SEO head tags per Inertia page component.
|
| The site is a client-side-rendered SPA, so without this map every page's
| raw HTML would carry the same static <title> and meta description from
| resources/views/app.blade.php. App\Support\Seo::resolve() reads this map
| using $page['component'] and renders the tags into the root Blade view,
| so crawlers see a unique title and description on the first pass.
|
| Dynamic components (Posts/Show, Products/Show, Products/Category) build
| their tags from the page props inside App\Support\Seo instead. Anything
| not listed here falls back to the defaults below.
|
| Titles are kept under ~60 characters and descriptions near 140-160.
*/

return [

    /*
    | Fallback for components without their own entry (cart, checkout,
    | order status, error pages, ...). Matches the historic static tags.
    */
    'default' => [
        'title' => 'EINEVA Labs | Technology & Geospatial Company',
        'description' => 'Eineva Labs is a technology and geospatial company providing software engineering, cybersecurity, GIS configuration, remote sensing, and tracking systems that give organizations secure, real-time visibility over their operations and assets.',
    ],

    'pages' => [
        'Home' => [
            'title' => 'EINEVA Labs | Technology & Geospatial Company in Zimbabwe',
            'description' => 'EINEVA Labs is a technology and geospatial company in Zimbabwe providing software engineering, cybersecurity, GIS, remote sensing and tracking systems.',
        ],
        'About' => [
            'title' => 'About EINEVA Labs | Tech & Geospatial Company, Zimbabwe',
            'description' => 'Learn about EINEVA Labs, a Zimbabwe-based technology and geospatial company: our mission, our people, and how we build secure systems with spatial intelligence.',
        ],
        'Services' => [
            'title' => 'Software, Cybersecurity & GIS Services in Zimbabwe | EINEVA Labs',
            'description' => 'Software engineering, cybersecurity, GIS configuration, remote sensing and fleet tracking services from EINEVA Labs in Zimbabwe. Secure systems.',
        ],
        'Projects' => [
            'title' => 'Projects | EINEVA Labs Technology & Geospatial Systems',
            'description' => 'Explore EINEVA Labs projects, including the SiteSurveyor framework: software, cybersecurity and geospatial systems built in Zimbabwe for real-time visibility.',
        ],
        'SiteSurveyor' => [
            'title' => 'SiteSurveyor Framework | EINEVA Labs Open-Source Surveying',
            'description' => 'SiteSurveyor Framework: an open-source surveying framework by EINEVA Labs combining Tauri, Rust and WebAssembly, Solana integrity and OpenClaw AI automation.',
        ],
        'Team' => [
            'title' => 'Meet the Team | EINEVA Labs Technology & Geospatial Experts',
            'description' => 'Meet the EINEVA Labs team: software engineers, cybersecurity specialists and geospatial experts building secure systems and spatial intelligence in Zimbabwe.',
        ],
        'Contact' => [
            'title' => 'Contact EINEVA Labs | Software, GIS & Security, Zimbabwe',
            'description' => 'Contact EINEVA Labs in Zimbabwe for software engineering, cybersecurity, GIS configuration, remote sensing and tracking systems. We reply within a day.',
        ],
        'Privacy' => [
            'title' => 'Privacy Policy | EINEVA Labs',
            'description' => 'Privacy policy for EINEVA Labs: how we collect, use and protect your information when you visit eineva.co.zw, contact us or use our services.',
        ],
        'Ethics' => [
            'title' => 'Ethics & Responsible Security Policy | EINEVA Labs',
            'description' => 'How EINEVA Labs handles offensive and defensive security work: authorisation, rules of engagement, responsible disclosure and firm limits.',
        ],
        'Posts/Index' => [
            'title' => 'Field Notes & Blog | EINEVA Labs Engineering Articles',
            'description' => 'Field notes and engineering articles from EINEVA Labs across software, cybersecurity, GIS configuration, Sentinel-2 remote sensing and fleet tracking.',
        ],
        'Products/Index' => [
            'title' => 'EINEVA Marketplace | GPS Trackers, Sensors & Field Gear',
            'description' => 'Industrial GPS and IoT tracking hardware, fuel sensors, hardened workstations, secured handsets and lab gear from EINEVA Labs in Zimbabwe.',
        ],
    ],

];
