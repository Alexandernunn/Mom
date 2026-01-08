import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import type { InsertApplication } from "@shared/schema";
import { mockStorage } from "@/lib/mockStorage";

export function useCreateApplication() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertApplication) => {
      const validated = api.applications.create.input.parse(data);
      
      try {
        const res = await fetch(api.applications.create.path, {
          method: api.applications.create.method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(validated),
        });

        if (!res.ok) {
          throw new Error('Backend unavailable');
        }
        return api.applications.create.responses[201].parse(await res.json());
      } catch (e) {
        console.warn("Backend unavailable, using mock storage", e);
        return mockStorage.applications.create(validated);
      }
    },
    onSuccess: () => {
      toast({
        title: "Application Received",
        description: "We will review your submission shortly.",
        className: "bg-[#0E0E0E] border-[#C9A24D] text-[#F6F1EB]"
      });
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
