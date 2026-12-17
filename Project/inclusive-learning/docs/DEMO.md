# Judge demo (about 6 minutes)
Start: `npm start`, open http://localhost:3000.
1. **Teacher creates a profile, records progress:** log in `teacher` → Progress → *+ New child profile* → add a Maths score. Point out the low-score alert on Home.
2. **Migrant relocation:** select Anbu K. → type a new school → *Record relocation*. Previous school and all scores remain. Log in as `parent` to show the same history.
3. **Offline resources:** log in `student` → Resources → *Download for offline* on two items → click the Online pill to go Offline → open them; a non-downloaded one is blocked.
4. **Offline sync:** as `teacher`, click Offline, add a score (header shows "1 pending"), click Online. It syncs.
5. **Mentor match:** Mentors → Maths, Tamil, Sat, visual → top match → Book.
6. **Language bridge:** `parent` → Language → தமிழ் → *Read aloud*.
7. **Confidential support:** `student` → Support → Anonymous → submit, note reference. Log in `teacher` → Support → status "In review".

## Pitch
Problem: migrant and disadvantaged children lose records, support and continuity when they move. Solution: one shared, consent-aware record plus mentors, free resources, activities, confidential support and Tamil/English communication. Innovation: record continuity across schools, offline-first sync, plain-language parent messages. Feasibility: standard web stack, ~₹800 to run. Future: React/PostgreSQL, registration with parental consent, SMS/WhatsApp reminders, real translation.
