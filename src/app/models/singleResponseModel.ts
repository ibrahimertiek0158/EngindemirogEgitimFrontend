// Bu kod api den gelen tek bir veriyi karşılamak için kullanılır.

import { ResponseModel } from './responseModel';

export interface SingleResponseModel<T> extends ResponseModel {
  data: T;
}
