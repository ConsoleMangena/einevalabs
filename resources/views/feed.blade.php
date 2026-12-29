{!! '<' . '?xml version="1.0" encoding="UTF-8"?' . '>' !!}
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>EINEVA Labs — Field Notes &amp; Blog</title>
    <link>{{ route('posts.index') }}</link>
    <description>Engineering notes across software, cybersecurity, GIS configuration, Sentinel-2 remote sensing, and fleet tracking from EINEVA Labs.</description>
    <language>en-zw</language>
    <lastBuildDate>{{ $lastBuildDate }}</lastBuildDate>
    <atom:link href="{{ route('posts.feed') }}" rel="self" type="application/rss+xml" />
@foreach($posts as $post)
    <item>
      <title>{{ $post['title'] }}</title>
      <link>{{ $post['url'] }}</link>
      <guid isPermaLink="true">{{ $post['guid'] }}</guid>
      <description>{{ $post['description'] }}</description>
@if($post['pub_date'])
      <pubDate>{{ $post['pub_date'] }}</pubDate>
@endif
    </item>
@endforeach
  </channel>
</rss>
