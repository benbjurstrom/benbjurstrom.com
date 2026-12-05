# benbjurstrom.com

Source code for my personal website and blog at [benbjurstrom.com](https://benbjurstrom.com).

## Stack

- [Laravel for Rust](https://laravel.com/rust/docs)
- [Prezet](https://prezet.com) for MDX articles (`resources/js/pages/Articles/`)
- [Inertia.js](https://inertiajs.com), React, TypeScript, and [Tailwind CSS](https://tailwindcss.com)
- Deployed on [Laravel Cloud](https://cloud.laravel.com)

No database is required—articles live in the repo as MDX files, sessions use cookies, and cache runs in memory.

## Local Development

```sh
cp .env.example .env
npm install
npm run dev
```

Run tests and checks:

```sh
cargo test
npm run types:check
npm run check
```

## License

The source code for this site is open-sourced under the [MIT license](LICENSE.md).
