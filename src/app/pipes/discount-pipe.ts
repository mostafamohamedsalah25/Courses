import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
})
export class DiscountPipe implements PipeTransform {
  transform(value: number, discount: number=10 ): number {
    if(value == null || isNaN(value)) {
      return 0;
    }
    return value - (value * discount / 100);
  }
}
