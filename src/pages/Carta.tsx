import { useMemo, useState } from 'react';
import { ArrowLeft, Phone, Star, Search } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from './menuData';

const HOME = import.meta.env.BASE_URL;

export function Carta() {
  const [category, setCategory] = useState('Todas');
  const [query, setQuery] = useState('');
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);

  const normalize = (value: string) =>
    value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  const products = useMemo(
    () =>
      MENU_CATEGORIES.flatMap(cat =>
        MENU_ITEMS[cat].map(item => ({ ...item, category: cat }))
      ),
    []
  );

  const suggestions = useMemo(() => {
    const term = normalize(query.trim());
    if (!term) return [];
    return products
      .filter(item =>
        normalize(item.name + ' ' + item.category + ' ' + item.desc).includes(term)
      )
      .slice(0, 6);
  }, [products, query]);

  const sections = MENU_CATEGORIES
    .filter(cat => category === 'Todas' || category === cat)
    .map(cat => ({
      cat,
      items: MENU_ITEMS[cat].filter(item =>
        normalize(cat + ' ' + item.name + ' ' + item.desc).includes(
          normalize(query.trim())
        )
      ),
    }))
    .filter(section => section.items.length);

  const chooseSuggestion = (name: string) => {
    setQuery(name);
    setCategory('Todas');
    setSuggestionsOpen(false);
    setActiveSuggestion(-1);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!suggestionsOpen || !suggestions.length) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveSuggestion(current => (current + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveSuggestion(current =>
        current <= 0 ? suggestions.length - 1 : current - 1
      );
    } else if (event.key === 'Enter' && activeSuggestion >= 0) {
      event.preventDefault();
      chooseSuggestion(suggestions[activeSuggestion].name);
    } else if (event.key === 'Escape') {
      setSuggestionsOpen(false);
      setActiveSuggestion(-1);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C2A26] font-sans">
      <header className="sticky top-0 z-30 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E8E4D9]">
        <nav className="max-w-6xl mx-auto px-4 sm:px-8 py-5 flex items-center justify-between gap-4">
          <a href={HOME} className="font-serif font-bold text-xl sm:text-2xl text-[#708238]">
            Los Espejitos
          </a>
          <a href={HOME} className="flex items-center gap-2 text-sm font-medium hover:text-[#708238]">
            <ArrowLeft size={18} /> Volver al inicio
          </a>
        </nav>
      </header>

      <main>
        <section className="bg-[#2C2A26] text-white text-center px-4 py-16 sm:py-24">
          <p className="uppercase tracking-widest text-sm text-[#E8E4D9] mb-4">
            Bar Cafetería · La Laguna
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl font-bold mb-4">Nuestra carta</h1>
          <p className="text-[#E8E4D9] text-lg">Sabor auténtico, precios justos.</p>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-12">
          <div className="bg-[#708238] text-white rounded-2xl p-6 sm:p-8 flex items-center justify-between gap-4 mb-10 shadow-lg">
            <div>
              <p className="flex gap-2 items-center text-xs uppercase tracking-wider mb-2">
                <Star size={16} fill="currentColor" /> La estrella de la casa
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                {MENU_ITEMS.Bocadillos[0].name}
              </h2>
              <p className="mt-2 text-white/90">{MENU_ITEMS.Bocadillos[0].desc}</p>
            </div>
            <strong className="text-4xl font-serif">{MENU_ITEMS.Bocadillos[0].price}</strong>
          </div>

          <div className="relative mb-5">
            <label className="flex items-center gap-3 bg-white border border-[#E8E4D9] rounded-xl px-4 py-3 shadow-sm">
              <Search size={20} className="text-[#708238]" />
              <input
                type="search"
                aria-label="Buscar en la carta"
                aria-autocomplete="list"
                aria-controls="menu-suggestions"
                aria-expanded={suggestionsOpen && suggestions.length > 0}
                autoComplete="off"
                placeholder="Buscar un plato o bebida…"
                value={query}
                onFocus={() => setSuggestionsOpen(true)}
                onBlur={() => setSuggestionsOpen(false)}
                onKeyDown={handleKeyDown}
                onChange={event => {
                  setQuery(event.target.value);
                  setSuggestionsOpen(true);
                  setActiveSuggestion(-1);
                }}
                className="w-full bg-transparent outline-none"
              />
            </label>

            {suggestionsOpen && suggestions.length > 0 && (
              <div
                id="menu-suggestions"
                role="listbox"
                className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-40 overflow-hidden rounded-xl border border-[#E8E4D9] bg-white shadow-2xl"
              >
                {suggestions.map((item, index) => (
                  <button
                    key={item.category + item.name}
                    type="button"
                    role="option"
                    aria-selected={activeSuggestion === index}
                    onMouseDown={event => {
                      event.preventDefault();
                      chooseSuggestion(item.name);
                    }}
                    className={
                      'w-full flex items-center justify-between gap-4 px-4 py-3 text-left transition-colors ' +
                      (activeSuggestion === index
                        ? 'bg-[#F4F1EA]'
                        : 'bg-white hover:bg-[#F4F1EA]')
                    }
                  >
                    <span>
                      <span className="block font-semibold">{item.name}</span>
                      <span className="block text-xs text-[#6A6761] mt-0.5">{item.category}</span>
                    </span>
                    <span className="shrink-0 text-sm font-bold text-[#708238]">{item.price}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mb-10" aria-label="Categorías de la carta">
            {['Todas', ...MENU_CATEGORIES].map(cat => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
                className={
                  'rounded-full px-4 py-2 text-sm font-medium transition-colors ' +
                  (category === cat
                    ? 'bg-[#2C2A26] text-white'
                    : 'bg-[#F4F1EA] hover:bg-[#E8E4D9]')
                }
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sections.map(({ cat, items }) => (
              <section key={cat} className="bg-white rounded-2xl border border-[#E8E4D9] p-5 sm:p-7 shadow-sm">
                <h2 className="font-serif text-2xl font-bold border-b-2 border-[#708238] pb-3 mb-5">
                  {cat}
                </h2>
                <div className="space-y-5">
                  {items.map(item => (
                    <article key={item.name} className="flex justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">
                          {item.name}
                          {item.featured && (
                            <Star
                              size={14}
                              className="inline ml-1 text-[#708238]"
                              fill="currentColor"
                            />
                          )}
                        </h3>
                        <p className="text-sm text-[#5C5A56] mt-1">{item.desc}</p>
                      </div>
                      <span className="shrink-0 self-start bg-[#F4F1EA] text-[#536526] font-bold rounded-md px-3 py-1">
                        {item.price}
                      </span>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {!sections.length && (
            <p role="status" className="text-center py-12 text-[#5C5A56]">
              No encontramos productos. Prueba otra búsqueda o categoría.
            </p>
          )}

          <div className="mt-12 text-center">
            <p className="text-sm text-[#5C5A56] mb-5">
              Precios sujetos a cambios estacionales. Pregunta por el menú del día y los alérgenos.
            </p>
            <a
              href="tel:922821200"
              className="inline-flex items-center gap-2 rounded-full bg-[#708238] text-white px-6 py-3 font-bold hover:bg-[#5C6B2E]"
            >
              <Phone size={18} /> Llamar para reservar
            </a>
          </div>
        </div>
      </main>

      <footer className="bg-[#1A1917] text-white/80 text-center py-8 px-4">
        <a href={HOME} className="font-serif text-xl font-bold text-white">
          Los Espejitos
        </a>
        <p className="mt-2 text-sm">Tu bar cafetería de confianza en La Laguna.</p>
      </footer>
    </div>
  );
}
