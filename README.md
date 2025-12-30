🎬 Movie App Reloaded 

A full-stack application built to explore authentication flows, data ownership, caching strategies, and scalable state management using React and Node.js.

The project emphasizes architectural clarity and intentional trade-offs, prioritizing predictable behavior and maintainability over feature breadth.

✨ Core Capabilities
	•	Authenticated user flow with protected API routes
	•	Movie and TV browsing via third-party API integration
	•	User-specific saved movie lists
	•	Centralized client-side state management
	•	Backend authorization middleware
	•	Robust routing and fallback handling
  
Centralized State Ownership

Shared data (movies, TV shows, auth state) is managed centrally via context rather than duplicated across components. This enforces a single source of truth, reducing bugs caused by inconsistent state across routes.

Local component state is reserved strictly for ephemeral UI concerns.

Fetch Policy & Caching

Instead of refetching on every navigation event, the application caches data for the duration of a session. This approach:
	•	Improves perceived performance
	•	Reduces API usage
	•	Avoids unnecessary loading states
Authentication & Security

Authentication state is decoupled from persistence.
JWTs are stored in localStorage only for persistence, while application state determines access control. Protected routes and backend middleware enforce authorization consistently across the stack.

🛠 Debugging & Problem-Solving

Key challenges addressed:
	•	Eliminated routing bugs caused by mismatched auth state and persisted tokens by enforcing a single authoritative auth source.
	•	Prevented duplicate API requests caused by component lifecycle events through centralized fetch control.
	•	Resolved async state timing issues by moving fetch and loading responsibility into the data layer rather than UI components.

These problems highlighted the importance of state ownership boundaries and defensive design in React applications.

🔁 What I’d Improve Next
	•	Implement cache expiration and background revalidation
	•	Add request retries and improved error boundaries
	•	Expand backend validation and authorization rules
	•	Introduce basic test coverage for reducers and API endpoints

🎯 Project Intent

This project serves as:
	•	A demonstration of full-stack data flow
	•	An exploration of React architectural patterns
	•	A practical exercise in debugging real-world issues

It reflects iterative experimentation and refactoring rather than a linear build process.

Tech Stack

Frontend
	•	React
	•	React Router
	•	Context API
	•	Axios
	•	Bootstrap

Backend
	•	Node.js
	•	Express
	•	MongoDB / Mongoose
	•	JWT Authentication
