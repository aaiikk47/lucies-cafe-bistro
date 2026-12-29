import { useMemo, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Icons8Icon, type Icons8Name } from './Icons8Icon';
import { CAFE_MENU, LUCIES_INFO, type MenuCategory } from '../data/lucies';

const CATEGORY_ICON: Partial<Record<MenuCategory, Icons8Name>> = {
  'Specialty Coffee': 'coffee',
  'Mojitos & Shakes': 'cocktail',
  Teas: 'coffee',
  'Bites & Cakes': 'cake',
};

const CATEGORIES: MenuCategory[] = [
  'All',
  'Specialty Coffee',
  'Mojitos & Shakes',
  'Teas',
  'Bites & Cakes',
];

type ServiceMode = 'dine-ac' | 'dine-balcony' | 'pickup' | 'delivery';

const SERVICE_MODES: Record<ServiceMode, { label: string; sub: string }> = {
  'dine-ac': { label: 'Ground AC Table', sub: 'Reserve indoor cool seating' },
  'dine-balcony': { label: '2nd-Floor Balcony', sub: 'Open-air canopy view' },
  pickup: { label: 'Takeaway Pickup', sub: 'MA. Shezi, Dhilbahaaru Magu' },
  delivery: { label: 'Direct Delivery', sub: 'Malé · 12:00 to 23:00' },
};

