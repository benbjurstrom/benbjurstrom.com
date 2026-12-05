use laravel::inertia;

pub struct HandleInertiaRequests;

impl inertia::Middleware for HandleInertiaRequests {
    fn error_page(&self) -> Option<&str> {
        Some("Error")
    }
}
