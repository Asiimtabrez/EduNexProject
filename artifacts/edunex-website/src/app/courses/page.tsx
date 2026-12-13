import { redirect } from 'next/navigation';
import { isCourseMode } from '@/lib/courses';

export default async function CoursesIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const { mode } = await searchParams;
  const targetMode = mode && isCourseMode(mode) ? mode : 'regular';
  redirect(`/courses/${targetMode}`);
}
