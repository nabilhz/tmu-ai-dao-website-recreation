import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Member, ContactForm, Response } from '../backend';

export function useGetAllMembers() {
  const { actor, isFetching } = useActor();

  return useQuery<Member[]>({
    queryKey: ['members'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllMembers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitContactForm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation<
    Response,
    Error,
    { firstName: string; lastName: string; email: string; message: string }
  >({
    mutationFn: async ({ firstName, lastName, email, message }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.submitContactForm(firstName, lastName, email, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contactForms'] });
    },
  });
}

export function useSubscribeNewsletter() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation<Response, Error, string>({
    mutationFn: async (email: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.subscribeNewsletter(email);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['newsletterSubscribers'] });
    },
  });
}
