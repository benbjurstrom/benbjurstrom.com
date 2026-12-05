use app::content::{self, Article};
use laravel::testing::prelude::*;
use laravel::url;

#[laravel::test]
async fn every_article_renders_its_own_mdx_page(app: Application) {
    for article in content::articles().await.unwrap() {
        let response = app.get(format!("/{}", article.slug)).await;

        response
            .assert_head()
            .title(&format!("{} - Ben Bjurstrom", article.front.title))
            .meta("og:type", "article")
            .schema("BlogPosting");

        let page = response.assert_ok().assert_inertia();

        assert_eq!(page.page().component, article.component);
    }
}

#[laravel::test]
async fn an_article_without_its_own_image_shares_the_site_image(app: Application) {
    app.get("/prezet")
        .await
        .assert_head()
        .meta("og:url", &url::to("/prezet"))
        .meta("og:image", &url::to("/ogimage.png"));
}

#[laravel::test]
async fn an_unknown_article_is_not_found(app: Application) {
    app.get("/not-an-article").await.assert_not_found();
}

#[laravel::test]
async fn articles_link_to_pages_that_exist(app: Application) {
    for article in prezet::entries::<Article>().await.unwrap().iter() {
        for link in article.links.iter().filter(|link| link.is_internal()) {
            let response = app.get(&link.url).await;

            assert!(
                response.status().is_success(),
                "`{}` links to `{}` on line {}, which responds with {}",
                article.slug,
                link.url,
                link.line,
                response.status(),
            );
        }
    }
}

#[laravel::test]
async fn the_archive_lists_every_article_newest_first(app: Application) {
    app.get("/articles")
        .await
        .assert_inertia()
        .component("Articles/Index")
        .has_count("articles", 12)
        .first("articles", |article| {
            article
                .equals("slug", "best-vibecoding-stack")
                .equals("date", "Jan 6, 2026")
                .equals("year", 2026)
                .etc()
        });
}

#[laravel::test]
async fn the_home_page_shows_the_five_newest_articles(app: Application) {
    app.get("/")
        .await
        .assert_inertia()
        .component("Home")
        .has_count("articles", 5)
        .equals("articleCount", 12);
}

#[laravel::test]
async fn an_article_links_to_its_neighbors(app: Application) {
    app.get("/ezrag-obsidian-plugin")
        .await
        .assert_inertia()
        .equals("newer.slug", "best-vibecoding-stack")
        .equals("older.slug", "passwordless-authentication");

    app.get("/best-vibecoding-stack")
        .await
        .assert_inertia()
        .equals("newer", serde_json::Value::Null)
        .equals("older.slug", "ezrag-obsidian-plugin");
}
