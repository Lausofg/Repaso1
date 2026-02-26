import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { RoutineExercise } from '../../routine-exercises/entities/routine-exercise.entity';

export enum RoutineStatus {
    ACTIVE = 'active',
    FINISHED = 'finished',
}

@Entity('routines')
export class Routine {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column('text')
    description: string;

    @Column({ type: 'date', nullable: true })
    startDate: Date;

    @Column({ type: 'date', nullable: true })
    endDate: Date;

    @Column({
        type: 'enum',
        enum: RoutineStatus,
        default: RoutineStatus.ACTIVE,
    })
    status: RoutineStatus;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    dateUpdated: Date;

    @OneToMany(() => RoutineExercise, (re) => re.routine)
    routineExercises: RoutineExercise[];
}
