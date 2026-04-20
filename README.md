# TravelTrucks

TravelTrucks is a camper rental web application built with Next.js. The app lets users browse available campers, filter the catalog, open camper details, view photos and reviews, and send a booking request.

## Features

- Home page with a hero banner and a call-to-action button.
- Camper catalog loaded from the backend API.
- Backend filtering by location, body type, engine type, and transmission type.
- Paginated catalog loading with a `Load more` button.
- Camper detail page opened from catalog cards in a new browser tab.
- Camper image gallery built with Swiper.
- User reviews with a five-star rating scale.
- Booking form connected to the backend booking endpoint.
- Success and error toast notifications for booking requests.
- Loading states for async routes.

## Tech Stack

- Next.js
- TypeScript
- React
- Next.js App Router
- TanStack Query
- CSS Modules
- Swiper
- React Icons

## API

The project uses the Campers API:

```text
https://campers-api.goit.study
```

Main endpoints:

- `GET /campers`
- `GET /campers/{camperId}`
- `GET /campers/{camperId}/reviews`
- `POST /campers/{camperId}/booking-requests`

## Routes

```text
/                  Home page
/catalog           Camper catalog
/catalog/[id]      Camper details
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the app in your browser:

```text
http://localhost:3000
```

## Production Build

```bash
npm run build
```

## Start Production Server

```bash
npm run start
```

## Lint

```bash
npm run lint
```

## Deployment

The project can be deployed to Vercel or Netlify.

For Vercel:

1. Push the project to a GitHub repository.
2. Import the repository in Vercel.
3. Deploy the project.

## Author

Created by Ihar.
