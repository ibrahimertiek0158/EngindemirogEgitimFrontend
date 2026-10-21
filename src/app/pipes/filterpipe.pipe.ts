import { Pipe } from '@angular/core';
import { FilterPipePipe } from './filter-pipe.pipe';

@Pipe({
  name: 'filterPipe',
})
export class FilterpipePipe extends FilterPipePipe {}
