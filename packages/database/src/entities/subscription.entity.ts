import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import type { User } from './user.entity';

@Entity({ name: 'subscriptions' })
export class Subscription extends BaseEntity {
  @Column({ type: 'enum', enum: ['active', 'inactive', 'cancelled'] })
  @Index('idx_subscriptions_status')
  status!: 'active' | 'inactive' | 'cancelled';

  @Column({ type: 'timestamp with time zone', name: 'start_date' })
  startDate!: Date;

  @Column({ type: 'timestamp with time zone', name: 'end_date' })
  endDate!: Date;


}
