"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CreateInterviewForm } from "./CreateInterviewForm";

interface CreateInterviewModalProps {
  triggerText?: string;
  className?: string;
}

export function CreateInterviewModal({ 
  triggerText = "+ Create Interview", 
  className = "bg-white text-black hover:bg-neutral-200"
}: CreateInterviewModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={
          <Button className={className}>
            {triggerText}
          </Button>
        }
      />
      <DialogContent className="sm:max-w-[425px] bg-[#0a0f1d] border-white/10 text-white">
        <DialogHeader>
          <DialogTitle>Create New Interview</DialogTitle>
          <DialogDescription className="text-neutral-400">
            Enter your role details to generate your AI interview session.
          </DialogDescription>
        </DialogHeader>

        <CreateInterviewForm onSuccess={() => setIsOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}