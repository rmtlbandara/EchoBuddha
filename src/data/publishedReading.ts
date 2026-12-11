import { fullArticles } from "./site";
import { suttaPages } from "./learn";

const today = new Date().toISOString().slice(0, 10);
const studies = suttaPages.filter(page => page.publishedDate).map(page => ({
  page, title: page.title, date: page.publishedDate, href: `/learn/${page.section}/${page.slug}/`,
  filterText: [page.title, page.description, page.eyebrow, ...(page.terms ?? [])].join(" ")
}));
export const publishedReading = [
  ...fullArticles.map(article => ({
    article, title: article.title, date: article.date, href: `/articles/${article.slug}/`,
    filterText: [article.title, article.description, article.category, ...article.tags].join(" ")
  })),
  ...studies
].filter(item => !item.date || item.date <= today)
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "") || a.href.localeCompare(b.href, "en"));
