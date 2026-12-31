# Umoja Community Design

## User Stories
1. As a visitor, I want to view communities so that I can find one to join.
2. As a visitor, I want to search communities by name so that I can find one quickly.
3. As a member, I want to create a community so that people with my interests can meet.
4. As a member, I want to join a community so that I can take part.
5. As a member, I want to post in a community so that I can share ideas.
6. As a community admin, I want to remove bad posts so that the space stays safe.

## Roles
### Platform level
- Admin: manages all users and communities
- Member: joins and creates communities

### Community level
- Community Admin: manages one community
- Community Member: posts and comments in it

## Entities
- User: id, name, email, password, platformRole, createdAt
- Community: id, name, description, type, createdAt
- Membership: id, userId, communityId, communityRole, joinedAt
- Post: id, communityId, authorId, title, body, createdAt
- Comment: id, postId, authorId, body, createdAt

## API
| Method | Endpoint | Description | Success | Error |
|---|---|---|---|---|
| GET | /api/communities?search= | List or search communities | 200 | none |
| GET | /api/communities/:id | Get one community | 200 | 404 |
| POST | /api/communities | Create a community | 201 | none |