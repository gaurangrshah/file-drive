# File Drive

A file management application with organization-based access control, favorites, and soft-delete functionality.

**Production:** https://file-drive-eight.vercel.app/

## Tech Stack

- **Frontend:** Next.js 14, React 18, Tailwind CSS
- **Backend:** Convex (real-time database + file storage)
- **Auth:** Clerk (organizations, roles)
- **UI:** Radix UI, Lucide icons
- **Deployment:** Vercel
- **Analytics:** Umami (experiments team)

## Features

- Multi-tenant file storage (organization-based)
- File upload with type validation (images, PDFs, CSV, Markdown)
- File size limits (10MB max)
- Favorites system
- Soft delete with restore capability
- Role-based access (admin/member)
- Real-time updates via Convex

## Security

- Content Security Policy (CSP) headers
- X-Frame-Options, X-Content-Type-Options
- Webhook signature verification (Svix)
- File type and size validation
- Optimized middleware matcher (reduces Vercel edge costs)

## Getting Started

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env.local
   # Add your Convex and Clerk credentials
   ```

3. **Start Convex:**
   ```bash
   npx convex dev
   ```

4. **Start Next.js:**
   ```bash
   pnpm dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Roadmap

### v2.0 - Notes AI Integration

Create a unified platform by integrating file-drive with [notes-ai](../notes-ai), combining file management with AI-powered note-taking:

**Planned Features:**
- [ ] Link files to notes (attach PDFs, images to note entries)
- [ ] AI-powered file summarization (extract key points from uploaded documents)
- [ ] Unified search across files and notes
- [ ] File previews embedded in notes
- [ ] Shared organization context between both apps
- [ ] Common authentication layer

**Architecture Considerations:**
- Evaluate migrating from Convex to SQLite for self-hosted deployment
- Consider deploying own Convex instance for data sovereignty
- Unified API layer for both file and note operations

## License

MIT
