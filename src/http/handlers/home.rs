use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};

use crate::content::{self, ArticleSummary};

const RECENT_ARTICLES: usize = 5;

pub async fn show() -> laravel::Result<Page> {
    let articles = content::articles().await?;
    let article_count = articles.len();
    let recent: Vec<ArticleSummary> = articles.iter().take(RECENT_ARTICLES).map(Into::into).collect();

    head::merge(Head::new().title("Laravel Developer"));

    Ok(inertia::render(
        "Home",
        props! { articles => recent, articleCount => article_count },
    ))
}
