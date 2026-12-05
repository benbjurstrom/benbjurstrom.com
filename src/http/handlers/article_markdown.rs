use laravel::prelude::*;
use laravel::url;

use crate::content;

/// An article as plain Markdown, for AI agents and other readers that don't run JavaScript.
pub async fn show(slug: &str) -> laravel::Result<Response> {
    let articles = content::articles().await?;
    let article = articles.iter().find(|article| article.slug == slug).or_abort(404)?;

    let markdown = format!(
        "# {title}\n\n> {excerpt}\n\nBy Ben Bjurstrom, published {date}. Read it on the web at {url}.\n\n{body}",
        title = article.front.title,
        excerpt = article.front.excerpt,
        date = article.front.date,
        url = url::to(&format!("/{slug}")),
        body = article.body.trim_start(),
    );

    Ok(markdown.with_header("content-type", "text/markdown; charset=utf-8"))
}
