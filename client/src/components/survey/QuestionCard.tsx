import { motion } from "framer-motion";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export type QuestionType = "text" | "choice" | "rating" | "select";

export interface Question {
  id: string;
  text: string;
  description?: string;
  type: QuestionType;
  options?: { id: string; label: string }[];
}

interface QuestionCardProps {
  question: Question;
  value: any;
  onChange: (value: any) => void;
  onNext: () => void;
}

export function QuestionCard({ question, value, onChange, onNext }: QuestionCardProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && value) {
      onNext();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-3xl md:text-4xl font-heading font-semibold text-foreground mb-4 leading-tight">
          {question.text}
        </h2>
        
        {question.description && (
          <p className="text-lg text-muted-foreground mb-8 font-light">
            {question.description}
          </p>
        )}

        <div className="space-y-6">
          {question.type === "text" && (
            <div className="space-y-4">
              <input
                type="text"
                value={value || ""}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your answer here..."
                className="w-full bg-transparent border-b-2 border-input py-4 text-2xl md:text-3xl text-primary placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-colors"
                autoFocus
                data-testid={`input-${question.id}`}
              />
              {value && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={onNext}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-medium shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all active:scale-95"
                  data-testid="button-submit-text"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          )}

          {question.type === "choice" && (
            <div className="space-y-3">
              {question.options?.map((option, index) => (
                <motion.button
                  key={option.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => {
                    onChange(option.id);
                    setTimeout(onNext, 300); // Auto advance
                  }}
                  className={cn(
                    "w-full text-left p-4 md:p-6 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group hover:border-primary/50 hover:bg-primary/5",
                    value === option.id
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-transparent bg-card shadow-sm hover:shadow-md"
                  )}
                  data-testid={`option-${option.id}`}
                >
                  <div className="flex items-center gap-4">
                    <span className={cn(
                      "flex items-center justify-center w-8 h-8 rounded-md text-sm font-medium border transition-colors",
                      value === option.id 
                        ? "bg-primary text-primary-foreground border-primary" 
                        : "bg-muted text-muted-foreground border-transparent group-hover:border-primary/30"
                    )}>
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="text-lg md:text-xl font-medium text-foreground/90">
                      {option.label}
                    </span>
                  </div>
                  {value === option.id && (
                    <Check className="w-5 h-5 text-primary animate-in zoom-in duration-200" />
                  )}
                </motion.button>
              ))}
            </div>
          )}

          {question.type === "rating" && (
            <div className="flex flex-wrap gap-2 md:gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rating, index) => (
                <motion.button
                  key={rating}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    onChange(rating);
                    setTimeout(onNext, 300);
                  }}
                  className={cn(
                    "w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center text-lg font-medium transition-all duration-200 hover:scale-110",
                    value === rating
                      ? "bg-primary text-primary-foreground shadow-lg scale-110"
                      : "bg-card text-foreground shadow-sm hover:bg-primary/20"
                  )}
                  data-testid={`rating-${rating}`}
                >
                  {rating}
                </motion.button>
              ))}
            </div>
          )}

          {question.type === "select" && (
            <div className="space-y-4">
              <Select value={value || ""} onValueChange={(val) => onChange(val)}>
                <SelectTrigger className="w-full bg-card border-2 border-input py-6 text-lg rounded-xl hover:border-primary/50 transition-all data-[state=open]:border-primary data-[state=open]:shadow-lg" data-testid={`select-${question.id}`}>
                  <SelectValue placeholder="Select an option..." />
                </SelectTrigger>
                <SelectContent className="rounded-xl" data-testid={`select-content-${question.id}`}>
                  {question.options?.map((option) => (
                    <SelectItem key={option.id} value={option.id} className="text-base cursor-pointer">
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {value && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={onNext}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-medium shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all active:scale-95"
                  data-testid="button-submit-select"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          )}
        </div>

        {question.type !== "text" && (
          <div className="mt-12 flex justify-end">
            {value && (
              <button
                onClick={onNext}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-full text-lg font-medium shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all active:scale-95 group"
                data-testid="button-next"
              >
                OK
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
