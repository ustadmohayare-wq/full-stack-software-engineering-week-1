# Week 1 — Design Document and Communities Module

This ZIP contains the Week 1 design document and a NestJS Communities module.

## Files

- `docs/design.md` — user stories, platform/community roles, five core entities, and API table.
- `src/core/communities/` — module, controller, service, Community type, and create DTO.

## Add to your repository

Copy the `docs/` and `src/` folders into the root of your existing `full-stack-software-engineering` repository. If your project already has a `src/app.module.ts` (or another root module), import `CommunitiesModule` there:

```ts
import { CommunitiesModule } from './core/communities/communities.module';

@Module({
  imports: [CommunitiesModule],
})
export class AppModule {}
```

Keep any imports already present in your root module. This implementation assumes a NestJS application with `@nestjs/common` installed and TypeScript decorator support configured.

## Test the endpoints

Start your NestJS server using the start command configured in your project. The examples below assume it runs at `http://localhost:3000`.

Create a community:

```bash
curl -X POST http://localhost:3000/api/communities \
  -H "Content-Type: application/json" \
  -d '{"name":"Tech Learners","description":"A place to learn technology together","type":"Education"}'
```

List all communities:

```bash
curl http://localhost:3000/api/communities
```

Search by name:

```bash
curl "http://localhost:3000/api/communities?search=tech"
```

Get one community (replace `COMMUNITY_ID` with the ID returned by POST):

```bash
curl http://localhost:3000/api/communities/COMMUNITY_ID
```

Check the not-found response:

```bash
curl -i http://localhost:3000/api/communities/not-a-real-id
```

Expected status: `404 Not Found`.

## Important

The service stores communities in a private in-memory array. Data is intentionally lost when the server restarts. The controller calls service methods rather than accessing storage directly, so the service's storage implementation can later be replaced with MongoDB without changing the controller routes.
