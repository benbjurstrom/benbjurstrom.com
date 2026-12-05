use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;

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

pub async fn show(Params(slug): Params<String>) -> laravel::Result<Page> {
    let articles = content::articles().await?;
    let position = articles.iter().position(|article| article.slug == slug).or_abort(404)?;
    let article = &articles[position];

    let newer = position
        .checked_sub(1)
        .map(|index| ArticleSummary::from(&articles[index]));
    let older = articles.get(position + 1).map(ArticleSummary::from);

    head::merge(&article.front);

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
