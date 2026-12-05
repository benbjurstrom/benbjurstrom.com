use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::articles;

pub fn routes(route: &mut Router) {
    route.inertia("/", "Home");
    route.inertia("/articles", "Articles/Index");
    route.get("/articles/{slug}", articles::show);
    route.inertia("/projects", "Projects");
    route.inertia("/about", "About");
    route.inertia("/uses", "Uses");

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
