use laravel::head::Head;
use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::{article_markdown, articles, home, llms, sitemap};

pub fn routes(route: &mut Router) {
    route.get("/", home::show);
    route.get("/articles", articles::index);
    route.get("/llms.txt", llms::show);
    route.get("/prezet_sitemap.xml", sitemap::show);

    route
        .inertia("/projects", "Projects")
        .with_head(Head::new().title("Projects").description(
        "I love using technology to create new things which naturally leads me to work on a diverse range of projects.",
    ));
    route.inertia("/about", "About").with_head(
        Head::new()
            .title("About")
            .description("I'm Ben Bjurstrom a Laravel Developer and Tech Enthusiast."),
    );
    route.permanent_redirect("/uses", "/");

    route.fallback(article).without_middleware::<PreventRequestForgery>();
}

/// Articles live at the site's root, so the fallback serves them once no file in `public` matched,
/// along with a Markdown copy of each at the same path ending in `.md`...
async fn article(request: Request) -> laravel::Result<Response> {
    let path = request.uri().path().trim_start_matches('/');

    match path.strip_suffix(".md") {
        Some(slug) => article_markdown::show(slug).await,
        None => Ok(articles::show(path).await?.into_response()),
    }
}
