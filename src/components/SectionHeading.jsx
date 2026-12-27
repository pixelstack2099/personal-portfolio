export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow ? (
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#4a6b5d] dark:text-[#90ad9f]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-[#35332e] sm:text-4xl dark:text-[#ddd8cd]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[#676258] dark:text-[#a19c91]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
