import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  publicRoutes: ["/"],
});

export const config = {
  // Optimized matcher to reduce Vercel Edge Function invocations
  // Excludes static files, images, and Next.js internals to minimize billing
  matcher: [
    // Skip Next.js internals and static files (reduces edge function calls)
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
