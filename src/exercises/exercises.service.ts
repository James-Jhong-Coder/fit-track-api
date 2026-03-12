import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateExerciseDto } from './dto/create-exercise.dto';
import { UpdateExerciseDto } from './dto/update-exercise.dto';

@Injectable()
export class ExercisesService {
  constructor(private readonly supabase: SupabaseService) {}

  async findAll(bodyPartId?: string) {
    let query = this.supabase.db
      .from('exercises')
      .select('*, body_parts(id, name)')
      .order('created_at');

    if (bodyPartId) {
      query = query.eq('body_part_id', bodyPartId);
    }

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return data;
  }

  async create(dto: CreateExerciseDto) {
    const { data, error } = await this.supabase.db
      .from('exercises')
      .insert(dto)
      .select('*, body_parts(id, name)')
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  async update(id: string, dto: UpdateExerciseDto) {
    const { data, error } = await this.supabase.db
      .from('exercises')
      .update(dto)
      .eq('id', id)
      .select('*, body_parts(id, name)')
      .single();
    if (error) throw new NotFoundException(error.message);
    return data;
  }

  async remove(id: string) {
    const { error } = await this.supabase.db
      .from('exercises')
      .delete()
      .eq('id', id);
    if (error) throw new NotFoundException(error.message);
  }
}
