import { supabase } from '../lib/supabase';

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  listing_id?: string;
  content: string;
  is_read: boolean;
  created_at: string;
}

export interface MessageWithProfiles extends Message {
  sender?: {
    id: string;
    name: string;
    avatar_url?: string;
  };
  receiver?: {
    id: string;
    name: string;
    avatar_url?: string;
  };
  listing?: {
    id: string;
    title: string;
  };
}

export interface Conversation {
  other_user_id: string;
  other_user_name: string;
  other_user_avatar?: string;
  last_message: string;
  last_message_time: string;
  unread_count: number;
}

export interface SendMessageData {
  receiver_id: string;
  content: string;
  listing_id?: string;
}

export const messageService = {
  async sendMessage(data: SendMessageData): Promise<Message | null> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const { data: message, error } = await supabase
      .from('messages')
      .insert({
        sender_id: user.id,
        receiver_id: data.receiver_id,
        content: data.content,
        listing_id: data.listing_id,
        is_read: false,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return message;
  },

  async getConversation(otherUserId: string): Promise<MessageWithProfiles[]> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const { data, error } = await supabase
      .from('messages')
      .select(`
        *,
        sender:profiles!messages_sender_id_fkey (
          id,
          name,
          avatar_url
        ),
        receiver:profiles!messages_receiver_id_fkey (
          id,
          name,
          avatar_url
        ),
        listing:listings (
          id,
          title
        )
      `)
      .or(`and(sender_id.eq.${user.id},receiver_id.eq.${otherUserId}),and(sender_id.eq.${otherUserId},receiver_id.eq.${user.id})`)
      .order('created_at', { ascending: true });

    if (error) {
      throw error;
    }

    return data || [];
  },

  async getConversations(): Promise<Conversation[]> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const { data, error } = await supabase
      .from('messages')
      .select(`
        *,
        sender:profiles!messages_sender_id_fkey (
          id,
          name,
          avatar_url
        ),
        receiver:profiles!messages_receiver_id_fkey (
          id,
          name,
          avatar_url
        )
      `)
      .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    const conversations = new Map<string, Conversation>();

    data?.forEach((message: MessageWithProfiles) => {
      const isReceiver = message.receiver_id === user.id;
      const otherUserId = isReceiver ? message.sender_id : message.receiver_id;
      const otherUser = isReceiver ? message.sender : message.receiver;

      if (!conversations.has(otherUserId) && otherUser) {
        const userMessages = data.filter(
          (m: Message) =>
            (m.sender_id === user.id && m.receiver_id === otherUserId) ||
            (m.sender_id === otherUserId && m.receiver_id === user.id)
        );

        const unreadCount = userMessages.filter(
          (m: Message) => m.receiver_id === user.id && !m.is_read
        ).length;

        conversations.set(otherUserId, {
          other_user_id: otherUserId,
          other_user_name: otherUser.name,
          other_user_avatar: otherUser.avatar_url,
          last_message: message.content,
          last_message_time: message.created_at,
          unread_count: unreadCount,
        });
      }
    });

    return Array.from(conversations.values());
  },

  async markAsRead(messageId: string): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const { error } = await supabase
      .from('messages')
      .update({ is_read: true })
      .eq('id', messageId)
      .eq('receiver_id', user.id);

    if (error) {
      throw error;
    }
  },

  async markConversationAsRead(otherUserId: string): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('User must be authenticated');
    }

    const { error } = await supabase
      .from('messages')
      .update({ is_read: true })
      .eq('sender_id', otherUserId)
      .eq('receiver_id', user.id)
      .eq('is_read', false);

    if (error) {
      throw error;
    }
  },

  async getUnreadCount(): Promise<number> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return 0;
    }

    const { count, error } = await supabase
      .from('messages')
      .select('*', { count: 'exact', head: true })
      .eq('receiver_id', user.id)
      .eq('is_read', false);

    if (error) {
      throw error;
    }

    return count || 0;
  },

  async deleteMessage(messageId: string): Promise<void> {
    const { error } = await supabase
      .from('messages')
      .delete()
      .eq('id', messageId);

    if (error) {
      throw error;
    }
  },

  subscribeToMessages(
    callback: (message: Message) => void
  ): { unsubscribe: () => void } {
    const channel = supabase
      .channel('messages')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
        },
        (payload) => {
          callback(payload.new as Message);
        }
      )
      .subscribe();

    return {
      unsubscribe: () => {
        supabase.removeChannel(channel);
      },
    };
  },
};
