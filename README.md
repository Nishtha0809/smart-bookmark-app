Smart Bookmark App – Issues Faced & Solutions

During the development of the Smart Bookmark App, I encountered several challenges and learned to resolve them effectively:

1. Authentication Listener Errors

Problem: When setting up the Supabase authentication listener, previous methods like subscription.unsubscribe() caused errors in TypeScript and didn’t clean up properly.
Solution: Updated the code to use the Supabase v2 recommended pattern for cleanup (authListener?.unsubscribe()), which fixed the errors and ensured proper listener management.

2. Duplicate useEffect Hooks

Problem: I initially had two identical useEffect hooks for checking sessions and listening to auth changes, which caused unnecessary re-renders and potential conflicts.
Solution: Consolidated the logic into a single useEffect hook, making the session check and auth listener streamlined and efficient.

3. Realtime Bookmark Updates

Problem: Realtime updates for bookmarks were not working properly across multiple tabs due to outdated Supabase subscription methods.
Solution: Switched to the new Supabase v2 Realtime channel API, which correctly listens to insert and delete events for bookmarks, updating the UI instantly.

4. User Interface Styling

Problem: The initial UI was basic and lacked clarity, making it look unprofessional.
Solution: Implemented Tailwind CSS for clean, modern styling. This included cards, buttons with hover effects, responsive spacing, shadows, and focus states to improve usability and appearance.

5. Bookmark Access Control

Problem: Ensuring that each user could only access their own bookmarks required setting up secure database policies.
Solution: Enabled Row Level Security (RLS) in Supabase and created policies so that users could only select, insert, and delete their own bookmarks.
