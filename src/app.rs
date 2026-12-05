use laravel::cookie::EncryptCookies;
use laravel::foundation::ApplicationBuilder;
use laravel::head::{Head, OgImage, OgType, TwitterCard};
use laravel::http::middleware::PreventRequestForgery;
use laravel::session::StartSession;
use laravel::{Application, inertia};

use crate::content::Article;
use crate::http::middleware::{HandleInertiaRequests, edge_cacheable, open_graph_url};
use crate::routes;

pub fn configure() -> ApplicationBuilder {
    Application::configure()
        .with_providers(|providers| {
            providers.add(prezet::Prezet::new().collection::<Article>("Articles"));
        })
        .with_head(|head, _| {
            head.defaults(
                Head::new()
                    .title("Ben Bjurstrom")
                    .title_template("%s - Ben Bjurstrom")
                    .description("Ben Bjurstrom is a Laravel developer in Southern California writing about Laravel, AI tooling, and tech.")
                    .canonical()
                    .og_type(OgType::Website)
                    .og_site_name("Ben Bjurstrom")
                    .og_image(OgImage::new("/ogimage.png").size(1200, 675))
                    .twitter_card(TwitterCard::SummaryLargeImage)
                    .twitter_site("@benbjurstrom"),
            );
        })
        .with_routing(|routing, _| {
            routing.web(routes::web::routes).health("/up");
        })
        .with_middleware(|middleware, _| {
            // Every page is the same for every visitor, so nothing sets a cookie and the edge can
            // serve each one without waking the app...
            middleware
                .remove::<EncryptCookies>()
                .remove::<StartSession>()
                .remove::<PreventRequestForgery>();

            middleware.web(|web| {
                web.append(edge_cacheable)
                    .append(inertia::middleware(HandleInertiaRequests))
                .append(open_graph_url);
            });
        })
}

pub fn create() -> Application {
    configure().create()
}
