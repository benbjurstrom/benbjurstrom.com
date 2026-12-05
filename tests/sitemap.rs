use app::content;
use laravel::testing::prelude::*;
use laravel::url;

#[laravel::test]
async fn the_sitemap_lists_the_pages_and_every_article(app: Application) {
    let response = app.get("/prezet_sitemap.xml").await;
    response
        .assert_ok()
        .assert_header("content-type", "application/xml; charset=utf-8");
    let sitemap = response.text();

    for page in ["/", "/articles", "/projects", "/about"] {
        assert!(
            sitemap.contains(&format!("<loc>{}</loc>", url::to(page))),
            "the sitemap is missing `{page}`"
        );
    }

    for article in content::articles().await.unwrap() {
        let entry = format!(
            "<loc>{}</loc>\n    <lastmod>{}</lastmod>",
            url::to(&format!("/{}", article.slug)),
            article.front.date,
        );

        assert!(sitemap.contains(&entry), "the sitemap is missing `{}`", article.slug);
    }
}

#[laravel::test]
async fn every_page_in_the_sitemap_exists(app: Application) {
    let response = app.get("/prezet_sitemap.xml").await;
    let sitemap = response.text();
    let base = url::to("/");

    for location in sitemap.split("<loc>").skip(1) {
        let location = location.split("</loc>").next().unwrap();
        let path = format!(
            "/{}",
            location
                .trim_start_matches(base.trim_end_matches('/'))
                .trim_start_matches('/')
        );

        let status = app.get(&path).await.status();

        assert!(
            status.is_success(),
            "the sitemap lists `{path}`, which responds with {status}"
        );
    }
}
