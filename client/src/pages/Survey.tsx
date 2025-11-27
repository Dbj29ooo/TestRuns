import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Question, QuestionCard } from "@/components/survey/QuestionCard";
import { ProgressBar } from "@/components/survey/ProgressBar";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import bgImage from '@assets/generated_images/soft_abstract_flowing_shapes_in_indigo_and_peach.png';

const QUESTIONS: Question[] = [
  {
    id: "role",
    text: "What best describes your role?",
    description: "This helps us tailor the experience for you.",
    type: "choice",
    options: [
      { id: "founder", label: "Founder / Entrepreneur" },
      { id: "developer", label: "Software Engineer" },
      { id: "designer", label: "Product Designer" },
      { id: "manager", label: "Product Manager" },
      { id: "other", label: "Other" },
    ],
  },
  {
    id: "goal",
    text: "What is your main goal today?",
    type: "text",
  },
  {
    id: "satisfaction",
    text: "How satisfied are you with your current workflow?",
    description: "On a scale from 1 to 10",
    type: "rating",
  },
  {
    id: "features",
    text: "Which feature matters most to you?",
    type: "choice",
    options: [
      { id: "speed", label: "Development Speed" },
      { id: "quality", label: "Code Quality" },
      { id: "collab", label: "Real-time Collaboration" },
      { id: "deploy", label: "One-click Deployment" },
    ],
  },
];

export default function Survey() {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / QUESTIONS.length) * 100;

  const handleStart = () => {
    setStarted(true);
  };

  const handleAnswer = (value: any) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  if (!started) {
    return (
      <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-background">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
           <img 
            src={bgImage} 
            alt="Background" 
            className="w-full h-full object-cover opacity-40"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-2xl mx-auto px-6 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-6 tracking-tight text-gradient">
            Shape the Future
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 font-light max-w-lg mx-auto leading-relaxed">
            We want to hear your thoughts. It will only take 2 minutes to help us build something better.
          </p>
          <Button 
            size="lg" 
            onClick={handleStart}
            className="text-lg px-10 py-8 rounded-full shadow-2xl hover:shadow-primary/20 transition-all hover:scale-105"
            data-testid="button-start"
          >
            Start Survey
            <ArrowRight className="ml-2 w-6 h-6" />
          </Button>
        </motion.div>
      </div>
    );
  }

  if (completed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-lg mx-auto"
        >
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 text-primary">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-4xl font-heading font-bold mb-4">Thank You!</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Your feedback is incredibly valuable to us. We've recorded your responses.
          </p>
          <Button 
            variant="outline" 
            onClick={() => window.location.reload()}
            className="rounded-full"
          >
            Back to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="w-full px-6 py-8 md:px-12 md:py-12 max-w-5xl mx-auto flex-1 flex flex-col">
        <div className="mb-12">
          <div className="flex justify-between text-sm font-medium text-muted-foreground mb-2">
            <span>Question {currentIndex + 1} of {QUESTIONS.length}</span>
            <span>{Math.round(progress)}% completed</span>
          </div>
          <ProgressBar progress={progress} />
        </div>

        <div className="flex-1 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              value={answers[currentQuestion.id]}
              onChange={handleAnswer}
              onNext={handleNext}
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
