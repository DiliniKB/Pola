# Service layer

The only code that talks to the database. Pages, server components and API
route handlers call functions here, never Prisma directly.

Why: separation of concerns. Moving the order logic to another service later
(for example Spring Boot) then means swapping this module, not rewriting pages.

Services arrive with their milestones: catalog (1.6), cart (2.3), orders (3.4).
