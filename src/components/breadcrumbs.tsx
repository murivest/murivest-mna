/** Visible breadcrumb trail. Pass the trail without Home; Home is added.
 *  The matching BreadcrumbList JSON-LD comes from pageGraph({ trail }). */
import Link from "next/link";

export default function Breadcrumbs({ trail }: { trail: Array<[string, string]> }) {
  const items: Array<[string, string]> = [["Home", "/"], ...trail];
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <div className="container">
        <ol>
          {items.map(([name, path], i) => {
            const last = i === items.length - 1;
            return (
              <li key={path}>
                {last ? (
                  <span aria-current="page">{name}</span>
                ) : (
                  <Link href={path}>{name}</Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}