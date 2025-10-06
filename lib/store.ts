import { create } from "zustand";
import {
  mockFactory,
  mockDivisions,
  mockSupplies,
  mockSales,
  Factory,
  Division,
  Supply,
  Sale,
} from "./mockData";

interface FactoryStore {
  factory: Factory;
  divisions: Division[];
  supplies: Supply[];
  sales: Sale[];

  // Actions
  updateSupplyAmount: (id: number, amount: number) => void;
  updateSalePrice: (id: number, price: number) => void;
  updateDivisionEmployees: (id: number, employees: number) => void;
}

export const useFactoryStore = create<FactoryStore>((set) => ({
  factory: mockFactory,
  divisions: mockDivisions,
  supplies: mockSupplies,
  sales: mockSales,

  updateSupplyAmount: (id: number, amount: number) => {
    set((state) => {
      const supplies = state.supplies.map((supply) => {
        if (supply.id === id) {
          return {
            ...supply,
            purchaseAmount: amount,
            total: amount * supply.cost,
          };
        }
        return supply;
      });
      return { supplies };
    });
  },

  updateSalePrice: (id: number, price: number) => {
    set((state) => {
      const sales = state.sales.map((sale) => {
        if (sale.id === id) {
          const revenue = Math.round(sale.salesVolume * (price / sale.cost));
          const profit = revenue - sale.salesVolume;
          return {
            ...sale,
            price,
            revenue,
            profit,
          };
        }
        return sale;
      });
      return { sales };
    });
  },

  updateDivisionEmployees: (id: number, employees: number) => {
    set((state) => {
      const divisions = state.divisions.map((division) => {
        if (division.id === id) {
          const staffLoad = Math.round(
            (employees / division.requiredEmployees) * 100
          );
          return {
            ...division,
            employees,
            staffLoad,
          };
        }
        return division;
      });
      return { divisions };
    });
  },
}));
