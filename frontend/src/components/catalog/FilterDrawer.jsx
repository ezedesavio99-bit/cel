import React from 'react';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger, DrawerClose } from '@/components/ui/drawer';
import { Filter, X } from 'lucide-react';
import { FilterPanel } from './FilterPanel';

export const FilterDrawer = ({ filters, options, onChange, onReset, q, onSearch, activeCount }) => {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <button
          data-testid="catalog-filter-drawer-open-button"
          className="lg:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-sm font-semibold text-white hover:bg-white/[0.10] transition-colors"
        >
          <Filter className="w-4 h-4" /> Filtros
          {activeCount > 0 && (
            <span className="ml-1 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[hsl(var(--brand-electric))] text-black text-[10px] font-bold">
              {activeCount}
            </span>
          )}
        </button>
      </DrawerTrigger>
      <DrawerContent className="bg-[#0B0F16] border-t border-white/10 text-white max-h-[85vh]">
        <DrawerHeader className="flex items-center justify-between border-b border-white/10">
          <DrawerTitle className="text-white">Filtros</DrawerTitle>
          <DrawerClose asChild>
            <button className="p-2 rounded-lg hover:bg-white/[0.07]"><X className="w-5 h-5" /></button>
          </DrawerClose>
        </DrawerHeader>
        <div className="px-4 py-5 overflow-y-auto">
          <FilterPanel
            filters={filters}
            options={options}
            onChange={onChange}
            onReset={onReset}
            q={q}
            onSearch={onSearch}
            activeCount={activeCount}
          />
        </div>
      </DrawerContent>
    </Drawer>
  );
};
