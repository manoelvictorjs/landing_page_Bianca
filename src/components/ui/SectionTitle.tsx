interface Props {
  title: string;
  subtitle?: string;
}

export const SectionTitle = ({ title, subtitle }: Props) => (
  <div className="mb-8 text-center">
    <h2 className="text-4xl font-serif text-brand-dark">{title}</h2>
    {subtitle && <p className="mt-2 text-brand-dark/70 font-serif italic">{subtitle}</p>}
  </div>
);
