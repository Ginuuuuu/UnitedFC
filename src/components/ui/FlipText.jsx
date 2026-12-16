/**
 * Character-staggered vertical flip text triggered on parent `.group` hover.
 */
function buildWordGroups(text) {
  let charOffset = 0;
  return text.split(" ").map((word, wordIdx, words) => {
    const chars = word.split("").map((letter) => {
      const index = charOffset;
      charOffset += 1;
      return { letter, index };
    });
    const hasTrailingSpace = wordIdx < words.length - 1;
    const spaceIndex = hasTrailingSpace ? charOffset++ : null;
    return { word, chars, hasTrailingSpace, spaceIndex };
  });
}

export function FlipText({ text, accentOnHover = true }) {
  const wordGroups = buildWordGroups(text);

  return (
    <>
      <span
        className="inline-flex flex-wrap items-center leading-[1.15] lg:flex-nowrap lg:whitespace-nowrap"
        aria-hidden="true"
      >
        {wordGroups.map((group, groupIdx) => (
          <span
            key={`${group.word}-${groupIdx}`}
            className="relative inline-flex overflow-hidden whitespace-nowrap"
          >
            <span className="flex">
              {group.chars.map(({ letter, index }) => (
                <span
                  key={`primary-${index}`}
                  className="inline-block transition-transform duration-300 ease-in-out group-active:-translate-y-[110%] [@media(hover:hover)]:group-hover:-translate-y-[110%] motion-reduce:transform-none motion-reduce:transition-none"
                  style={{ transitionDelay: `${index * 25}ms` }}
                >
                  {letter}
                </span>
              ))}
              {group.hasTrailingSpace ? (
                <span key={`primary-space-${group.spaceIndex}`} className="inline-block">
                  {"\u00A0"}
                </span>
              ) : null}
            </span>

            <span className={`absolute inset-0 flex ${accentOnHover ? "text-maroon" : ""}`.trim()}>
              {group.chars.map(({ letter, index }) => (
                <span
                  key={`flip-${index}`}
                  className="inline-block translate-y-[110%] transition-transform duration-300 ease-in-out group-active:translate-y-0 [@media(hover:hover)]:group-hover:translate-y-0 motion-reduce:hidden"
                  style={{ transitionDelay: `${index * 25}ms` }}
                >
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}
