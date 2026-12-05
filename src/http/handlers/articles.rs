use laravel::head::{self, Head, Link};
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use laravel::url;

use crate::content::{self, ArticleSummary};

pub async fn index() -> laravel::Result<Page> {
    let articles: Vec<ArticleSummary> = content::articles().await?.iter().map(Into::into).collect();

    head::merge(
        Head::new()
            .title("Articles")
            .description("All of my posts on Laravel, AI tooling, and tech, in chronological order."),
    );

    Ok(inertia::render("Articles/Index", props! { articles }))
}

pub async fn show(slug: &str) -> laravel::Result<Page> {
    let articles = content::articles().await?;
    let position = articles.iter().position(|article| article.slug == slug).or_abort(404)?;
    let article = &articles[position];

    let newer = position
        .checked_sub(1)
        .map(|index| ArticleSummary::from(&articles[index]));
    let older = articles.get(position + 1).map(ArticleSummary::from);

    head::merge(&article.front);
    head::merge(
        Head::new().link(Link::new("alternate", url::to(&format!("/{slug}.md"))).attr("type", "text/markdown")),
    );

    Ok(inertia::render(
        &article.component,
        props! {
            article => ArticleSummary::from(article),
            headings => &article.headings,
            newer,
            older,
        },
    ))
}
