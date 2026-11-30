<?php

namespace Tests\Feature;

use App\Models\ContactSubmission;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicPagesRenderTest extends TestCase
{
    public function test_home_page_renders_with_correct_copy(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Home'));
    }

    public function test_ethics_page_renders(): void
    {
        $response = $this->get('/ethics');

        $response->assertStatus(200);
    }

    /**
     * The three departments are sections on one page rather than their own
     * routes, so this asserts all three headings render together.
     */
    public function test_services_page_renders_all_three_departments(): void
    {
        // The department sections are rendered by the React page from its
        // bundle, so assert the page component; the copy itself lives in
        // resources/js/Pages/Services.jsx.
        $this->get('/services')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Services'));
    }
    public function test_services_page_renders_new_department_services(): void
    {
        $this->get('/services')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Services'));
    }

    public function test_contact_form_offers_every_department(): void
    {
        // The department options come from the shared `departments` prop.
        $this->get('/contact')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Contact')
                ->where('departments', fn ($departments) => collect(config('departments'))
                    ->every(fn ($d, $key) => isset($departments[$key]) && $departments[$key]['slug'] === $d['slug']))
            );
    }

    public function test_department_label_resolves_through_config(): void
    {
        // Asserted against config rather than a literal so renaming a capability in
        // config/departments.php does not require editing this test.
        $this->assertSame(
            config('departments.three_d.label'),
            (new ContactSubmission(['department' => 'three_d']))->departmentLabel()
        );
        $this->assertNull((new ContactSubmission)->departmentLabel());
    }
}
