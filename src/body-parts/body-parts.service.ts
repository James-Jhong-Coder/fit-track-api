import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreateBodyPartDto } from './dto/create-body-part.dto';

@Injectable()
export class BodyPartsService {
  constructor(private readonly supabase: SupabaseService) {}

  async findAll() {
    const { data, error } = await this.supabase.db
      .from('body_parts')
      .select('*')
      .order('created_at');
    if (error) throw new Error(error.message);
    return data;
  }

  async create(dto: CreateBodyPartDto) {
    const { data, error } = await this.supabase.db
      .from('body_parts')
      .insert(dto)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  async remove(id: string) {
    const { error } = await this.supabase.db
      .from('body_parts')
      .delete()
      .eq('id', id);
    if (error) throw new NotFoundException(error.message);
  }
}
