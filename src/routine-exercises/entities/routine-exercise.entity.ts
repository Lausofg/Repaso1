import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Routine } from '../../routines/entities/routine.entity';
import { Exercise } from '../../exercises/entities/exercise.entity';

@Entity('routine_exercises')
export class RoutineExercise {
    @PrimaryGeneratedColumn()
    id: number;

    @Column('int')
    order: number;

    @Column('int')
    serieNumber: number;

    @Column('int')
    repetitions: number;

    @Column('int')
    relaxTime: number;

    @Column('text', { nullable: true })
    observations: string;

    @ManyToOne(() => Routine, (routine) => routine.routineExercises, {
        onDelete: 'CASCADE',
    })
    routine: Routine;

    @ManyToOne(() => Exercise, {
        eager: true,
        onDelete: 'CASCADE',
    })
    exercise: Exercise;
}
