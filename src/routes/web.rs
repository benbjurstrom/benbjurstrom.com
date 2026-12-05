use laravel::head::Head;
use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::{articles, home};

pub fn routes(route: &mut Router) {
    route.get("/", home::show);
    route.get("/articles", articles::index);
    route.get("/articles/{slug}", articles::show);

    route
        .inertia("/projects", "Projects")
        .with_head(Head::new().title("Projects"));
    route.inertia("/about", "About").with_head(Head::new().title("About"));
    route.inertia("/uses", "Uses").with_head(Head::new().title("Uses"));

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
