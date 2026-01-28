import { omit } from 'lodash';

export async function omitValue(dto: any, array: any[]): Promise<any> {
  return omit(dto, array);
}
