---
name: authentication
description: 'Add authentication to Next.js apps. Use for OAuth sign-in, sign-up, sessions, protected routes, route guards, callbacks, logout, and auth UI.'
argument-hint: 'Describe the Next.js authentication flow you want to add'
---

# Authentication Skill for Next.js Apps

## When to Use
Use this skill when you need to add or improve authentication in a Next.js app. It is best for OAuth-first implementations, but it can also guide email/password or magic-link flows later.

Trigger phrases include:
- auth
- authentication
- sign in
- sign up
- OAuth
- sessions
- protected routes
- route guards
- logout
- callback handling

## Goal
Build a safe, usable auth flow that includes:
- Provider selection and setup
- Environment variable wiring
- Sign-in and sign-up entry points
- Callback and redirect handling
- Session persistence
- Protected pages and server/client route checks
- Logout and account switching
- Error and loading states

## Procedure
1. Confirm the auth strategy.
   - Prefer OAuth for the first version unless the request explicitly asks for another flow.
   - Decide whether the app needs Google, GitHub, or another provider.
   - Keep the flow generic enough to support future email/password or magic-link auth.

2. Map the required screens and routes.
   - Sign-in page
   - Sign-up page, if needed
   - Callback or redirect route
   - Protected app area
   - Logout action
   - Optional account/settings page

3. Define the auth data model.
   - User identity fields
   - Provider account linkage
   - Session shape
   - Redirect destinations
   - Authorization flags for protected content

4. Add configuration and secrets.
   - Document the required environment variables.
   - Separate public and server-only values.
   - Verify callback URLs match the local and production domains.

5. Implement the auth flow.
   - Add provider buttons or equivalent entry points.
   - Handle loading and error states.
   - Persist the session across refreshes.
   - Redirect users after login and logout.

6. Protect routes and actions.
   - Block unauthenticated access where needed.
   - Show a clear fallback when a user is not signed in.
   - Make sure server-side and client-side checks agree.

7. Keep the UI trustworthy.
   - Show the current user clearly.
   - Make logout easy to find.
   - Avoid confusing duplicate sign-in prompts.
   - Explain why a page is protected if access is denied.

8. Validate the implementation.
   - Sign in and sign out locally.
   - Refresh protected pages to confirm session persistence.
   - Verify redirects after login and logout.
   - Confirm unauthenticated users are blocked from protected routes.
   - Check error states for invalid provider setup or missing environment variables.

## Notes
- Prefer the simplest auth stack that satisfies the app’s requirements.
- Keep the first version focused on one reliable sign-in path before adding more providers.
- If the project already has a chosen auth library, follow that library’s conventions instead of introducing a second one.
