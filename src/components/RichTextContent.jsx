export function isHtml(value) {
  return typeof value === "string" && /<[a-z][\s\S]*>/i.test(value);
}

export function sanitizeRichText(html) {
  return (html || "")
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "")
    .replace(/javascript:/gi, "");
}

export function stripHtml(value) {
  return (value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, " ")
    .trim();
}

export default function RichTextContent({ html, content, className = "", style = {}, as: Tag = "div" }) {
  const raw = html || content || "";
  if (!raw) return null;

  if (isHtml(raw)) {
    return (
      <div
        className={`rich-text-content ${className}`}
        style={style}
        dangerouslySetInnerHTML={{ __html: sanitizeRichText(raw) }}
      />
    );
  }

  return <Tag className={className} style={style}>{raw}</Tag>;
}
