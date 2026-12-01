import { localize, type Locale } from "@/lib/catalog";
import type { GuideSection } from "@/lib/editorial";

export function GuideContent({
  sections,
  locale,
}: {
  sections: GuideSection[];
  locale: Locale;
}) {
  return (
    <>
      {sections.map((section, index) => (
        <section key={index} aria-labelledby={`guide-section-${index}`}>
          <h2 id={`guide-section-${index}`}>
            {localize(section.heading, locale)}
          </h2>
          {section.paragraphs.map((paragraph, position) => (
            <p key={position}>{localize(paragraph, locale)}</p>
          ))}
          {!!section.bullets?.length && (
            <ul>
              {section.bullets.map((bullet, position) => (
                <li key={position}>{localize(bullet, locale)}</li>
              ))}
            </ul>
          )}
          {section.table && (
            <div
              className="guide-table-wrap"
              tabIndex={0}
              role="region"
              aria-label={localize(section.heading, locale)}
            >
              <table className="guide-table">
                <thead>
                  <tr>
                    {section.table.columns.map((column, position) => (
                      <th key={position} scope="col">
                        {localize(column, locale)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, position) => (
                    <tr key={position}>
                      {row.map((cell, column) => (
                        <td key={column}>{localize(cell, locale)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}
    </>
  );
}
