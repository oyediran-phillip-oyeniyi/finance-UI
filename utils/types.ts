import { ReactNode } from "react";

export type TExpenseData = {
  name: string;
  value: number;
  text: string;
  color: string;
  focused?: boolean;
};

export type TPieData = {
  value: number;
  color: string;
  focused?: boolean;
  text: string;
};

export type TIncomeData = {
  title: string;
  amount: number;
  icon: string;
  children?: ReactNode;
};

export type TSpendingItem = {
  children?: ReactNode;
  title: string;
  date: string;
  amount: number;
  icon?: string;
};
