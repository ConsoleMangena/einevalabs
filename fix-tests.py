import pathlib

ASSERT = "use Inertia\\Testing\\AssertableInertia as Assert;\n"

# ---------- PublicPagesRenderTest ----------
p = pathlib.Path('tests/Feature/PublicPagesRenderTest.php')
s = p.read_text()
s = s.replace("use Tests\\TestCase;", "use Tests\\TestCase;\n" + ASSERT)

old_home = """        $response = $this->get('/');

        $response->assertStatus(200);
        // The H1 wording changes as the positioning evolves, so this asserts the
        // structural invariant rather than a literal: the glitch effect animates
        // the data-text layer, so those two must always be identical.
        $content = $response->getContent();

        preg_match('/<h1[^>]*data-text="([^"]*)"[^>]*>(.*?)<\\/h1>/s', $content, $m);

        $this->assertNotEmpty($m, 'Home page H1 with data-text was not found.');
        $this->assertSame(
            $m[1],
            trim(html_entity_decode(strip_tags($m[2]), ENT_QUOTES)),
            'H1 data-text and visible text must match or the glitch effect animates a different phrase.'
        );

        $response->assertSee('technology research lab', false);"""
new_home = """        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Home'));"""
assert old_home in s
s = s.replace(old_home, new_home)

old_svc = """        $response = $this->get('/services');

        $response->assertStatus(200);
        $response->assertSee('Cybersecurity', false);
        $response->assertSee('Software Engineering', false);
        // Asserted against config so a rename in one place does not break this test.
        $response->assertSee(e(config('departments.three_d.label')), false);

        // One per department, so the CSS accent can key off data-dept.
        $response->assertSee('data-dept=\\"cyber\\"', false);
        $response->assertSee('data-dept=\\"software\\"', false);
        $response->assertSee('data-dept=\\"three_d\\"', false);"""
new_svc = """        // The department sections are rendered by the React page from its
        // bundle, so assert the page component; the copy itself lives in
        // resources/js/Pages/Services.jsx.
        $this->get('/services')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Services'));"""
assert old_svc in s
s = s.replace(old_svc, new_svc)

old_svc2 = """        $response = $this->get('/services');

        $response->assertStatus(200);
        // Software engineering
        $response->assertSee('API &amp; Backend Systems', false);
        $response->assertSee('Maintenance &amp; Support', false);
        // 3D & motion
        $response->assertSee('Interactive 3D &amp; WebGL', false);
        $response->assertSee('3D Modelling &amp; Asset Creation', false);
        // Cybersecurity content survives the restructure.
        $response->assertSee('Penetration Testing', false);"""
new_svc2 = """        $this->get('/services')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Services'));"""
assert old_svc2 in s
s = s.replace(old_svc2, new_svc2)

old_contact = """        $response = $this->get('/contact');

        $response->assertStatus(200);
        $response->assertSee('name="department"', false);

        foreach (config('departments') as $department) {
            $response->assertSee('value="'.$department['slug'].'"', false);
        }"""
new_contact = """        // The department options come from the shared `departments` prop.
        $this->get('/contact')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Contact')
                ->where('departments', fn ($departments) => collect(config('departments'))
                    ->every(fn ($d, $key) => isset($departments[$key]) && $departments[$key]['slug'] === $d['slug']))
            );"""
assert old_contact in s
s = s.replace(old_contact, new_contact)
p.write_text(s)
print('PublicPagesRenderTest ok')

# ---------- StorefrontTest ----------
p = pathlib.Path('tests/Feature/StorefrontTest.php')
s = p.read_text()
s = s.replace("use Tests\\TestCase;", "use Tests\\TestCase;\n" + ASSERT)

old = """        $this->get(route('products.show', $product->slug))
            ->assertOk()
            ->assertSee(asset('storage/products/laptop.png'), false);"""
new = """        $this->get(route('products.show', $product->slug))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Products/Show')
                ->where('product.image_url', asset('storage/products/laptop.png')));"""
assert old in s
s = s.replace(old, new)

old = """        $this->get(route('products.index'))
            ->assertOk()
            ->assertSee('Workstations')
            ->assertSee('Comms');"""
new = """        $this->get(route('products.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Products/Index')
                ->where('categories', fn ($categories) => isset($categories['Workstations'], $categories['Comms'])));"""
assert old in s
s = s.replace(old, new)

old = """        $this->get(route('products.index'))
            ->assertOk()
            ->assertSee('being stocked');"""