export function MenuOrderBuilder() {
  const [category, setCategory] = useState<MenuCategory>('All');
  const [mode, setMode] = useState<ServiceMode>('dine-balcony');
  const [partySize, setPartySize] = useState<number>(2);
  const [bag, setBag] = useState<Record<string, number>>({
    'v60-african': 1,
    'warm-brownie': 1,
  });

  const visibleItems = useMemo(
    () => (category === 'All' ? CAFE_MENU : CAFE_MENU.filter((i) => i.category === category)),
    [category]
  );

  const adjustItem = (id: string, delta: number) => {
    setBag((prev) => {
      const nextQty = Math.max(0, (prev[id] ?? 0) + delta);
      const next = { ...prev };
      if (nextQty === 0) delete next[id];
      else next[id] = nextQty;
      return next;
    });
  };

  const bagEntries = useMemo(
    () =>
      CAFE_MENU.filter((item) => (bag[item.id] ?? 0) > 0).map((item) => ({
        item,
        qty: bag[item.id],
      })),
    [bag]
  );

  const totalCount = bagEntries.reduce((acc, entry) => acc + entry.qty, 0);

  const itemsText =
    bagEntries.length > 0
      ? bagEntries.map((e) => `${e.qty}x ${e.item.name}`).join(', ')
      : 'Ordering at the counter / table';

  const message = `Hello Lucie's Cafe' & Bistro! I would like to place a request:%0A- Service: ${SERVICE_MODES[mode].label} (${SERVICE_MODES[mode].sub})%0A- Guests: ${partySize}%0A- Selected Items (${totalCount}): ${itemsText}%0APlease confirm current MVR prices and timing.`;

  const whatsappHref = `https://wa.me/${LUCIES_INFO.whatsappDigits}?text=${message}`;
  const mailtoHref = `mailto:${LUCIES_INFO.email}?subject=${encodeURIComponent(
    `Lucie's Request: ${SERVICE_MODES[mode].label} (${totalCount} items)`
  )}&body=${message}`;

  return (
    <div className="mx-auto max-w-[1340px]">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Filterable Menu Index */}
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="menu-heading"
              className="text-[length:var(--step-head)] font-semibold tracking-[-0.035em] text-[var(--ink)]"
            >
              Cafe menu & order bag
            </h2>
            <p className="text-[length:var(--step-small)] font-medium text-[var(--muted)] tabular-nums">
              Typical spend MVR 1 to 200 · Card, debit & NFC accepted
            </p>
          </div>

          {/* Pill category filters (One Motif: full pill) */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              const iconName = CATEGORY_ICON[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-[length:var(--step-small)] font-semibold ${
                    active
                      ? 'bg-[var(--espresso)] text-white'
                      : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-deep)]'
                  }`}
                >
                  {iconName && (
                    <Icons8Icon
                      name={iconName}
                      color={active ? 'e5b963' : '1d5c5c'}
                      size={16}
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Menu Items with circular thumbnail motif */}
          <div className="mt-8 space-y-3">
            {visibleItems.map((item) => {
              const qty = bag[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 bg-[var(--surface)] p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-18 w-18 shrink-0 overflow-hidden rounded-full bg-[var(--espresso)]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={200}
                        height={200}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-[length:var(--step-body)] font-semibold text-[var(--ink)]">
                        {item.name}
                      </h3>
                      <p className="mt-1 max-w-[46ch] text-[length:var(--step-small)] text-[var(--muted)]">
                        {item.note}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
                    {qty > 0 ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`Remove one ${item.name}`}
                          onClick={() => adjustItem(item.id, -1)}
                          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[var(--espresso)] text-white"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-6 text-center font-semibold tabular-nums">{qty}</span>
                        <button
                          type="button"
                          aria-label={`Add one more ${item.name}`}
                          onClick={() => adjustItem(item.id, 1)}
                          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] text-white"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => adjustItem(item.id, 1)}
                        className="btn-ceramic inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 text-[length:var(--step-small)] font-semibold text-white"
                      >
                        <Plus className="h-4 w-4" />
                        Add
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Espresso Order & Table Reservation Slip */}
        <div className="lg:col-span-4">
          <div className="bg-[var(--espresso)] p-7 text-white sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-2.5 text-[length:var(--step-lead)] font-semibold text-white">
                <Icons8Icon name="bag" color="e5b963" size={20} />
                Your order slip
              </h3>
              <span className="rounded-full bg-[var(--accent)] px-3.5 py-1 text-[length:var(--step-small)] font-semibold text-white tabular-nums">
                {totalCount} item{totalCount === 1 ? '' : 's'}
              </span>
            </div>

            {/* Service Mode Picker */}
            <div className="mt-6 grid grid-cols-2 gap-2">
              {(Object.keys(SERVICE_MODES) as ServiceMode[]).map((key) => {
                const active = mode === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMode(key)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full px-3.5 py-2.5 text-center text-[length:var(--step-small)] font-semibold ${
                      active
                        ? 'bg-[var(--espresso-gold)] text-[var(--espresso)]'
                        : 'bg-[var(--espresso-panel)] text-[var(--espresso-muted)] hover:bg-[#2d2d2a]'
                    }`}
                  >
                    {SERVICE_MODES[key].label}
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-[length:var(--step-small)] text-[var(--espresso-muted)]">
              {SERVICE_MODES[mode].sub}
            </p>

            {/* Party Size */}
            <div className="mt-5 flex items-center justify-between bg-[var(--espresso-panel)] px-4 py-3">
              <span className="text-[length:var(--step-small)] font-semibold text-white">
                Guests / cups
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Decrease guests"
                  onClick={() => setPartySize((p) => Math.max(1, p - 1))}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[var(--espresso)] text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-semibold tabular-nums">{partySize}</span>
                <button
                  type="button"
                  aria-label="Increase guests"
                  onClick={() => setPartySize((p) => Math.min(10, p + 1))}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[var(--espresso)] text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Selected Items List */}
            <div className="mt-6 space-y-2.5">
              {bagEntries.length === 0 ? (
                <p className="text-[length:var(--step-small)] text-[var(--espresso-muted)]">
                  Tap Add on any coffee, mojito, or cake to pre-fill your WhatsApp order, or reserve a table directly.
                </p>
              ) : (
                bagEntries.map(({ item, qty }) => (
                  <div
                    key={item.id}
                    className="flex items-baseline justify-between gap-3 text-[length:var(--step-small)] text-white"
                  >
                    <span>
                      <strong className="text-[var(--espresso-gold)] tabular-nums">{qty}×</strong>{' '}
                      {item.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustItem(item.id, -qty)}
                      className="cursor-pointer text-[var(--espresso-muted)] underline hover:text-white"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-ceramic flex h-13 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent)] px-5 text-[length:var(--step-small)] font-semibold text-white"
              >
                <Icons8Icon name="whatsapp" color="ffffff" size={18} />
                Send WhatsApp Order
              </a>
              <a
                href={mailtoHref}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--espresso-panel)] px-5 text-[length:var(--step-small)] font-semibold text-white hover:bg-[#2d2d2a]"
              >
                <Icons8Icon name="mail" color="e5b963" size={16} />
                Email {LUCIES_INFO.email}
              </a>
            </div>

            <p className="mt-5 text-[length:var(--step-small)] text-[var(--espresso-muted)]">
              {LUCIES_INFO.deliveryWindow}. {LUCIES_INFO.deliveryApps}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
