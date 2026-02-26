import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('progress')
export class Progress {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: Date;

  @Column('int')
  repetitions: number;

  @Column('int')
  employTime: number;

  @Column('int')
  effortLevel: number;

  @Column('float', { nullable: true })
  weight: number;

  @Column('text', { nullable: true })
  observations: string;

  @CreateDateColumn()
  createdAt: Date;
}