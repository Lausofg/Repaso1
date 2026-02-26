import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { RoutineExercise } from '../../routine-exercises/entities/routine-exercise.entity';

export enum ExerciseType {
    CARDIO = 'cardio',
    STRENGTH = 'strength',
    MOBILITY = 'mobility',
}

export enum ExerciseLevel {
    BEGINNER = 'beginner',
    INTERMEDIATE = 'intermediate',
    ADVANCED = 'advanced',
}

export enum ExerciseStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
}

@Entity('exercises')
export class Exercise {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({
        type: 'enum',
        enum: ExerciseType,
    })
    type: ExerciseType;

    @Column('text')
    despcriiption: string;

    @Column('int')
    duration: number;

    @Column({
        type: 'enum',
        enum: ExerciseLevel,
    })
    level: ExerciseLevel;

    @Column()
    videoUrl: string;

    @Column({
        type: 'enum',
        enum: ExerciseStatus,
        default: ExerciseStatus.ACTIVE,
    })
    status: ExerciseStatus;

    @CreateDateColumn()
    createdAt: Date;

    @Column({ type: 'date', nullable: true })
    dateUpdated: Date;

    @OneToMany(() => RoutineExercise, (re) => re.exercise)
    routineExercises: RoutineExercise[];
}
