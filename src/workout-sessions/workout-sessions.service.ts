import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateWorkoutSessionDto } from './dto/create-session.dto';

const SESSION_SELECT = `
  *,
  training_plans(id, name),
  set_records(
    id, set_number, reps, weight, rpe, note,
    exercises(id, name, body_parts(id, name))
  )
`;

@Injectable()
export class WorkoutSessionsService {
  constructor(private readonly supabase: SupabaseService) {}

  async findLast() {
    const { data, error } = await this.supabase.db
      .from('workout_sessions')
      .select(SESSION_SELECT)
      .order('date', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data;
  }

  async findOne(id: string) {
    const { data, error } = await this.supabase.db
      .from('workout_sessions')
      .select(SESSION_SELECT)
      .eq('id', id)
      .single();
    if (error) throw new NotFoundException('訓練紀錄不存在');
    return data;
  }

  async create(dto: CreateWorkoutSessionDto) {
    const { set_records, ...sessionData } = dto;

    const { data: session, error } = await this.supabase.db
      .from('workout_sessions')
      .insert(sessionData)
      .select()
      .single();
    if (error) throw new Error(error.message);

    if (set_records?.length) {
      const rows = set_records.map((r) => ({ ...r, session_id: session.id }));
      await this.supabase.db.from('set_records').insert(rows);
    }

    return this.findOne(session.id);
  }

  async remove(id: string) {
    const { error } = await this.supabase.db
      .from('workout_sessions')
      .delete()
      .eq('id', id);
    if (error) throw new NotFoundException(error.message);
  }
}
