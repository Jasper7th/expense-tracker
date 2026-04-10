import { Injectable, computed, signal } from '@angular/core';
import { Expense, ExpenseCategory } from '../models/expense';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  expenses = signal<Expense[]>([
    { id: '1', title: 'Groceries', amount: 85.5, category: 'Grocery' },
    { id: '2', title: 'Gas', amount: 45.0, category: 'Travel' },
    { id: '3', title: 'Dinner', amount: 28.99, category: 'Food' }
  ]);

  categories = signal<ExpenseCategory[]>([
    'Work',
    'Personal',
    'Grocery',
    'Utilities',
    'Shopping',
    'Travel',
    'Food'
  ]);

  totalExpense = computed(() =>
    this.expenses().reduce((sum, expense) => sum + expense.amount, 0)
  );

  highestExpense = computed(() => {
    const allExpenses = this.expenses();

    if (allExpenses.length === 0) {
      return 0;
    }

    return Math.max(...allExpenses.map(expense => expense.amount));
  });

  averageExpense = computed(() => {
    const allExpenses = this.expenses();

    if (allExpenses.length === 0) {
      return 0;
    }

    return this.totalExpense() / allExpenses.length;
  });

  transactionCount = computed(() => this.expenses().length);

  addExpense(expense: Omit<Expense, 'id'>) {
    const newExpense: Expense = {
      id: Date.now().toString(),
      ...expense
    };

    this.expenses.update(expenses => [...expenses, newExpense]);
  }

  deleteExpense(id: string) {
    this.expenses.update(expenses =>
      expenses.filter(expense => expense.id !== id)
    );
  }

  // Extra Credit: Edit support
  editExpense(updatedExpense: Expense) {
    this.expenses.update(expenses =>
      expenses.map(expense =>
        expense.id === updatedExpense.id ? updatedExpense : expense
      )
    );
  }

  getExpenseById(id: string) {
    return this.expenses().find(expense => expense.id === id);
  }
}