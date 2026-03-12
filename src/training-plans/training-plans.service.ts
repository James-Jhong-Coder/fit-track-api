import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateTrainingPlanDto } from './dto/create-training-plan.dto';
import { UpdateTrainingPlanDto } from './dto/update-training-plan.dto';

@Injectable()
export class TrainingPlansService {
  constructor(private readonly supabase: SupabaseService) {}

  async findAll() {
    const { data, error } = await this.supabase.db
      .from('training_plans')
      .select(
        `
        *,
        training_plan_exercises(
          id, sort_order,
          exercises(id, name, body_parts(id, name))
        )
      `,
      )
      .order('created_at');
    if (error) throw new Error(error.message);
    return data;
  }

  async findOne(id: string) {
    const { data, error } = await this.supabase.db
      .from('training_plans')
      .select(
        `
        *,
        training_plan_exercises(
          id, sort_order,
          exercises(id, name, body_parts(id, name))
        )
      `,
      )
      .eq('id', id)
      .single();
    if (error) throw new NotFoundException('課表不存在');
    return data;
  }

  async create(dto: CreateTrainingPlanDto) {
    const { exercise_ids, ...planData } = dto;

    const { data: plan, error } = await this.supabase.db
      .from('training_plans')
      .insert(planData)
      .select()
      .single();
    if (error) throw new Error(error.message);

    if (exercise_ids?.length) {
      const rows = exercise_ids.map((exercise_id, index) => ({
        training_plan_id: plan.id,
        exercise_id,
        sort_order: index,
      }));
      await this.supabase.db.from('training_plan_exercises').insert(rows);
    }

    return this.findOne(plan.id);
  }

  async update(id: string, dto: UpdateTrainingPlanDto) {
    const { exercise_ids, ...planData } = dto;

    if (Object.keys(planData).length) {
      const { error } = await this.supabase.db
        .from('training_plans')
        .update(planData)
        .eq('id', id);
      if (error) throw new NotFoundException(error.message);
    }

    if (exercise_ids !== undefined) {
      await this.supabase.db
        .from('training_plan_exercises')
        .delete()
        .eq('training_plan_id', id);

      if (exercise_ids.length) {
        const rows = exercise_ids.map((exercise_id, index) => ({
          training_plan_id: id,
          exercise_id,
          sort_order: index,
        }));
        await this.supabase.db.from('training_plan_exercises').insert(rows);
      }
    }

    return this.findOne(id);
  }

  async remove(id: string) {
    const { error } = await this.supabase.db
      .from('training_plans')
      .delete()
      .eq('id', id);
    if (error) throw new NotFoundException(error.message);
  }
}
