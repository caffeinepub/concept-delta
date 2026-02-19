import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import { Principal } from '@dfinity/principal';
import type { User, Question, Test, Result, LeaderboardEntry, Suggestion } from '../backend';

export function useGetUser(principal?: string) {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery<User | null>({
    queryKey: ['user', principal || identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !identity) return null;
      try {
        const principalToFetch = principal || identity.getPrincipal().toString();
        const user = await actor.getUser(Principal.fromText(principalToFetch));
        return user;
      } catch (error) {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!identity
  });
}

export function useRegisterUser() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ email, name, userClass }: { email: string; name: string; userClass: number }) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.registerUser(email, name, BigInt(userClass));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
    }
  });
}

export function useUpdateUser() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, userClass }: { name: string; userClass: number }) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.updateUser(name, BigInt(userClass));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
    }
  });
}

export function useVerifySubscription() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ principal, verified }: { principal: string; verified: boolean }) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.verifySubscription(Principal.fromText(principal), verified);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
    }
  });
}

export function useGetAvailableTests(userClass?: number) {
  const { actor, isFetching } = useActor();

  return useQuery<Test[]>({
    queryKey: ['availableTests', userClass],
    queryFn: async () => {
      if (!actor || !userClass) return [];
      return await actor.getAvailableTests(BigInt(userClass));
    },
    enabled: !!actor && !isFetching && !!userClass
  });
}

export function useGetTestById(testId?: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Test | null>({
    queryKey: ['test', testId],
    queryFn: async () => {
      if (!actor || !testId) return null;
      try {
        return await actor.getTestById(BigInt(testId));
      } catch (error) {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!testId
  });
}

export function useGetQuestion(questionId?: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Question | null>({
    queryKey: ['question', questionId?.toString()],
    queryFn: async () => {
      if (!actor || !questionId) return null;
      try {
        return await actor.getQuestion(questionId);
      } catch (error) {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!questionId
  });
}

export function useGetAllQuestions(subject?: string | null, questionClass?: number | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Question[]>({
    queryKey: ['questions', subject, questionClass],
    queryFn: async () => {
      if (!actor) return [];
      return await actor.getAllQuestions(subject || null, questionClass ? BigInt(questionClass) : null);
    },
    enabled: !!actor && !isFetching
  });
}

export function useCreateQuestion() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      questionText: string | null;
      questionImage: Uint8Array | null;
      option1Text: string | null;
      option1Image: Uint8Array | null;
      option2Text: string | null;
      option2Image: Uint8Array | null;
      option3Text: string | null;
      option3Image: Uint8Array | null;
      option4Text: string | null;
      option4Image: Uint8Array | null;
      correctAnswer: number;
      explanation: string;
      subject: string;
      questionClass: number;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.createQuestion(
        data.questionText,
        data.questionImage,
        data.option1Text,
        data.option1Image,
        data.option2Text,
        data.option2Image,
        data.option3Text,
        data.option3Image,
        data.option4Text,
        data.option4Image,
        BigInt(data.correctAnswer),
        data.explanation,
        data.subject,
        BigInt(data.questionClass)
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['questions'] });
    }
  });
}

export function useDeleteQuestion() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (questionId: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.deleteQuestion(questionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['questions'] });
    }
  });
}

export function useCreateTest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      testType: string;
      subject: string;
      testClass: number;
      section1Duration: number;
      section2Duration: number | null;
      questionIDs: bigint[];
      marksPerQuestion: number;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.createTest(
        data.name,
        data.testType,
        data.subject,
        BigInt(data.testClass),
        BigInt(data.section1Duration),
        data.section2Duration ? BigInt(data.section2Duration) : null,
        data.questionIDs,
        BigInt(data.marksPerQuestion)
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availableTests'] });
    }
  });
}

export function usePublishTest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (testId: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.publishTest(testId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availableTests'] });
    }
  });
}

export function useDeleteTest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (testId: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.deleteTest(testId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availableTests'] });
    }
  });
}

export function useSubmitTest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      testId: bigint;
      answers: bigint[];
      section1Time: bigint;
      section2Time: bigint | null;
      markedForReview: boolean[];
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.submitTest(
        data.testId,
        data.answers,
        data.section1Time,
        data.section2Time,
        data.markedForReview
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['results'] });
      queryClient.invalidateQueries({ queryKey: ['leaderboard'] });
    }
  });
}

export function useGetLeaderboard(testId?: string) {
  const { actor, isFetching } = useActor();

  return useQuery<LeaderboardEntry[]>({
    queryKey: ['leaderboard', testId],
    queryFn: async () => {
      if (!actor || !testId) return [];
      return await actor.getLeaderboard(BigInt(testId));
    },
    enabled: !!actor && !isFetching && !!testId
  });
}

export function useSubmitSuggestion() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (text: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.submitSuggestion(text);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['suggestions'] });
    }
  });
}

export function useGetSuggestions() {
  const { actor, isFetching } = useActor();

  return useQuery<Suggestion[]>({
    queryKey: ['suggestions'],
    queryFn: async () => {
      if (!actor) return [];
      return await actor.getSuggestions();
    },
    enabled: !!actor && !isFetching
  });
}

export function useUpdateSuggestionStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status }: { id: bigint; status: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.updateSuggestionStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['suggestions'] });
    }
  });
}

export function useBlockUser() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (principal: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return await actor.blockUser(Principal.fromText(principal));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
    }
  });
}
