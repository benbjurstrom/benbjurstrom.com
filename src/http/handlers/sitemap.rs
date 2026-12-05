use std::fmt::Write;

use laravel::prelude::*;
use laravel::url;

use crate::content;

/// The pages that aren't articles, which the sitemap lists before every article.
const PAGES: [&str; 4] = ["/", "/articles", "/projects", "/about"];

/// The sitemap search engines already know, at the path the PHP site served it from.
pub async fn show() -> laravel::Result<Response> {
    let articles = content::articles().await?;
    let newest = articles.first().map(|article| article.front.date.to_string());

    let mut xml = String::from(
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n\
         <urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n",
    );

    for page in PAGES {
        let lists_articles = page == "/" || page == "/articles";
        url_entry(&mut xml, page, newest.as_deref().filter(|_| lists_articles));
    }

    for article in &articles {
        url_entry(
            &mut xml,
            &format!("/{}", article.slug),
            Some(&article.front.date.to_string()),
        );
    }

    xml.push_str("</urlset>\n");

    Ok(xml.with_header("content-type", "application/xml; charset=utf-8"))
}

fn url_entry(xml: &mut String, path: &str, modified: Option<&str>) {
    let _ = write!(xml, "  <url>\n    <loc>{}</loc>\n", url::to(path));

    if let Some(modified) = modified {
        let _ = writeln!(xml, "    <lastmod>{modified}</lastmod>");
    }

    xml.push_str("  </url>\n");
}
