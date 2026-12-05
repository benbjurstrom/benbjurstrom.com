use std::cmp::Reverse;

use laravel::head::schema::{BlogPosting, Person};
use laravel::head::{Head, OgImage, OgType};
use laravel::time::civil::Date;
use laravel::url;
use prezet::Entry;
use serde::{Deserialize, Serialize};

/// The site-wide social image, for articles without their own...
const DEFAULT_IMAGE: &str = "/ogimage.png";

/// The front matter of an article in `resources/js/pages/Articles`.
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub struct Article {
    pub title: String,
    pub date: Date,
    pub topic: Topic,
    pub excerpt: String,
    pub image: Option<String>,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Deserialize, Serialize)]
pub enum Topic {
    Laravel,
    #[serde(rename = "AI & Search")]
    AiAndSearch,
    Creator,
}

/// What a list of articles shows for each one.
#[derive(Debug, Serialize)]
pub struct ArticleSummary {
    pub slug: String,
    pub title: String,
    pub excerpt: String,
    pub topic: Topic,
    pub date: String,
    pub year: i16,
    pub minutes: usize,
}

/// Every article, newest first.
pub async fn articles() -> laravel::Result<Vec<Entry<Article>>> {
    let mut articles = prezet::entries::<Article>().await?.to_vec();

    articles.sort_by_key(|article| Reverse(article.front.date));

    Ok(articles)
}

impl From<&Entry<Article>> for ArticleSummary {
    fn from(article: &Entry<Article>) -> Self {
        Self {
            slug: article.slug.clone(),
            title: article.front.title.clone(),
            excerpt: article.front.excerpt.clone(),
            topic: article.front.topic,
            date: article.front.date.strftime("%b %-d, %Y").to_string(),
            year: article.front.date.year(),
            minutes: article.minutes(),
        }
    }
}

impl From<&Article> for Head {
    fn from(article: &Article) -> Self {
        let image = article.image.as_deref().unwrap_or(DEFAULT_IMAGE);

        let mut posting = BlogPosting::new()
            .headline(&article.title)
            .description(&article.excerpt)
            .image(url::to(image))
            .author(
                Person::new()
                    .name("Ben Bjurstrom")
                    .url("https://benbjurstrom.com")
                    .image(url::to("/images/benbjurstrom.webp")),
            );

        if let Ok(published) = article.date.in_tz("UTC") {
            posting = posting.date_published(published.timestamp());
        }

        Head::new()
            .title(&article.title)
            .description(&article.excerpt)
            .og_type(OgType::Article)
            .og_image(OgImage::new(image))
            .schema(posting)
    }
}
