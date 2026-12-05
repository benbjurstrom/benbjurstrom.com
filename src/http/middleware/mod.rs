mod handle_inertia_requests;

use laravel::head::{self, Head};
use laravel::http::{Next, middleware};
use laravel::prelude::*;
use laravel::url;

pub use handle_inertia_requests::HandleInertiaRequests;

/// Gives every page an `og:url` matching its canonical URL, which the head defaults can't express...
#[middleware]
pub async fn open_graph_url(request: Request, next: Next) -> Response {
    head::merge(Head::new().meta("og:url", url::to(request.uri().path())));

    next.run(request).await
}
