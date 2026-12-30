import { serializeJsonLd } from '@/lib/seo';

interface JsonLdScriptProps {
  data: Record<string, unknown>;
  id?: string;
}

/**
 * Server Component injecting Schema.org JSON-LD with XSS-safe serialization.
 */
export function JsonLdScript({ data, id }: JsonLdScriptProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
