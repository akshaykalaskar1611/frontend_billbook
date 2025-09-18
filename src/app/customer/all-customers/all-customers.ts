import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CardComponent } from 'src/app/theme/shared/components/card/card.component';

@Component({
  selector: 'app-all-customers',
  imports: [CardComponent],
  templateUrl: './all-customers.html',
  styleUrl: './all-customers.scss'
})
export class AllCustomers {

}
