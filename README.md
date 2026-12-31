# React Jobs

A job board built with React, React Router, Tailwind CSS, and a local JSON Server API. Browse job descriptions, add a listing, and edit or delete it from its detail page.

## Run locally

Use Node.js 22.12 or newer. From the repository root, install dependencies and start the API.

```sh
npm ci
npm run server
```

Leave that terminal running. In a second terminal in the same folder, run `npm run dev` and open the URL printed by Vite. The frontend expects the API at [http://localhost:8000/jobs](http://localhost:8000/jobs). If listings are missing, check that endpoint first.

## Try the job board

1. The home page previews three listings. Open **Jobs** to browse the full list.
2. Select a job to see its salary range, location, description, and company contact details.
3. Choose **Add Job** and submit a sample role. Reopen it and choose **Edit Job** to change the description.
4. Delete the sample and confirm the prompt. Check the list after reloading to verify the result.

JSON Server writes changes to [src/jobs.json](src/jobs.json). Use a local copy for experiments. The delete screen displays a success message even after a canceled prompt, so check the list for the actual result.

## Source

[App.jsx](src/App.jsx) defines the routes and sends POST, PUT, and DELETE requests. [JobListings.jsx](src/Components/JobListings.jsx) fetches the list and [Job.jsx](src/Pages/Job.jsx) loads an individual job by ID.

Run `npm run lint` for static checks and `npm run build` for the production frontend. A standalone deployment needs an API reachable at the configured address.
