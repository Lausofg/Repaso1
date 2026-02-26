import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoutineExercise } from './entities/routine-exercise.entity';

@Module({
    imports: [TypeOrmModule.forFeature([RoutineExercise])],
})
export class RoutineExercisesModule {}
