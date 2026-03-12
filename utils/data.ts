import { colors } from "@/constants/colors";
import type { TExpenseData, TIncomeData, TPieData } from "./types";

export const pieData: TPieData[] = [
  {
    value: 47,
    color: "#723feb",
    focused: true,
    text: "47%",
  },
  {
    value: 40,
    color: colors.blue,
    text: "40%",
  },
  {
    value: 16,
    color: "#ff7f97",
    text: "16%",
  },
];

export const expenseData: TExpenseData[] = [
  { name: "Housing", amount: 955.75, percent: 51.58, color: "#ff7f97" },
  { name: "Food", amount: 300.55, percent: 16.21, color: "#800080" },
  { name: "Miscellaneous", amount: 14.75, percent: 0.8, color: "#228B22" },
  { name: "Savings", amount: 200.95, percent: 10.85, color: "#800000" },
  { name: "Tuition", amount: 190.75, percent: 10.29, color: colors.tintColor },
  { name: "Investment", amount: 190.88, percent: 10.3, color: "#008080" },
];

export const incomeData: TIncomeData[] = [
  { title: "Salary", amount: 350.22, icon: "wallet" },
  { title: "Freelance", amount: 120.12, icon: "laptop" },
  { title: "Business", amount: 95, icon: "briefcase" },
  { title: "Investment", amount: 45.1, icon: "trending-up" },
  { title: "Dividends", amount: 25.09, icon: "pie-chart" },
  { title: "Side Hustle", amount: 60, icon: "tool" },
  { title: "Rentals", amount: 8.2, icon: "home" },
  { title: "Gifts", amount: 15, icon: "gift" },
];
