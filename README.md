# Project Overview
This project is a personal library database with read, write, delete, and edit (CRUD) operations. This means the project utilizes an external database that will hold information even when the user switches systems or clears their browser's cache.

# Database Choice
I chose to use "supabase.com" as my database. This database is free and all you need to do is create an account. This database also has more friendly UI than base PostgreSQL, making it easier to view your full table and edit it easier.
This database holds the following information: 
  - *ISBN-13*
  - *Book Title*
  - *Author's First Name*
  - *Author's Last Name*
  - *Year Published*
  - *Read/Unread*
  - *Owner's user id of the book information*

# Setup Information
**USER**: Here's a checklist to get into the database
  1. Get your issued email and password
  2. Type the email and password (case-sensitive) into the corresponding boxes
  3. Press "Log In"
  4. Scroll Down to view current book catalog

**CREATOR**: Here's a checklist to create your own Supabase database (this will not contain any information from this project):
  1. Create or Log in to your Supabase account
  2. Click New Project
  3. Select the Free Plan
  4. Come up with a project name and password.
  5. Create a table


# Extra Project Information

------------------------------------------------------------

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
