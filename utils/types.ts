export type TExpenseData = {
  name: string;
  amount: number;
  percent: number;
  color: string;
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
};