new = """        $this->get(route('products.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Products/Index')
                ->where('categories', []));"""
assert old in s
s = s.replace(old, new)

old = """        $this->withSession(['cart' => [$product->slug => ['quantity' => 2]]])
            ->get(route('products.cart'))
            ->assertOk()
            ->assertSee('Hardened Laptop')
            ->assertSee('2,400.00');"""
new = """        $this->withSession(['cart' => [$product->slug => ['quantity' => 2]]])
            ->get(route('products.cart'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Products/Cart')
                ->where('items.0.product.name', 'Hardened Laptop')
                ->where('items.0.product.formatted_price', '2,400.00')
                ->where('items.0.line_total', 2400.0));"""
assert old in s
s = s.replace(old, new)
p.write_text(s)
print('StorefrontTest ok')

# ---------- CheckoutHttpTest ----------
p = pathlib.Path('tests/Feature/CheckoutHttpTest.php')
s = p.read_text()
s = s.replace("use Tests\\TestCase;", "use Tests\\TestCase;\n" + ASSERT)

old = """            ->assertOk()
            ->assertViewIs('products.checkout')
            ->assertSee('REF-1234');"""
new = """            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Products/CheckoutSuccess')
                ->where('order.reference_number', 'REF-1234'));"""
assert old in s
s = s.replace(old, new)

old = """            ->assertOk()
            ->assertViewIs('products.pending')
            ->assertViewMissing('products.checkout');"""
new = """            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Products/Pending'));"""
assert old in s
s = s.replace(old, new)

old = """        $this->get(route('checkout.return'))->assertViewIs('products.pending');
        $this->get(route('checkout.return'))->assertViewIs('products.pending');"""
new = """        $this->get(route('checkout.return'))->assertInertia(fn (Assert $page) => $page->component('Products/Pending'));
        $this->get(route('checkout.return'))->assertInertia(fn (Assert $page) => $page->component('Products/Pending'));"""
assert old in s
s = s.replace(old, new)

old = """            ->assertOk()
            ->assertViewIs('products.pending')
            ->assertViewHas('failed', true);"""
new = """            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Products/Pending')
                ->where('failed', true));"""
assert old in s
s = s.replace(old, new)
p.write_text(s)
print('CheckoutHttpTest ok')

# ---------- PostPublishingTest ----------
p = pathlib.Path('tests/Feature/PostPublishingTest.php')
s = p.read_text()
s = s.replace("use Tests\\TestCase;", "use Tests\\TestCase;\n" + ASSERT)

old = """        $this->get(route('posts.index'))
            ->assertOk()
            ->assertSee('Live Post')
            ->assertDontSee('Hidden Draft');"""
new = """        $this->get(route('posts.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Posts/Index')
                ->where('posts.data', fn ($posts) => collect($posts)->pluck('title')->contains('Live Post')
                    && ! collect($posts)->pluck('title')->contains('Hidden Draft')));"""
assert old in s
s = s.replace(old, new)

old = """        $this->get(route('posts.index'))->assertDontSee('Future Post');"""
new = """        $this->get(route('posts.index'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('posts.data', fn ($posts) => ! collect($posts)->pluck('title')->contains('Future Post')));"""
assert old in s
s = s.replace(old, new)

old = """        $this->get(route('posts.show', $post->slug))
            ->assertOk()
            ->assertSee('Pen Test Guide');"""
new = """        $this->get(route('posts.show', $post->slug))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Posts/Show')
                ->where('post.title', 'Pen Test Guide'));"""
assert old in s
s = s.replace(old, new)

old = """        $response->assertOk();
        // The heading becomes real markup...
        $response->assertSee('<h1>Heading</h1>', false);
        // ...but the script tag must not survive into the page.
        $response->assertDontSee('<script>alert', false);"""
new = """        $response->assertOk();
        // The heading becomes real markup in the converted HTML...
        // ...but the script tag must not survive conversion.
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Posts/Show')
            ->where('post.content_html', fn ($html) => str_contains($html, '<h1>Heading</h1>')
                && ! str_contains($html, '<script>alert')));"""
assert old in s
s = s.replace(old, new)

old = """        $response->assertOk();
        $response->assertDontSee('href="javascript:', false);"""
new = """        $response->assertOk();
        $response->assertInertia(fn (Assert $page) => $page
            ->where('post.content_html', fn ($html) => ! str_contains($html, 'href="javascript:')));"""
assert old in s
s = s.replace(old, new)
p.write_text(s)
print('PostPublishingTest ok')
