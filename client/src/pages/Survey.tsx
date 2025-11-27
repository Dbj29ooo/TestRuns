import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { useSurveyResults } from "@/lib/surveyResults";
import { Question, QuestionCard } from "@/components/survey/QuestionCard";
import { ProgressBar } from "@/components/survey/ProgressBar";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, LogIn } from "lucide-react";
import bgImage from '@assets/generated_images/soft_abstract_flowing_shapes_in_indigo_and_peach.png';

const COFFEE_MENU = [
  { id: "espresso", label: "Espresso" },
  { id: "americano", label: "Americano" },
  { id: "cappuccino", label: "Cappuccino" },
  { id: "latte", label: "Latte" },
  { id: "macchiato", label: "Macchiato" },
  { id: "cortado", label: "Cortado" },
  { id: "flat_white", label: "Flat White" },
  { id: "mocha", label: "Mocha" },
  { id: "caramel_macchiato", label: "Caramel Macchiato" },
  { id: "cold_brew", label: "Cold Brew" },
];

const QUESTIONS: Question[] = [
  {
    id: "coffee",
    text: "What coffee did you order today?",
    type: "select",
    description: "Choose from our menu.",
    options: COFFEE_MENU,
  },
  {
    id: "server",
    text: "Who was your server?",
    type: "text",
    description: "First name is just fine.",
  },
  {
    id: "experience",
    text: "How was your overall experience?",
    description: "Rate your visit from 1 to 10",
    type: "rating",
  },
  {
    id: "coffee",
    text: "How was your coffee?",
    type: "choice",
    options: [
      { id: "excellent", label: "Excellent - exceeded expectations" },
      { id: "very_good", label: "Very Good - exactly what I wanted" },
      { id: "good", label: "Good - solid and satisfying" },
      { id: "okay", label: "Okay - nothing special" },
      { id: "poor", label: "Poor - didn't meet expectations" },
    ],
  },
  {
    id: "improvement",
    text: "What would make you visit us every week?",
    description: "Your suggestions help us improve.",
    type: "text",
  },
];

export default function Survey() {
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [completed, setCompleted] = useState(false);
  const [dynamicQuestions, setDynamicQuestions] = useState(QUESTIONS);

  // Add email question if experience < 7
  const updateDynamicQuestions = (newAnswers: Record<string, any>) => {
    const experience = newAnswers.experience;
    const baseQuestions = QUESTIONS;
    
    if (experience && experience < 7) {
      const emailQuestionExists = baseQuestions.some(q => q.id === "email");
      if (!emailQuestionExists) {
        const updatedQuestions = [...baseQuestions];
        updatedQuestions.splice(5, 0, {
          id: "email",
          text: "We'd like to make this right. What's the best email to reach you?",
          type: "text",
          description: "So we can follow up with you personally.",
        });
        setDynamicQuestions(updatedQuestions);
      }
    } else {
      // Remove email question if exists
      const filtered = baseQuestions.filter(q => q.id !== "email");
      setDynamicQuestions(filtered);
    }
  };

  const currentQuestion = dynamicQuestions[currentIndex];
  const progress = ((currentIndex + 1) / dynamicQuestions.length) * 100;

  const handleStart = () => {
    setStarted(true);
  };

  const handleAnswer = (value: any) => {
    const newAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(newAnswers);
    updateDynamicQuestions(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex < dynamicQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      handleComplete();
    }
  };

  const [, navigate] = useLocation();
  const { addResponse } = useSurveyResults();

  const handleComplete = () => {
    addResponse(answers);
    setCompleted(true);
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

        {/* Staff Login Link */}
        <div className="absolute top-6 right-6 z-20">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/login")}
            className="flex items-center gap-2 rounded-full"
            data-testid="button-staff-login"
          >
            <LogIn className="w-4 h-4" />
            Staff Login
          </Button>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-2xl mx-auto px-6 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-6 tracking-tight text-gradient">
            We'd Love Your Feedback
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 font-light max-w-lg mx-auto leading-relaxed">
            Help us improve your dining experience. It will only take 2 minutes.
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
    // Detect negative feedback
    const hasNegativeFeedback = 
      answers.experience < 6 || 
      answers.coffee === "okay" || 
      answers.coffee === "poor";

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
          <p className="text-xl text-muted-foreground mb-4">
            We truly appreciate your feedback!
          </p>
          {hasNegativeFeedback && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-primary/10 border-2 border-primary rounded-xl p-6 mb-8 text-base"
            >
              <p className="font-semibold text-foreground mb-2">We're Working to Fix It</p>
              <p className="text-muted-foreground">
                Our team has received your concerns and is actively working on improvements. We value your input and will make it right.
              </p>
            </motion.div>
          )}
          <p className="text-base text-muted-foreground mb-8">
            We hope to see you again soon!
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
            <span>Question {currentIndex + 1} of {dynamicQuestions.length}</span>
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
