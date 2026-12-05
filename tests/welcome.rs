use laravel::testing::prelude::*;
use laravel::url;

#[laravel::test]
async fn the_site_pages_render(app: Application) {
    for path in ["/", "/articles", "/best-vibecoding-stack", "/projects", "/about"] {
        app.get(path).await.assert_ok();
    }
}

#[laravel::test]
async fn the_site_pages_share_open_graph_and_twitter_tags(app: Application) {
    for path in ["/", "/articles", "/projects", "/about"] {
        app.get(path)
            .await
            .assert_head()
            .link("canonical", &url::to(path))
            .meta("og:url", &url::to(path))
            .meta("og:site_name", "Ben Bjurstrom")
            .meta("og:image", &url::to("/ogimage.png"))
            .meta("twitter:card", "summary_large_image")
            .meta("twitter:site", "@benbjurstrom")
            .meta("twitter:image", &url::to("/ogimage.png"));
    }
}

#[laravel::test]
async fn the_static_pages_describe_themselves(app: Application) {
    app.get("/about")
        .await
        .assert_head()
        .title("About - Ben Bjurstrom")
        .meta(
            "description",
            "I'm Ben Bjurstrom a Laravel Developer and Tech Enthusiast.",
        );
}

#[laravel::test]
async fn uses_permanently_redirects_home(app: Application) {
    app.get("/uses")
        .await
        .assert_moved_permanently()
        .assert_redirect_to("/");
}

#[laravel::test]
async fn files_at_the_root_are_served_instead_of_articles(app: Application) {
    for path in ["/favicon.ico", "/ogimage.png"] {
        app.get(path).await.assert_ok();
    }
}
