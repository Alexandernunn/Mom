import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import type { InsertSubscriber } from "@shared/schema";
import { mockStorage } from "@/lib/mockStorage";

export function useCreateSubscriber() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: InsertSubscriber) => {
      const validated = api.subscribers.create.input.parse(data);
      
      try {
        const res = await fetch(api.subscribers.create.path, {
          method: api.subscribers.create.method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(validated),
        });

        if (!res.ok) {
          throw new Error('Backend unavailable');
        }
        
        return api.subscribers.create.responses[201].parse(await res.json());
      } catch (e) {
        console.warn("Backend unavailable, using mock storage", e);
        try {
          return mockStorage.subscribers.create(validated);
        } catch (err: any) {
          throw new Error(err.message || "Failed to subscribe");
        }
      }
    },
    onSuccess: () => {
      toast({
        title: "Welcome to the inner circle.",
        description: "You have been added to the waitlist.",
        variant: "default", 
        className: "bg-[#0E0E0E] border-[#C9A24D] text-[#F6F1EB]"
      });
    },
    onError: (error) => {
      toast({
        title: "Something went wrong",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
