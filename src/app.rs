use laravel::foundation::ApplicationBuilder;
use laravel::head::{Head, OgType, TwitterCard};
use laravel::{Application, inertia, model};

use crate::content::Article;
use crate::http::middleware::{HandleInertiaRequests, example_middleware};
use crate::models::User;
use crate::routes;

laravel::db::migrations!(fn migrations = "database/migrations");

pub fn configure() -> ApplicationBuilder {
    Application::configure()
        .with_migrations(migrations())
        .with_schema(laravel::db::schema!("database/schema"))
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
                    .twitter_card(TwitterCard::SummaryLargeImage)
                    .twitter_site("@benbjurstrom"),
            );
        })
        .with_auth(|auth, _| {
            auth.session::<model::Users<User>>();
        })
        .with_routing(|routing, _| {
            routing
                .web(routes::web::routes)
                .api(routes::api::routes)
                .channels(routes::channels::routes)
                .health("/up");
        })
        .with_middleware(|middleware, _| {
            middleware.web(|web| {
                web.append(inertia::middleware(HandleInertiaRequests))
                    .append(example_middleware);
            });
        })
}

pub fn create() -> Application {
    configure().create()
}
