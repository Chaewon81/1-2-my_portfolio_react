# My Portfolio React

A React portfolio project for the AI/SW Basic SPA assignment. The original static portfolio in `Course/1-1/my-portfolio` remains unchanged and is used as a content/design reference.

## Features

- React Router pages for home, about, projects, project detail, create, edit, and not found
- Supabase-backed project list/detail/create/update/delete
- Controlled form inputs and required-field validation
- Loading, error, empty, submitting, and success UI states
- Project type filter
- English/Korean interface switch with saved preference
- Reusable UI components and custom data hooks

## Screenshots

### Home

![Portfolio home page](public/screenshots/home.png)

### Projects list

![Projects list with Supabase data](public/screenshots/projects.png)

### Project detail

![Project detail with readable tools panel](public/screenshots/project-detail.png)

### Add project form

![Project create form](public/screenshots/project-form.png)

## Technology

React, Vite, React Router, Supabase, CSS

## Run locally

1. Install Node.js LTS.
2. Install dependencies:

   ```bash
   npm install
   ```

3. In the Supabase dashboard, create a project and open the SQL Editor. Run [`supabase/setup.sql`](supabase/setup.sql) to create the table and starter records.
4. Copy `.env.example` to `.env` and enter the project's URL and public publishable key (a legacy anon key also works):

   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your-public-key
   ```

5. Start the local site:

   ```bash
   npm run dev
   ```

6. Open the local address printed by Vite.

## Supabase policy note

The SQL setup uses an open policy so the assignment can demonstrate CRUD without adding login/authentication. Anyone with access to the deployed app can read, add, edit, and delete these project records. Use only public, non-sensitive sample content. For a real portfolio, add authentication and restrict write access before publishing.

Never commit `.env`. The repository's `.gitignore` excludes `.env` and `.env.*`; set the same environment variables in the deployment dashboard.

## Assignment submission

- Source repository: [Chaewon81/1-2-my_portfolio_react](https://github.com/Chaewon81/1-2-my_portfolio_react)
- Deployed site: [my-portfolio-react-one-sage.vercel.app](https://my-portfolio-react-one-sage.vercel.app)
