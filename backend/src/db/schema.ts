import { pgTable, serial, text, varchar, timestamp, integer, boolean } from 'drizzle-orm/pg-core';

// Users table (both admin and students)
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  password: text('password').notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  role: varchar('role', { length: 50 }).notNull(), // 'admin' or 'student'
  avatar: text('avatar'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Courses table
export const courses = pgTable('courses', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  instructor: varchar('instructor', { length: 255 }),
  duration: varchar('duration', { length: 50 }),
  level: varchar('level', { length: 50 }), // beginner, intermediate, advanced
  thumbnail: text('thumbnail'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Videos table (for course content)
export const videos = pgTable('videos', {
  id: serial('id').primaryKey(),
  courseId: integer('course_id').references(() => courses.id).notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  url: text('url').notNull(),
  duration: varchar('duration', { length: 50 }),
  order: integer('order').notNull(),
});

// Notes/Materials table
export const notes = pgTable('notes', {
  id: serial('id').primaryKey(),
  courseId: integer('course_id').references(() => courses.id).notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  fileUrl: text('file_url').notNull(),
  fileType: varchar('file_type', { length: 50 }),
});

// Enrollments (students enrolled in courses)
export const enrollments = pgTable('enrollments', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').references(() => users.id).notNull(),
  courseId: integer('course_id').references(() => courses.id).notNull(),
  enrolledAt: timestamp('enrolled_at').defaultNow().notNull(),
  progress: integer('progress').default(0),
  completed: boolean('completed').default(false),
});

// Video progress tracking
export const videoProgress = pgTable('video_progress', {
  id: serial('id').primaryKey(),
  studentId: integer('student_id').references(() => users.id).notNull(),
  videoId: integer('video_id').references(() => videos.id).notNull(),
  watchedSeconds: integer('watched_seconds').default(0),
  completed: boolean('completed').default(false),
  lastWatched: timestamp('last_watched').defaultNow(),
});
