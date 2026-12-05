use app::content;
use laravel::testing::prelude::*;
use laravel::url;

#[laravel::test]
async fn robots_welcome_every_crawler(app: Application) {
    let response = app.get("/robots.txt").await;
    response.assert_ok();

    assert!(response.text().contains("User-agent: *\nAllow: /"));
}

#[laravel::test]
async fn llms_txt_links_to_a_markdown_copy_of_every_article(app: Application) {
    let response = app.get("/llms.txt").await;
    response.assert_ok();
    let index = response.text();

    for article in content::articles().await.unwrap() {
        let link = format!("]({})", url::to(&format!("/{}.md", article.slug)));

        assert!(index.contains(&link), "llms.txt is missing `{}`", article.slug);
    }
}

#[laravel::test]
async fn every_article_has_a_markdown_copy(app: Application) {
    for article in content::articles().await.unwrap() {
        let response = app.get(format!("/{}.md", article.slug)).await;
        response
            .assert_ok()
            .assert_header("content-type", "text/markdown; charset=utf-8");

        assert!(response.text().starts_with(&format!("# {}\n", article.front.title)));
    }
}

#[laravel::test]
async fn an_article_points_agents_at_its_markdown(app: Application) {
    app.get("/prezet")
        .await
        .assert_head()
        .link("alternate", &url::to("/prezet.md"));
}

#[laravel::test]
async fn an_unknown_markdown_copy_is_not_found(app: Application) {
    app.get("/not-an-article.md").await.assert_not_found();
}
