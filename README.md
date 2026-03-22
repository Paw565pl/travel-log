# Travel Log

![Bun](https://img.shields.io/badge/Bun-%23000000.svg?style=for-the-badge&logo=bun&logoColor=white)
![Nuxt JS](https://img.shields.io/badge/Nuxt-002E3B?style=for-the-badge&logo=nuxt&logoColor=#00DC82)
![Postgres](https://img.shields.io/badge/postgres-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white)
![Amazon S3](https://img.shields.io/badge/Amazon%20S3-FF9900?style=for-the-badge&logo=amazons3&logoColor=white)

## What is it?

Keep track of your travels and adventures with this simple travel log app. Add locations, photos, and notes to create a digital journal of your journeys. This app was created primarly to develop my skills in full-stack development using Nuxt.

## How to run it locally?

1. Clone the repository
2. Run docker services

   ```sh
   docker compose -f docker-compose.dev.yaml up -d
   ```

3. Install dependencies

   ```sh
   bun install
   ```

4. Run the app

   ```sh
   bun run dev
   ```

That's all! Now simply hit [http://localhost:3000](http://localhost:3000) and enjoy the app.
