"use client";

import { useState } from "react";
import { createInterviewAction } from "@/app/actions/interview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CreateInterviewForm({ onSuccess }: { onSuccess: () => void }) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const title = formData.get("title") as string;
    const company = formData.get("company") as string;
    const techStack = formData.get("techStack") as string;

    try {
      await createInterviewAction(title, company, techStack);
      onSuccess();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-2">
      <fieldset disabled={isLoading} className="space-y-4 border-none p-0 m-0">
        <div className="space-y-1.5">
          <Label htmlFor="title" className="text-xs text-neutral-300">
            Job Title
          </Label>
          <Input
            id="title"
            name="title"
            required
            placeholder="e.g. Frontend Developer"
            className="bg-white/5 border-white/10 text-white"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="company" className="text-xs text-neutral-300">
            Target Company
          </Label>
          <Input
            id="company"
            name="company"
            required
            placeholder="e.g. Google"
            className="bg-white/5 border-white/10 text-white"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="techStack" className="text-xs text-neutral-300">
            Tech Stack
          </Label>
          <Input
            id="techStack"
            name="techStack"
            required
            placeholder="e.g. React, Node"
            className="bg-white/5 border-white/10 text-white"
          />
        </div>
      </fieldset>

      <div className="pt-4 border-t border-white/10 flex justify-end gap-2">
        <Button
          type="submit"
          disabled={isLoading}
          className="bg-white text-black w-full"
        >
          {isLoading ? "Saving in Neon..." : "Save & Create"}
        </Button>
      </div>
    </form>
  );
}
