import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ExpenseCategory } from '../../models/expense';
import { ExpenseService } from '../../services/expense-service';

@Component({
  selector: 'app-add-expense',
  imports: [FormsModule],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.css'
})
export class AddExpense {
  expenseService = inject(ExpenseService);
  router = inject(Router);

  title = '';
  amount: number | null = null;
  category: ExpenseCategory = 'Personal';

  addExpense() {
    if (!this.title.trim() || this.amount === null || this.amount <= 0) {
      return;
    }

    this.expenseService.addExpense({
      title: this.title,
      amount: this.amount,
      category: this.category
    });

    this.title = '';
    this.amount = null;
    this.category = 'Personal';

    this.router.navigate(['/expenses']);
  }
}