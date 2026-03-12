import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';

@Injectable()
export class SchedulesService {
  constructor(private readonly supabase: SupabaseService) {}

  async findByDate(date?: string) {
    let query = this.supabase.db
      .from('schedules')
      .select(`
        *,
        training_plans(
          id, name,
          training_plan_exercises(
            id, sort_order,
            exercises(id, name, body_parts(id, name))
          )
        )
      `)
      .order('created_at');

    if (date) {
      query = query.eq('date', date);
    }

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return data;
  }

  async create(dto: CreateScheduleDto) {
    const { data, error } = await this.supabase.db
      .from('schedules')
      .insert(dto)
      .select(`
        *,
        training_plans(id, name)
      `)
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  async remove(id: string) {
    const { error } = await this.supabase.db
      .from('schedules')
      .delete()
      .eq('id', id);
    if (error) throw new NotFoundException(error.message);
  }
}
