import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ExpenseCategory } from '../../models/expense';
import { ExpenseService } from '../../services/expense-service';

@Component({
  selector: 'app-edit-expense',
  imports: [FormsModule],
  templateUrl: './edit-expense.html',
  styleUrl: './edit-expense.css'
})
export class EditExpense {
  expenseService = inject(ExpenseService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  id = '';
  title = '';
  amount: number | null = null;
  category: ExpenseCategory = 'Personal';
  expenseFound = true;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.expenseFound = false;
      return;
    }

    const expense = this.expenseService.getExpenseById(id);

    if (!expense) {
      this.expenseFound = false;
      return;
    }

    this.id = expense.id;
    this.title = expense.title;
    this.amount = expense.amount;
    this.category = expense.category;
  }

  updateExpense() {
    if (!this.title.trim() || this.amount === null || this.amount <= 0) {
      return;
    }

    this.expenseService.editExpense({
      id: this.id,
      title: this.title,
      amount: this.amount,
      category: this.category
    });

    this.router.navigate(['/expenses']);
  }
}