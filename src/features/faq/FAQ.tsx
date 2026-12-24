import { useState } from 'react';
import { siteContent } from '../../content/site';
import { SectionTitle } from '../../components/ui/SectionTitle';

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-4">
      <SectionTitle title="Dúvidas frequentes" />
      <div className="max-w-2xl mx-auto space-y-4">
        {siteContent.faq.map((item, index) => (
          <div key={index} className="border-b border-brand-dark/10 pb-4">
            <button 
              className="w-full text-left font-serif text-lg flex justify-between"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              {item.question}
              <span>{openIndex === index ? '−' : '+'}</span>
            </button>
            {openIndex === index && <p className="mt-2 text-brand-dark/70 font-sans">{item.answer}</p>}
          </div>
        ))}
      </div>
    </section>
  );
};
