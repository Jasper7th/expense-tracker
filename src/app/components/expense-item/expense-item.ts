import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { Router } from '@angular/router';
import { Expense } from '../../models/expense';

@Component({
  selector: 'app-expense-item',
  imports: [CurrencyPipe, TitleCasePipe],
  templateUrl: './expense-item.html',
  styleUrl: './expense-item.css'
})
export class ExpenseItem {
  @Input() expense!: Expense;
  @Output() deleteExpense = new EventEmitter<string>();

  router = inject(Router);

  onDelete() {
    this.deleteExpense.emit(this.expense.id);
  }

  onEdit() {
    this.router.navigate(['/edit', this.expense.id]);
  }

  isHighExpense() {
    return this.expense.amount >= 100;
  }

  getCategoryColor() {
    switch (this.expense.category) {
      case 'Food':
        return '#fd7e14';
      case 'Travel':
        return '#0d6efd';
      case 'Grocery':
        return '#198754';
      case 'Shopping':
        return '#6f42c1';
      case 'Utilities':
        return '#dc3545';
      case 'Work':
        return '#20c997';
      case 'Personal':
        return '#6c757d';
      default:
        return '#212529';
    }
  }
}