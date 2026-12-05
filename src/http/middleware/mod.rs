mod handle_inertia_requests;

use laravel::axum::extract::OriginalUri;
use laravel::axum::http::{Method, Uri};
use laravel::head::{self, Head};
use laravel::http::{HeaderValue, Next, middleware};
use laravel::prelude::*;
use laravel::url;

pub use handle_inertia_requests::HandleInertiaRequests;

/// Gives every page an `og:url` matching its canonical URL, which the head defaults can't express...
#[middleware]
pub async fn open_graph_url(request: Request, next: Next) -> Response {
    head::merge(Head::new().meta("og:url", url::to(request.uri().path())));

    next.run(request).await
}

/// The edge keeps a response until the next deploy purges it, and browsers always revalidate...
const EDGE_ONLY: &str = "public, must-revalidate, max-age=0, s-maxage=2592000";

/// Lets the edge cache by URL alone. Inertia asks for page data at `?_inertia=<asset version>`, so it's
/// cached apart from the HTML page; page data asked for any other way must never reach the edge.
/// Missing pages are cached too, so a bot probing the same path again doesn't wake the app...
#[middleware]
pub async fn edge_cacheable(request: Request, next: Next) -> Response {
    let (request, is_page_data_url) = without_inertia_param(request);
    let is_read = matches!(*request.method(), Method::GET | Method::HEAD);
    let uncacheable = request.header("x-inertia-partial-component").is_some()
        || (!is_page_data_url && request.header("x-inertia").is_some());

    let mut response = next.run(request).await;

    if uncacheable {
        response
            .headers_mut()
            .insert("cache-control", HeaderValue::from_static("private, no-store"));

        return response;
    }

    without_inertia_vary(&mut response);

    let status = response.status();
    if is_read
        && (status.is_success() || status == StatusCode::NOT_FOUND)
        && !response.headers().contains_key("cache-control")
    {
        response
            .headers_mut()
            .insert("cache-control", HeaderValue::from_static(EDGE_ONLY));
    }

    response
}

/// Takes `_inertia` out of the query string so the page's own URL reaches Inertia, and makes that
/// URL an Inertia request even without the header, so it never serves (or caches) HTML...
fn without_inertia_param(request: Request) -> (Request, bool) {
    let mut http = request.into_http();
    let Some(query) = http.uri().query() else {
        return (Request::from_http(http), false);
    };

    let pairs: Vec<&str> = query.split('&').collect();
    let kept: Vec<&str> = pairs
        .iter()
        .copied()
        .filter(|pair| pair.split('=').next() != Some("_inertia"))
        .collect();

    if kept.len() == pairs.len() {
        return (Request::from_http(http), false);
    }

    let path_and_query = match kept.as_slice() {
        [] => http.uri().path().to_owned(),
        kept => format!("{}?{}", http.uri().path(), kept.join("&")),
    };

    let mut parts = http.uri().clone().into_parts();
    if let Ok(path_and_query) = path_and_query.parse() {
        parts.path_and_query = Some(path_and_query);
    }
    if let Ok(uri) = Uri::from_parts(parts) {
        http.extensions_mut().insert(OriginalUri(uri.clone()));
        *http.uri_mut() = uri;
    }
    http.headers_mut().insert("x-inertia", HeaderValue::from_static("true"));

    (Request::from_http(http), true)
}

fn without_inertia_vary(response: &mut Response) {
    let varies: Vec<String> = response
        .headers()
        .get_all("vary")
        .iter()
        .filter_map(|value| value.to_str().ok())
        .flat_map(|value| value.split(','))
        .map(str::trim)
        .filter(|header| !header.is_empty() && !header.eq_ignore_ascii_case("x-inertia"))
        .map(str::to_owned)
        .collect();

    let headers = response.headers_mut();
    headers.remove("vary");

    if let Ok(value) = HeaderValue::from_str(&varies.join(", "))
        && !varies.is_empty()
    {
        headers.insert("vary", value);
    }
}
