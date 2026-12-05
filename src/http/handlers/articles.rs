use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

pub async fn show(Params(slug): Params<String>) -> Page {
    inertia::render("Articles/Show", props! { slug })
}
