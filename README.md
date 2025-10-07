# Doctors Search POC (Algolia + Next.js + API)

This is a **proof of concept (POC)** built using **Next.js (App Router)** and **Algolia Search**, where users can search for doctors by name or related attributes.  
Instead of directly using Algolia’s frontend search components, this version demonstrates fetching results **via API calls** using **Axios**.

---

## Features

- Search doctors by name
- Fetch data using Axios API calls
- Styled with Tailwind CSS
- Type-safe using TypeScript
- Securely uses environment variables for Algolia credentials
- Clean separation of frontend (UI) and backend (API logic)

---

## Tech Stack

| Layer         | Technology                                     |
| ------------- | ---------------------------------------------- |
| Frontend      | Next.js (App Router, TypeScript, Tailwind CSS) |
| Backend       | Node.js + Next.js API Routes                   |
| Search Engine | Algolia Search                                 |
| HTTP Client   | Axios                                          |

---


---

## Environment Variables

Create a `.env.local` file in the root directory and add the following keys:

```bash
NEXT_PUBLIC_ALGOLIA_ADMIN_KEY=YOUR_ALGOLIA_ADMIN_API_KEY
NEXT_PUBLIC_ALGOLIA_APP_ID=YOUR_ALGOLIA_APP_ID
NEXT_PUBLIC_ALGOLIA_SEARCH_KEY=YOUR_ALGOLIA_SEARCH_KEY
NEXT_PUBLIC_ALGOLIA_INDEX_NAME=YOUR_ALGOLIA_INDEX_NAME
````

> **Note:**
>
> - `NEXT_PUBLIC_*` keys are used **client-side** for initialization.

---


## Running the Project

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start development server**

   ```bash
   npm run dev
   ```

3. Open your browser and visit
   👉 [http://localhost:3000](http://localhost:3000)

---

## License

This project is open-source and available under the **MIT License**.

---

**Author:** [Anas Mullappally](https://github.com/)
_Built with Next.js, Algolia, and a love for clean code._
