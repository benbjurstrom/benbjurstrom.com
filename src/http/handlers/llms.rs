use std::fmt::Write;

use laravel::prelude::*;
use laravel::url;

use crate::content;

/// The site's `/llms.txt`, which points language models at a Markdown copy of every article: https://llmstxt.org
pub async fn show() -> laravel::Result<Response> {
    let mut index = String::from(
        "# Ben Bjurstrom\n\n\
         > Ben Bjurstrom is a Laravel developer in Southern California writing about Laravel, AI tooling, and tech. \
         Every article below links to a plain Markdown copy of its full text.\n\n\
         ## Articles\n\n",
    );

    for article in content::articles().await? {
        let _ = writeln!(
            index,
            "- [{}]({}): {}",
            article.front.title,
            url::to(&format!("/{}.md", article.slug)),
            article.front.excerpt,
        );
    }

    Ok(index.with_header("content-type", "text/plain; charset=utf-8"))
}
