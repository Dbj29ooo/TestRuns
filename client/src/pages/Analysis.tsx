import { useSurveyResults, SurveyResponse } from "@/lib/surveyResults";
import { motion } from "framer-motion";
import { AlertCircle, TrendingUp, Lightbulb, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ProblemAnalysis {
  category: string;
  count: number;
  examples: string[];
  solutions: string[];
}

export default function Analysis() {
  const { responses } = useSurveyResults();

  // Analyze problems
  const analyzedProblems: Record<string, ProblemAnalysis> = {
    low_experience: {
      category: "Low Overall Experience",
      count: 0,
      examples: [],
      solutions: [
        "Retrain staff on customer service excellence",
        "Implement daily opening/closing checklists",
        "Conduct staff satisfaction surveys to improve morale",
        "Optimize workflow layout to reduce wait times",
        "Create clear standard operating procedures (SOPs) for every position",
      ],
    },
    poor_coffee_quality: {
      category: "Poor Coffee Quality",
      count: 0,
      examples: [],
      solutions: [
        "Deep clean espresso machines and grinders daily",
        "Change water filters (check if done in last 30 days)",
        "Implement standardized recipes for top 5 drinks posted at stations",
        "Conduct taste testing sessions with your team",
        "Store beans properly in cool, dark, dry conditions",
        "Schedule professional equipment servicing monthly",
        "Upgrade to commercial-grade filtration systems for consistent water quality",
        "Implement daily cupping sessions for quality control",
      ],
    },
    staff_service: {
      category: "Staff Service Issues",
      count: 0,
      examples: [],
      solutions: [
        "Hire staff who are passionate about coffee and customer service",
        "Provide professional barista training (espresso extraction, milk texturing)",
        "Cross-train employees to handle multiple positions",
        "Offer competitive wages and flexible scheduling to reduce turnover",
        "Hold regular staff meetings to address issues and share feedback",
        "Implement staff recognition programs for excellent service",
        "Invest in barista certifications and development",
      ],
    },
    wait_times: {
      category: "Long Wait Times",
      count: 0,
      examples: [],
      solutions: [
        "Add a second register to eliminate single-point bottleneck",
        "Implement QR code ordering systems for faster, error-free ordering",
        "Use POS data to forecast staffing needs during peak times",
        "Optimize workflow layout to reduce barista movement",
        "Create separate pickup area for delivery/mobile orders",
        "Streamline order processing procedures",
        "Add automation (cold-brew dispensers) to free up barista time",
      ],
    },
    equipment_failures: {
      category: "Equipment Failures",
      count: 0,
      examples: [],
      solutions: [
        "Schedule preventative maintenance monthly with qualified technicians",
        "Keep backup equipment on hand for breakdowns",
        "Budget 5-10% of revenue for equipment repairs/replacements",
        "Create equipment maintenance checklist for daily inspections",
        "Replace water filters regularly (every 3-6 months based on use)",
        "Establish relationships with reliable repair services in your area",
        "Track equipment downtime to identify chronically failing machines",
      ],
    },
  };

  // Count problems
  responses.forEach((response) => {
    const experience = response.answers.experience;
    const coffeeQuality = response.answers.coffee;

    if (experience < 6) {
      analyzedProblems.low_experience.count++;
      analyzedProblems.low_experience.examples.push(
        `Experience: ${experience}/10 - ${response.answers.improvement || "No feedback"}`
      );
    }

    if (coffeeQuality === "poor" || coffeeQuality === "okay") {
      analyzedProblems.poor_coffee_quality.count++;
      analyzedProblems.poor_coffee_quality.examples.push(
        `${response.answers.coffee} - ${response.answers.coffee_complaint || "No specific complaint"}`
      );
    }
  });

  const problemCategories = Object.values(analyzedProblems).filter(
    (p) => p.count > 0
  );

  const totalIssues = responses.filter(
    (r) => r.answers.experience < 7 || r.answers.coffee === "poor" || r.answers.coffee === "okay"
  ).length;

  return (
    <div className="space-y-6">
      {/* Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-muted-foreground">Total Responses</p>
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold text-foreground">{responses.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-destructive/5 border border-destructive/30 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-destructive">Issues Detected</p>
            <AlertCircle className="w-5 h-5 text-destructive" />
          </div>
          <p className="text-3xl font-bold text-destructive">{totalIssues}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-primary/5 border border-primary/30 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-primary">Health Score</p>
            <CheckCircle2 className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold text-primary">
            {responses.length > 0 
              ? Math.round(((responses.length - totalIssues) / responses.length) * 100)
              : 0}%
          </p>
        </motion.div>
      </div>

      {/* Problem Categories */}
      {problemCategories.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <CheckCircle2 className="w-12 h-12 mx-auto mb-4 text-primary opacity-50" />
          <p>No problems detected! Keep up the excellent work!</p>
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="text-2xl font-heading font-bold">Detected Problems</h2>
          {problemCategories.map((problem, index) => (
            <motion.div
              key={problem.category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-destructive/30 rounded-lg p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">
                    {problem.category}
                  </h3>
                  <p className="text-destructive font-medium mt-1">
                    {problem.count} customer{problem.count !== 1 ? "s" : ""} affected
                  </p>
                </div>
                <span className="bg-destructive/10 text-destructive px-3 py-1 rounded-full font-bold text-sm">
                  {problem.count}
                </span>
              </div>

              {problem.examples.length > 0 && (
                <div className="bg-background rounded p-3 space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">EXAMPLES FROM FEEDBACK:</p>
                  {problem.examples.slice(0, 3).map((example, i) => (
                    <p key={i} className="text-sm text-foreground">
                      • {example}
                    </p>
                  ))}
                </div>
              )}

              <div className="border-t border-border pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  <p className="font-medium text-foreground">Recommended Solutions:</p>
                </div>
                <ul className="space-y-2">
                  {problem.solutions.map((solution, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="text-sm text-foreground flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      {solution}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Best Practices */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-primary/5 border border-primary/30 rounded-lg p-6"
      >
        <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5" />
          Quick Wins to Implement Today
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="font-medium text-foreground mb-2">Immediate Actions (Today):</p>
            <ul className="text-sm space-y-1 text-foreground">
              <li>✓ Deep clean all equipment (especially grinders & espresso machines)</li>
              <li>✓ Change water filters if not done recently</li>
              <li>✓ Conduct taste testing with your team</li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-foreground mb-2">This Week:</p>
            <ul className="text-sm space-y-1 text-foreground">
              <li>✓ Create standardized recipes for top 5 drinks</li>
              <li>✓ Train staff on customer service recovery</li>
              <li>✓ Establish daily opening/closing checklist</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Ingredients & Sourcing */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-card border border-border rounded-lg p-6 space-y-6"
      >
        <h3 className="text-lg font-bold text-foreground">🔧 Ingredients & Supplies to Solve Problems</h3>

        <div className="space-y-4">
          {/* Coffee Beans */}
          <div className="border-b border-border pb-4">
            <p className="font-semibold text-foreground mb-2">Premium Coffee Beans</p>
            <p className="text-sm text-muted-foreground mb-3">High-quality, freshly roasted beans are essential for consistent coffee quality.</p>
            <div className="bg-background rounded p-3 space-y-2 text-sm">
              <p className="font-medium text-foreground">What to Look For:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Single-origin beans from reputable roasters (roasted within 2-4 weeks)</li>
                <li>• Specialty-grade coffee (SCA score 80+)</li>
                <li>• Different roast levels for menu variety (light, medium, dark)</li>
                <li>• Beans from regions like Ethiopia, Colombia, or Kenya for rich flavor</li>
              </ul>
              <p className="font-medium text-foreground mt-3">Recommended Suppliers:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Counter Culture Coffee, Blue Bottle, Intelligentsia, Illy, Lavazza</li>
                <li>• Local specialty roasters for unique blends and freshness</li>
              </ul>
            </div>
          </div>

          {/* Water Filtration */}
          <div className="border-b border-border pb-4">
            <p className="font-semibold text-foreground mb-2">Water Filtration System</p>
            <p className="text-sm text-muted-foreground mb-3">Water is 98% of coffee - poor water quality directly impacts taste.</p>
            <div className="bg-background rounded p-3 space-y-2 text-sm">
              <p className="font-medium text-foreground">Essential Components:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Commercial-grade water filtration system (removes chlorine, minerals, odors)</li>
                <li>• Replace filters every 3-6 months (monthly if high-volume)</li>
                <li>• Use filtered water for both brewing and steaming</li>
                <li>• Ideal water pH: 6.5-7.5 for optimal extraction</li>
              </ul>
              <p className="font-medium text-foreground mt-3">Product Recommendations:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• 3M Aqua-Pure commercial filters</li>
                <li>• Everpure or Pentair filtration systems</li>
                <li>• CafeJoyeux water testing kit to monitor quality</li>
              </ul>
            </div>
          </div>

          {/* Quality Milk */}
          <div className="border-b border-border pb-4">
            <p className="font-semibold text-foreground mb-2">Quality Milk & Dairy</p>
            <p className="text-sm text-muted-foreground mb-3">Fresh, properly stored milk creates smooth microfoam and better texture.</p>
            <div className="bg-background rounded p-3 space-y-2 text-sm">
              <p className="font-medium text-foreground">Quality Standards:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Use whole milk for best microfoam and mouthfeel</li>
                <li>• Source fresh milk daily or every 2 days (check expiration dates)</li>
                <li>• Maintain proper milk temperature (kept cold at 35-40°F)</li>
                <li>• Offer alternatives: oat milk (creamy), almond milk (light), soy milk (protein)</li>
              </ul>
              <p className="font-medium text-foreground mt-3">Recommended Sources:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Local dairy suppliers for freshness and quality</li>
                <li>• Barista-specific milk brands (designed for steaming)</li>
                <li>• Non-dairy alternatives from Oatly, Elmhurst, Ripple</li>
              </ul>
            </div>
          </div>

          {/* Espresso Machine Supplies */}
          <div className="border-b border-border pb-4">
            <p className="font-semibold text-foreground mb-2">Equipment & Consumables</p>
            <p className="text-sm text-muted-foreground mb-3">Maintain consistent quality through proper equipment maintenance.</p>
            <div className="bg-background rounded p-3 space-y-2 text-sm">
              <p className="font-medium text-foreground">Critical Supplies:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Espresso machine descaler (every 200-400 shots)</li>
                <li>• Replacement portafilter baskets & grouphead seals</li>
                <li>• Grinder burr replacements (wear affects consistency)</li>
                <li>• Quality paper filters & metal mesh filters</li>
                <li>• Backflush balls to clean grouphead regularly</li>
              </ul>
              <p className="font-medium text-foreground mt-3">Maintenance Schedule:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Daily: Purge grouphead, backflush, clean steam wand</li>
                <li>• Weekly: Deep clean portafilter & baskets</li>
                <li>• Monthly: Professional service & parts inspection</li>
                <li>• Quarterly: Replace water filters & full descale</li>
              </ul>
            </div>
          </div>

          {/* Specialty Ingredients */}
          <div>
            <p className="font-semibold text-foreground mb-2">Specialty Ingredients</p>
            <p className="text-sm text-muted-foreground mb-3">Enhance offerings and create memorable experiences.</p>
            <div className="bg-background rounded p-3 space-y-2 text-sm">
              <p className="font-medium text-foreground">Recommended Products:</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Real vanilla extract & syrups (avoid artificial flavors)</li>
                <li>• Premium chocolate (for mochas) - 70% cacao or higher</li>
                <li>• Caramel sauce made with real butter & cream</li>
                <li>• Honey or agave for natural sweetness</li>
                <li>• Spices: cinnamon (Ceylon, not cassia), nutmeg, cardamom</li>
                <li>• Seasonal ingredients to differentiate from competitors</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
