import type { UserProfile, Goal, Scheme, LearningProgress, Conversation } from '@/types';
import { supabase, isSupabaseConfigured } from './supabaseClient';

export async function loadProfile(): Promise<UserProfile | null> {
  if (!isSupabaseConfigured) return null;
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error || !data) return null;
    return data as UserProfile;
  } catch {
    return null;
  }
}

export async function saveProfile(profile: UserProfile): Promise<UserProfile | null> {
  if (!isSupabaseConfigured) return profile;
  try {
    if (profile.id) {
      const { data, error } = await supabase
        .from('users')
        .update({
          name: profile.name,
          age: profile.age,
          income: profile.income,
          occupation: profile.occupation,
          location: profile.location,
          language: profile.language,
          literacy_level: profile.literacy_level,
          goal: profile.goal,
        })
        .eq('id', profile.id)
        .select()
        .single();
      if (!error && data) return data as UserProfile;
    } else {
      const { data, error } = await supabase
        .from('users')
        .insert({
          name: profile.name,
          age: profile.age,
          income: profile.income,
          occupation: profile.occupation,
          location: profile.location,
          language: profile.language,
          literacy_level: profile.literacy_level,
          goal: profile.goal,
        })
        .select()
        .single();
      if (!error && data) return data as UserProfile;
    }
  } catch {
    // fall through
  }
  return profile;
}

export async function loadGoals(userId?: string): Promise<Goal[]> {
  if (!isSupabaseConfigured || !userId) return [];
  try {
    const { data, error } = await supabase
      .from('goals')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error || !data) return [];
    return data as Goal[];
  } catch {
    return [];
  }
}

export async function saveGoal(goal: Goal): Promise<Goal | null> {
  if (!isSupabaseConfigured || !goal.user_id) return goal;
  try {
    if (goal.id) {
      const { data, error } = await supabase
        .from('goals')
        .update({
          goal_type: goal.goal_type,
          target_amount: goal.target_amount,
          current_amount: goal.current_amount,
          monthly_target: goal.monthly_target,
          status: goal.status,
        })
        .eq('id', goal.id)
        .select()
        .single();
      if (!error && data) return data as Goal;
    } else {
      const { data, error } = await supabase
        .from('goals')
        .insert({
          user_id: goal.user_id,
          goal_type: goal.goal_type,
          target_amount: goal.target_amount,
          current_amount: goal.current_amount,
          monthly_target: goal.monthly_target,
          status: goal.status,
        })
        .select()
        .single();
      if (!error && data) return data as Goal;
    }
  } catch {
    // fall through
  }
  return goal;
}

export async function deleteGoal(goalId: string): Promise<boolean> {
  if (!isSupabaseConfigured) return true;
  try {
    const { error } = await supabase.from('goals').delete().eq('id', goalId);
    return !error;
  } catch {
    return false;
  }
}

export async function loadSchemes(): Promise<Scheme[]> {
  if (!isSupabaseConfigured) return [];
  try {
    const { data, error } = await supabase.from('schemes').select('*');
    if (error || !data) return [];
    return data as Scheme[];
  } catch {
    return [];
  }
}

export async function loadLearningProgress(userId?: string): Promise<LearningProgress[]> {
  if (!isSupabaseConfigured || !userId) return [];
  try {
    const { data, error } = await supabase
      .from('learning_progress')
      .select('*')
      .eq('user_id', userId);
    if (error || !data) return [];
    return data as LearningProgress[];
  } catch {
    return [];
  }
}

export async function saveLearningProgress(progress: LearningProgress): Promise<void> {
  if (!isSupabaseConfigured || !progress.user_id) return;
  try {
    const { data: existing } = await supabase
      .from('learning_progress')
      .select('id')
      .eq('user_id', progress.user_id)
      .eq('topic', progress.topic)
      .maybeSingle();

    if (existing) {
      await supabase
        .from('learning_progress')
        .update({ completed: progress.completed, score: progress.score })
        .eq('id', existing.id);
    } else {
      await supabase.from('learning_progress').insert({
        user_id: progress.user_id,
        topic: progress.topic,
        level: progress.level,
        completed: progress.completed,
        score: progress.score,
      });
    }
  } catch {
    // ignore
  }
}

export async function saveConversation(conv: Conversation): Promise<void> {
  if (!isSupabaseConfigured || !conv.user_id) return;
  try {
    await supabase.from('conversations').insert({
      user_id: conv.user_id,
      user_message: conv.user_message,
      intent: conv.intent,
      ai_response: conv.ai_response,
      language: conv.language,
    });
  } catch {
    // ignore
  }
}
