import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { User } from '../../auth/entities/user.entity';
import { Routine } from '../../routines/entities/routine.entity';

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

    @ManyToOne(() => User, (user) => user.progress, {
        onDelete: 'CASCADE',
    })
    user: User;

    @ManyToOne(() => Routine, {
        onDelete: 'CASCADE',
    })
    routine: Routine;
}
