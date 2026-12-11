import questions from "@/data/questions.json";
import { CATEGORIES, categoryOf, type Category } from "@/lib/categories";
import { getAllTopics, nameForSlug, slugify } from "@/lib/topics";
import type { Library } from "@/lib/brainy";

// One public snapshot per build. The browser never sends us a chat message.
export const dynamic = "force-static";

export async function GET() {
  const facts = new Map<string, string>();
  const counts: Partial<Record<Category, number>> = {};
  for (const question of questions) {
    const category = categoryOf(question as { name: string; category?: Category });
    if (category) counts[category] = (counts[category] ?? 0) + 1;
    const slug = slugify(question.name);
    if (!facts.has(slug)) facts.set(slug, question.fact);
  }
  const topics = await getAllTopics();
  const library: Library = {
    questionCount: questions.length,
    counts,
    categories: CATEGORIES,
    topics: topics.map(({ slug, title, excerpt, category, generated, indexable }) => ({
      slug,
      title,
      summary: generated ? facts.get(slug) ?? excerpt : excerpt,
      category: category ?? categoryOf(nameForSlug(slug) ?? ""),
      article: indexable,
    })),
  };
  return Response.json(library, { headers: { "X-Robots-Tag": "noindex" } });
}
