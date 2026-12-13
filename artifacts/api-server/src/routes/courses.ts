import { createClerkClient } from "@clerk/backend";
import { getAuth } from "@clerk/express";
import { asc, eq } from "drizzle-orm";
import { Router, type IRouter, type NextFunction, type Request, type Response } from "express";
import { db } from "@workspace/db";
import { coursesTable } from "@workspace/db/schema";
import {
  CreateCourseBody,
  CreateCourseResponse,
  DeleteCourseParams,
  ListCoursesResponse,
  UpdateCourseBody,
  UpdateCourseParams,
  UpdateCourseResponse,
  type CourseInput,
} from "@workspace/api-zod";

const router: IRouter = Router();
const adminEmails = new Set(
  (process.env.EDUNEX_ADMIN_EMAILS ?? "edunexofficialkne@gmail.com")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
);

function toCourseResponse(course: typeof coursesTable.$inferSelect) {
  return {
    id: course.id,
    title: course.title,
    slug: course.slug,
    category: course.category,
    duration: course.duration,
    level: course.level,
    summary: course.summary,
    description: course.description,
    featured: course.featured,
    sortOrder: course.sortOrder,
  };
}

async function requireAdmin(req: Request, res: Response, next: NextFunction): Promise<void> {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({ error: "Please sign in to manage courses." });
    return;
  }

  try {
    const client = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });
    const user = await client.users.getUser(userId);
    const primaryEmail = user.emailAddresses.find(
      (email) => email.id === user.primaryEmailAddressId,
    )?.emailAddress;

    if (!primaryEmail || !adminEmails.has(primaryEmail.toLowerCase())) {
      res.status(403).json({ error: "Administrator access is required." });
      return;
    }

    next();
  } catch (error) {
    req.log.error({ err: error, userId }, "Failed to verify course administrator");
    res.status(502).json({ error: "We could not verify administrator access." });
  }
}

router.get("/courses", async (req, res): Promise<void> => {
  try {
    const courses = await db
      .select()
      .from(coursesTable)
      .orderBy(asc(coursesTable.sortOrder), asc(coursesTable.id));
    res.json(ListCoursesResponse.parse(courses.map(toCourseResponse)));
  } catch (error) {
    req.log.error({ err: error }, "Failed to list courses");
    res.status(500).json({ error: "We could not load courses right now." });
  }
});

router.post("/courses", requireAdmin, async (req, res): Promise<void> => {
  const parsed = CreateCourseBody.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: "Please check the course details and try again." });
    return;
  }

  try {
    const [course] = await db
      .insert(coursesTable)
      .values(parsed.data)
      .returning();
    res.status(201).json(CreateCourseResponse.parse(toCourseResponse(course)));
  } catch (error) {
    req.log.error({ err: error }, "Failed to create course");
    res.status(400).json({ error: "A course with that slug may already exist." });
  }
});

router.patch("/courses/:id", requireAdmin, async (req, res): Promise<void> => {
  const parsedParams = UpdateCourseParams.safeParse(req.params);
  const parsedBody = UpdateCourseBody.safeParse(req.body);

  if (!parsedParams.success || !parsedBody.success) {
    res.status(400).json({ error: "Please check the course details and try again." });
    return;
  }

  try {
    const [course] = await db
      .update(coursesTable)
      .set({ ...parsedBody.data, updatedAt: new Date() })
      .where(eq(coursesTable.id, parsedParams.data.id))
      .returning();

    if (!course) {
      res.status(404).json({ error: "Course not found." });
      return;
    }

    res.json(UpdateCourseResponse.parse(toCourseResponse(course)));
  } catch (error) {
    req.log.error({ err: error }, "Failed to update course");
    res.status(400).json({ error: "A course with that slug may already exist." });
  }
});

router.delete("/courses/:id", requireAdmin, async (req, res): Promise<void> => {
  const parsedParams = DeleteCourseParams.safeParse(req.params);

  if (!parsedParams.success) {
    res.status(400).json({ error: "Invalid course id." });
    return;
  }

  try {
    const deleted = await db
      .delete(coursesTable)
      .where(eq(coursesTable.id, parsedParams.data.id))
      .returning({ id: coursesTable.id });

    if (deleted.length === 0) {
      res.status(404).json({ error: "Course not found." });
      return;
    }

    res.status(204).send();
  } catch (error) {
    req.log.error({ err: error }, "Failed to delete course");
    res.status(500).json({ error: "We could not delete that course right now." });
  }
});

export default router;