use laravel::testing::prelude::*;
use laravel::url;

const EDGE_ONLY: &str = "public, must-revalidate, max-age=0, s-maxage=2592000";
const ARTICLE: &str = "/pgvector-for-laravel-scout";

#[laravel::test]
async fn every_page_can_be_cached_by_the_edge_but_not_the_browser(app: Application) {
    for path in [
        "/",
        "/articles",
        ARTICLE,
        "/pgvector-for-laravel-scout.md",
        "/about",
        "/projects",
        "/llms.txt",
        "/prezet_sitemap.xml",
    ] {
        app.get(path)
            .await
            .assert_ok()
            .assert_header("cache-control", EDGE_ONLY)
            .assert_header_missing("set-cookie")
            .assert_header_missing("vary");
    }
}

#[laravel::test]
async fn page_data_is_cached_at_its_own_url_and_reports_the_pages_url(app: Application) {
    let version = asset_version(&app).await;

    app.get(format!("{ARTICLE}?_inertia={version}"))
        .header("x-inertia", "true")
        .header("x-inertia-version", &version)
        .await
        .assert_ok()
        .assert_header("cache-control", EDGE_ONLY)
        .assert_header_missing("vary")
        .assert_inertia()
        .url(ARTICLE);
}

#[laravel::test]
async fn the_page_data_url_never_serves_html(app: Application) {
    let version = asset_version(&app).await;

    app.get(format!("{ARTICLE}?_inertia={version}"))
        .await
        .assert_status(409)
        .assert_header_missing("cache-control");
}

#[laravel::test]
async fn a_stale_build_reloads_the_page_without_the_page_data_url(app: Application) {
    app.get(format!("{ARTICLE}?_inertia=stale"))
        .header("x-inertia", "true")
        .header("x-inertia-version", "stale")
        .await
        .assert_status(409)
        .assert_header("x-inertia-location", &url::to(ARTICLE));
}

#[laravel::test]
async fn page_data_at_the_pages_own_url_never_reaches_the_edge(app: Application) {
    app.get(ARTICLE)
        .header("x-inertia", "true")
        .await
        .assert_header("cache-control", "private, no-store")
        .assert_header_contains("vary", "X-Inertia");
}

#[laravel::test]
async fn a_missing_page_is_cached_so_repeat_probes_stay_at_the_edge(app: Application) {
    for path in ["/not-an-article", "/config.json"] {
        app.get(path)
            .await
            .assert_not_found()
            .assert_header("cache-control", EDGE_ONLY)
            .assert_header_missing("set-cookie");
    }
}

#[laravel::test]
async fn public_files_are_left_to_the_edges_own_rules(app: Application) {
    app.get("/favicon.ico")
        .await
        .assert_ok()
        .assert_header_missing("cache-control");
}

async fn asset_version(app: &Application) -> String {
    let response = app.get("/").await;

    response.assert_inertia().page().version.clone()
}
