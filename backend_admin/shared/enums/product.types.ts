export enum ProductsStatuses {
  active = 'active',
  archieved = 'archived',
  deleted = 'deleted',
}

export enum ProductsAvailableStatus {
  available = 'available',
  unavailable = 'unavailable',
}

export enum ProductsColors {
  white = 'white',
  black = 'black',
  purple = 'purple',
  yellow = 'yellow',
  red = 'red',
  grey = 'grey',
}

export enum ProductsSex {
  men = 'men',
  women = 'women',
  boy = 'boy',
  girl = 'girl',
  none = 'none',
}

export enum ProductsSize {
  XS = 'XS',
  S = 'S',
  M = 'M',
  L = 'L',
  XL = 'XL',
  XXL = 'XXL',
}

export enum ProductsType {
  clothes = 'clothes',
  shoes = 'shoes',
  none = 'none',
}

export class ProductSizeKeyType {
  XS = 0;
  S = 0;
  M = 0;
  L = 0;
  XL = 0;
  XXL = 0;
}

export class ProductsShoesSizeKeyType {
  28?: number;
  28.5?: number;
  29?: number;
  29.5?: number;
  30?: number;
  30.5?: number;
  31?: number;
  31.5?: number;
  32?: number;
  32.5?: number;
  33?: number;
  33.5?: number;
  34?: number;
  34.5?: number;
  35?: number;
  35.5?: number;
  36?: number;
  36.5?: number;
  37?: number;
  37.5?: number;
  38?: number;
  38.5?: number;
  39?: number;
  39.5?: number;
  40?: number;
  40.5?: number;
  41?: number;
  41.5?: number;
  42?: number;
  42.5?: number;
  43?: number;
  43.5?: number;
  44?: number;
  44.5?: number;
  45?: number;
  45.5?: number;
  46?: number;
}

export type CombinedProductSizesType = ProductSizeKeyType &
  ProductsShoesSizeKeyType;
