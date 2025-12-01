import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private repo: Repository<Order>,
    private usersService: UsersService
  ) {}

  async create(userId: number, data: Partial<Order>) {
    const user = await this.usersService.findById(userId);
    const order = this.repo.create({ ...data, customer: user });
    const saved = await this.repo.save(order);
    console.log('Nuevo pedido creado:', saved.id);
    return saved;
  }

  findAll() {
    return this.repo.find();
  }

  findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  updateStatus(id: number, status: string) {
    return this.repo.update(id, { status });
  }
}
