import { colors } from "@/constants/colors";
import type { TExpenseData, TIncomeData, TSpendingItem } from "./types";

export const expenseData: TExpenseData[] = [
  {
    name: "Housing",
    value: 755.75,
    text: "45.43",
    color: "#ff7f97",
    focused: true,
  },
  { name: "Food", value: 300.55, text: "18.06", color: "#800080" },
  { name: "Miscellaneous", value: 24.75, text: "1.49", color: "#228B22" },
  { name: "Savings", value: 200.95, text: "12.08", color: "#800000" },
  { name: "Tuition", value: 190.75, text: "11.47", color: colors.tintColor },
  { name: "Investment", value: 190.88, text: "11.48", color: "#008080" },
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

export const spendingData: TSpendingItem[] = [
  {
    title: "Netflix",
    date: "2026-03-01",
    amount: 15.99,
    icon: "film-outline",
  },
  {
    title: "Spotify",
    date: "2026-03-02",
    amount: 9.99,
    icon: "musical-notes-outline",
  },
  {
    title: "Groceries",
    date: "2026-03-03",
    amount: 85.5,
    icon: "cart-outline",
  },
  {
    title: "Uber Ride",
    date: "2026-03-04",
    amount: 18.75,
    icon: "car-outline",
  },
  {
    title: "Electricity Bill",
    date: "2026-03-05",
    amount: 60.0,
    icon: "flash-outline",
  },
  {
    title: "Coffee",
    date: "2026-03-06",
    amount: 4.5,
    icon: "cafe-outline",
  },
  {
    title: "Gym Membership",
    date: "2026-03-07",
    amount: 35.0,
    icon: "barbell-outline",
  },
  {
    title: "Mobile Data",
    date: "2026-03-08",
    amount: 20.1,
    icon: "phone-portrait-outline",
  },
];
