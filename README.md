# EventHub

A standalone Angular 21 application for a student association. Visitors can browse campus activities, filter by category, open event details and save favorites during the current visit.

## Requirements

- Node.js 22.12+ or 24.x (a supported Angular 21 release)
- npm
- Angular 21.2, TypeScript 5.9 and RxJS 7.8

## Run locally

```sh
npm ci
npm start
```

Open http://localhost:4200. The development server redirects the home page to `/events`.

```sh
npm run build
npm test -- --watch=false
```

## Components

- **Header** displays the brand, navigation and favorite count. The active navigation link is highlighted.
- **EventList** owns the event list and selected category signals. It filters the displayed cards and handles favorite changes.
- **EventCard** receives an event and favorite state through inputs. It emits a favorite change and links to the details page.
- **EventDetails** reads the route ID and displays the matching event or a missing-event message.
- **NotFound** handles unknown URLs and provides a link back to the catalog.
- **About** introduces the association's catalog and is loaded on demand.

## Features

- Six local events across Workshop, Talk and Sport, including three free events
- Category filters, an empty state and a favorites page with a live count
- Standalone components, signals, input and output bindings, built-in date and currency pipes
- Routes for `/events`, `/events/:id`, `/favorites`, `/about` and unknown paths
- Lazy loading for About and responsive layouts for desktop and mobile
- Original local SVG illustrations

Favorites are held in memory and reset when the page is refreshed. Event data is defined in `src/app/events.ts`.

## Screenshots

![Event catalog](docs/screenshots/catalog.png)

![Event details](docs/screenshots/details.png)

![About page](docs/screenshots/about.png)

## Demonstration

1. Open `/events` and select Workshop, Talk or Sport. Select All to restore the catalog.
2. Add an event to favorites, open Favorites and remove it to see the empty state.
3. Open View details on a card. Visit `/events/999` to see the missing-event message.
4. Visit an unknown URL to see the not-found page. Use the navigation to check the active link.
5. Open the browser Network panel, then select About for the first time. The About component is requested as a separate JavaScript chunk.
