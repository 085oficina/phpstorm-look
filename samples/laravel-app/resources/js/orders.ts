import { api } from './api';

export enum OrderStatus {
  Open = 'open',
  Paid = 'paid',
}

export interface Order {
  id: number;
  status: OrderStatus;
  totalCents: number;
}

export class OrderStore<T extends Order = Order> {
  private static instance?: OrderStore;
  private readonly items = new Map<number, T>();

  static shared(): OrderStore {
    return (this.instance ??= new OrderStore());
  }

  async load(status: OrderStatus = OrderStatus.Open): Promise<T[]> {
    const response = await api.get<T[]>(`/orders?status=${status}`);
    response.data.forEach((order) => this.items.set(order.id, order));
    return [...this.items.values()];
  }

  get total(): number {
    let sum = 0;
    for (const order of this.items.values()) {
      sum += order.totalCents / 100;
    }
    return sum;
  }
}
