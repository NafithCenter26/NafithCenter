"use client";

import * as React from "react";
import { Check, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { FaqCategory, FaqItem } from "@/types";
import { cn } from "@/utils/cn";

type FaqAccordionClientProps = {
  categories: FaqCategory[];
  items: FaqItem[];
};

export function FaqAccordionClient({ categories, items }: FaqAccordionClientProps) {
  const [activeCat, setActiveCat] = React.useState<string>("all");
  const [query, setQuery] = React.useState<string>("");
  const [openId, setOpenId] = React.useState<string | null>(items[0]?.id ?? null);
  const [mobileFilterOpen, setMobileFilterOpen] = React.useState(false);

  const filterOptions = React.useMemo(
    () => [
      { id: "all", label: "جميع الأسئلة", count: items.length },
      ...categories.map((cat) => ({
        id: cat.id,
        label: cat.label,
        count: items.filter((i) => i.categoryId === cat.id).length,
      })),
    ],
    [categories, items]
  );

  const activeFilterOption =
    filterOptions.find((opt) => opt.id === activeCat) ?? filterOptions[0];

  const normalizedQuery = query.trim().toLowerCase();

  const visibleItems = items.filter((item) => {
    const matchCat = activeCat === "all" || item.categoryId === activeCat;
    if (!matchCat) return false;
    if (!normalizedQuery) return true;
    return (
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery)
    );
  });

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div>
      {/* Search input */}
      <div className="relative mb-5">
        <Search
          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-charcoal-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث عن أي سؤال (مثل: الصداع، النساء، التعقيم، القولون...)"
          aria-label="ابحث في الأسئلة الشائعة"
          className="w-full rounded-2xl border border-surface-border bg-white py-3.5 pl-11 pr-11 text-sm text-brand-charcoal-dark shadow-sm outline-none transition-colors placeholder:text-brand-charcoal-muted focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/15"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="مسح البحث"
            className="absolute left-3.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-brand-charcoal-muted transition-colors hover:bg-surface-muted hover:text-brand-charcoal-dark"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Mobile category filter accordion (same exact width & style as button) */}
      <div
        className={cn(
          "mb-6 overflow-hidden rounded-2xl border bg-white transition-all duration-200 sm:hidden",
          mobileFilterOpen
            ? "border-brand-crimson-muted shadow-card"
            : "border-surface-border shadow-sm hover:border-surface-border-strong"
        )}
      >
        <button
          type="button"
          onClick={() => setMobileFilterOpen((prev) => !prev)}
          aria-expanded={mobileFilterOpen}
          aria-controls="faq-mobile-filter-panel"
          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-right"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <SlidersHorizontal
              className="h-4 w-4 shrink-0 text-brand-crimson"
              aria-hidden="true"
            />
            <span className="truncate text-sm font-bold text-brand-charcoal-dark">
              {activeFilterOption.label}
            </span>
            <span className="inline-flex shrink-0 items-center rounded-lg bg-brand-crimson-soft px-2 py-0.5 font-mono text-xs font-bold text-brand-crimson">
              {activeFilterOption.count}
            </span>
          </span>
          <ChevronDown
            className={cn(
              "h-5 w-5 shrink-0 text-brand-crimson transition-transform duration-200",
              mobileFilterOpen && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence initial={false}>
          {mobileFilterOpen && (
            <motion.div
              id="faq-mobile-filter-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="space-y-1 border-t border-surface-border bg-surface-subtle/60 p-2">
                {filterOptions.map((opt) => {
                  const active = activeCat === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setActiveCat(opt.id);
                        setMobileFilterOpen(false);
                      }}
                      aria-pressed={active}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-right text-sm font-semibold transition-colors",
                        active
                          ? "bg-brand-crimson text-white shadow-sm"
                          : "text-brand-charcoal-soft hover:bg-white hover:text-brand-charcoal-dark"
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <span className="truncate">{opt.label}</span>
                        <span
                          className={cn(
                            "inline-flex items-center rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold",
                            active
                              ? "bg-white/20 text-white"
                              : "bg-white text-brand-charcoal-muted"
                          )}
                        >
                          {opt.count}
                        </span>
                      </span>
                      {active && (
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tablet/Desktop sliding pill category chips */}
      <div className="mb-7 hidden flex-wrap items-center gap-1.5 rounded-2xl border border-surface-border bg-surface-subtle p-1.5 sm:flex">
        {[{ id: "all", label: `جميع الأسئلة (${items.length})` }, ...categories].map((cat) => {
          const active = activeCat === cat.id;
          const count =
            cat.id === "all"
              ? items.length
              : items.filter((i) => i.categoryId === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCat(cat.id)}
              className={cn(
                "relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm",
                active
                  ? "text-white"
                  : "text-brand-charcoal-soft hover:text-brand-charcoal-dark"
              )}
            >
              {active && (
                <motion.span
                  layoutId="faq-category-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-brand-crimson shadow-sm"
                />
              )}
              <span className="relative z-10">
                {cat.id === "all" ? cat.label : `${cat.label} (${count})`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Empty search state */}
      {visibleItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-surface-border-strong bg-surface-subtle p-10 text-center">
          <p className="text-base font-bold text-brand-charcoal-dark">
            لم نجد أسئلة مطابقة لـ «{query}»
          </p>
          <p className="mt-2 text-sm text-brand-charcoal-soft">
            جرّب كلمة بحث أخرى أو امسح البحث لعرض جميع الأسئلة.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCat("all");
            }}
            className="mt-4 inline-flex items-center rounded-xl bg-brand-crimson px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-crimson-dark"
          >
            عرض جميع الأسئلة
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleItems.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-white transition-all duration-200",
                  isOpen
                    ? "border-brand-crimson-muted shadow-card"
                    : "border-surface-border hover:border-surface-border-strong"
                )}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right sm:px-6 sm:py-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-crimson-soft font-mono text-xs font-bold text-brand-crimson">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-bold leading-relaxed text-brand-charcoal-dark sm:text-base">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-brand-crimson transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="whitespace-pre-line border-t border-surface-border bg-surface-subtle/50 px-5 py-4 text-sm leading-8 text-brand-charcoal-soft sm:px-6 sm:text-base">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
