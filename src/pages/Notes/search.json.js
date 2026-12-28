import { loadNotes } from "../../notes/library.js";

export async function GET() {
  const notes = await loadNotes();
  return Response.json(
    notes.map(({ meta, plain, headings }) => ({ slug: meta.slug, plain, chapters: headings })),
  );
}
