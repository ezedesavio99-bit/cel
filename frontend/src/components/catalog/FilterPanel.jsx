import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';

const SelectFilter = ({ label, value, onChange, options, testId, placeholder }) => (
  <div>
    <label className="text-[11px] uppercase tracking-wider text-white/55 font-semibold">{label}</label>
    <Select value={value || 'all'} onValueChange={(v) => onChange(v === 'all' ? '' : v)}>
      <SelectTrigger data-testid={testId} className="mt-1.5 w-full bg-white/[0.04] border-white/10 hover:bg-white/[0.06] text-white rounded-xl h-11">
        <SelectValue placeholder={placeholder || `Todos`} />
      </SelectTrigger>
      <SelectContent className="bg-[#0F1623] border-white/10 text-white">
        <SelectItem value="all">Todos</SelectItem>
        {options.map((opt) => (
          <SelectItem key={typeof opt === 'string' ? opt : opt.id} value={typeof opt === 'string' ? opt : opt.id}>
            {typeof opt === 'string' ? opt : opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

export const FilterPanel = ({ filters, options, onChange, onReset, q, onSearch, activeCount = 0 }) => {
  return (
    <div data-testid="filter-panel" className="space-y-4">
      <div>
        <label className="text-[11px] uppercase tracking-wider text-white/55 font-semibold">Buscar</label>
        <div className="relative mt-1.5">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
          <Input
            data-testid="catalog-search-input"
            value={q}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Modelo, color, capacidad..."
            className="pl-9 bg-white/[0.04] border-white/10 text-white placeholder:text-white/40 rounded-xl h-11"
          />
        </div>
      </div>

      <SelectFilter testId="filter-model" label="Modelo" value={filters.model} onChange={(v) => onChange('model', v)} options={options.models || []} />
      <SelectFilter testId="filter-capacity" label="Capacidad" value={filters.capacity} onChange={(v) => onChange('capacity', v)} options={options.capacities || []} />
      <SelectFilter testId="filter-condition" label="Estado" value={filters.condition} onChange={(v) => onChange('condition', v)} options={options.conditions || []} />
      <SelectFilter testId="filter-color" label="Color" value={filters.color} onChange={(v) => onChange('color', v)} options={options.colors || []} />
      <SelectFilter testId="filter-price" label="Precio" value={filters.price_range} onChange={(v) => onChange('price_range', v)} options={options.price_ranges || []} placeholder="Cualquier precio" />
      <SelectFilter testId="filter-availability" label="Disponibilidad" value={filters.availability} onChange={(v) => onChange('availability', v)} options={options.availabilities || []} />

      {(activeCount > 0 || q) && (
        <button
          data-testid="filter-reset-button"
          onClick={onReset}
          className="w-full inline-flex items-center justify-center gap-2 mt-3 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-sm text-white hover:bg-white/[0.10] transition-colors"
        >
          <X className="w-4 h-4" /> Limpiar filtros
        </button>
      )}
    </div>
  );
};
