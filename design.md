# Core Design Document

## 1. User Stories

1. As a visitor, I want to view all communities so that I can discover groups I may want to join.
2. As a visitor, I want to search communities by name so that I can find a relevant community quickly.
3. As a visitor, I want to view one community by its ID so that I can read its full description.
4. As a signed-in user, I want to create a community so that I can bring people with a shared interest together.
5. As a community member, I want to see the community's name, description, and type so that I understand its purpose.
6. As a community admin, I want to manage my community's information so that its details remain accurate.
7. As a platform admin, I want to oversee communities so that the platform remains safe and well organised.

## 2. Roles

### Platform-level roles
- **Platform Admin:** Oversees the whole platform, manages users and communities, and handles reports.
- **User:** A registered platform account that can discover communities and create or join communities.

### Community-level roles
- **Community Admin/Owner:** Creates and manages a specific community and its membership.
- **Moderator:** Helps enforce the community rules and supports the community admin.
- **Member:** Participates in the community and accesses its member features.

A user's platform role is separate from their role inside an individual community. A user may be a member in one community and an admin in another.

## 3. Entities

The core domain uses these five entities. The Week 1 implementation builds only the Communities module; the other entities are included in the design for later modules.

### User
- `id: string` — unique user identifier
- `name: string` — user's display name
- `email: string` — unique email address
- `passwordHash: string` — securely stored password hash
- `platformRole: "USER" | "PLATFORM_ADMIN"`
- `createdAt: Date` — account creation date

### Community
- `id: string` — unique community identifier
- `name: string` — community name
- `description: string` — what the community is about
- `type: string` — community category or type
- `createdAt: Date` — creation date

### Membership
- `id: string` — unique membership identifier
- `userId: string` — reference to a User
- `communityId: string` — reference to a Community
- `role: "ADMIN" | "MODERATOR" | "MEMBER"` — role in that community
- `joinedAt: Date` — date the user joined

### Post
- `id: string` — unique post identifier
- `communityId: string` — community containing the post
- `authorId: string` — User who created the post
- `content: string` — post text
- `createdAt: Date` — post creation date

### Comment
- `id: string` — unique comment identifier
- `postId: string` — Post being commented on
- `authorId: string` — User who wrote the comment
- `content: string` — comment text
- `createdAt: Date` — comment creation date

## 4. API

Base path: `/api`

| Method | Endpoint | Purpose | Expected response |
|---|---|---|---|
| GET | `/communities` | List all communities; optional `?search=name` filters by community name | `200 OK` with an array |
| GET | `/communities/:id` | Get one community by ID | `200 OK`; `404 Not Found` if missing |
| POST | `/communities` | Create a community | `201 Created` with the created community |
| GET | `/communities/:id/members` | List community members (planned) | `200 OK` with an array |
| POST | `/communities/:id/join` | Join a community (planned) | `201 Created` or `200 OK` |
| GET | `/communities/:id/posts` | List community posts (planned) | `200 OK` with an array |
| POST | `/communities/:id/posts` | Create a post (planned) | `201 Created` |

### Week 1 scope

Only the first three endpoints are implemented in this assignment. Community records are held in an in-memory array in `CommunitiesService`. They are lost when the server restarts. In Week 2, the service can be changed to use MongoDB while keeping the controller's HTTP routes and behaviour unchanged.
