<?php

/*
|--------------------------------------------------------------------------
| Capabilities
|--------------------------------------------------------------------------
|
| The company operates five core engineering disciplines. This file is the
| single source of truth for their slugs and labels: the contact form renders
| its select from here, the form request validates against it, and the admin
| panel labels it. Adding a capability means adding it here and nowhere else.
|
| Order is the display order on the services page and the contact form.
|
*/

return [

    'software' => [
        'slug' => 'software',
        'label' => 'Software Engineering',
        'blurb' => 'Custom web & mobile apps, APIs, ERP integrations & modernization',
    ],

    'cyber' => [
        'slug' => 'cyber',
        'label' => 'Cybersecurity',
        'blurb' => 'Penetration testing, vulnerability assessments, hardening & DevSecOps',
    ],

    'gis' => [
        'slug' => 'gis',
        'label' => 'GIS Configuration',
        'blurb' => 'PostGIS databases, GeoServer/QGIS & custom web mapping portals',
    ],

    'remote_sensing' => [
        'slug' => 'remote_sensing',
        'label' => 'Remote Sensing',
        'blurb' => 'Satellite imagery analytics, NDVI/NDWI, change detection & DEM modeling',
    ],

    'tracking' => [
        'slug' => 'tracking',
        'label' => 'Tracking Systems',
        'blurb' => 'Real-time GPS/IoT fleet & asset tracking, fuel telemetry & geofencing',
    ],

];
