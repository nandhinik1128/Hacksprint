-- PostgreSQL design (target). Fictional data only. Not yet wired into the server.
CREATE TABLE users(id SERIAL PRIMARY KEY, username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN('Admin','Teacher','Parent','Mentor','Student')), pref_lang TEXT DEFAULT 'English');
CREATE TABLE children(id SERIAL PRIMARY KEY, name TEXT NOT NULL, grade INT, school TEXT, home_lang TEXT, consent_health BOOLEAN DEFAULT FALSE);
CREATE TABLE child_guardians(child_id INT REFERENCES children, user_id INT REFERENCES users, relation TEXT, PRIMARY KEY(child_id,user_id));
CREATE TABLE scores(id SERIAL PRIMARY KEY, child_id INT REFERENCES children, subject TEXT, score INT CHECK(score BETWEEN 0 AND 100), recorded_by INT REFERENCES users, recorded_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE observations(id SERIAL PRIMARY KEY, child_id INT REFERENCES children, author_id INT REFERENCES users, body TEXT NOT NULL, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE health_followups(id SERIAL PRIMARY KEY, child_id INT REFERENCES children, note TEXT, consent_given BOOLEAN NOT NULL, due_on DATE);
CREATE TABLE school_transitions(id SERIAL PRIMARY KEY, child_id INT REFERENCES children, from_school TEXT, to_school TEXT, moved_on DATE);
CREATE TABLE attendance(child_id INT REFERENCES children, day DATE, present BOOLEAN, PRIMARY KEY(child_id,day));
CREATE TABLE mentors(id SERIAL PRIMARY KEY, user_id INT REFERENCES users, subjects TEXT[], languages TEXT[], days TEXT[], style TEXT);
CREATE TABLE sessions(id SERIAL PRIMARY KEY, mentor_id INT REFERENCES mentors, child_id INT REFERENCES children, day TEXT, status TEXT DEFAULT 'Booked', feedback TEXT);
CREATE TABLE resources(id SERIAL PRIMARY KEY, title TEXT, subject TEXT, grade INT, kind TEXT, url TEXT, uploaded_by INT REFERENCES users);
CREATE TABLE saved_resources(user_id INT REFERENCES users, resource_id INT REFERENCES resources, PRIMARY KEY(user_id,resource_id));
CREATE TABLE activities(id SERIAL PRIMARY KEY, title TEXT, category TEXT, location TEXT, starts_on DATE);
CREATE TABLE registrations(activity_id INT REFERENCES activities, user_id INT REFERENCES users, PRIMARY KEY(activity_id,user_id));
CREATE TABLE announcements(id SERIAL PRIMARY KEY, body_en TEXT, body_ta TEXT, simple_en TEXT, simple_ta TEXT, posted_by INT REFERENCES users);
CREATE TABLE support_requests(ref TEXT PRIMARY KEY, category TEXT CHECK(category IN('Academic','Personal','Bullying','Financial')), body TEXT, status TEXT DEFAULT 'New', anonymous BOOLEAN, submitted_by INT REFERENCES users NULL); -- NULL when anonymous
CREATE TABLE notifications(id SERIAL PRIMARY KEY, user_id INT REFERENCES users, kind TEXT, body TEXT, read BOOLEAN DEFAULT FALSE, created_at TIMESTAMPTZ DEFAULT now());
CREATE TABLE sync_records(op_id TEXT PRIMARY KEY, user_id INT REFERENCES users, applied_at TIMESTAMPTZ DEFAULT now());
