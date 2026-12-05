use laravel::testing::prelude::*;

#[laravel::test]
async fn the_site_pages_render(app: Application) {
    for path in [
        "/",
        "/articles",
        "/articles/best-vibecoding-stack",
        "/projects",
        "/about",
        "/uses",
    ] {
        app.get(path).await.assert_ok();
    }
}
