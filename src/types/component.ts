export interface ProductCardProps{
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>,
}

export interface CounterProps extends ProductCardProps{
  width: string
}
