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
              <p className="font-medium text-foreground">Where to Buy:</p>
              <div className="space-y-2 text-muted-foreground">
                <p>🏆 <strong>Counter Culture Coffee (Best for Training)</strong> - Wholesale Program</p>
                <a href="https://counterculturecoffee.com/wholesale" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://counterculturecoffee.com/wholesale
                </a>
                <p className="text-xs">Direct Trade, training centers, free education programs</p>

                <p className="mt-3">📦 <strong>Black Ink Coffee (Best for Volume)</strong></p>
                <a href="https://blackinkcoffee.com/pages/wholesale-coffee" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://blackinkcoffee.com/pages/wholesale-coffee
                </a>
                <p className="text-xs">Free nationwide shipping, specialty-grade beans, $80+ rating</p>

                <p className="mt-3">🚀 <strong>Driven Coffee (Best for Consulting)</strong></p>
                <a href="https://www.drivencoffee.com/pages/wholesale" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://www.drivencoffee.com/pages/wholesale
                </a>
                <p className="text-xs">Includes café consulting + barista training + dedicated account managers</p>

                <p className="mt-3">♻️ <strong>Specialty Java Inc. (Organic)</strong></p>
                <a href="https://www.specialtyjava.com/wholesale.htm" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://www.specialtyjava.com/wholesale.htm
                </a>
                <p className="text-xs">USDA Organic & Fair Trade Certified, free private label service</p>
              </div>
            </div>
          </div>

          {/* Water Filtration */}
          <div className="border-b border-border pb-4">
            <p className="font-semibold text-foreground mb-2">Water Filtration System</p>
            <p className="text-sm text-muted-foreground mb-3">Water is 98% of coffee - poor water quality directly impacts taste.</p>
            <div className="bg-background rounded p-3 space-y-2 text-sm">
              <p className="font-medium text-foreground">Where to Buy (Everpure Brand - Industry Standard):</p>
              <div className="space-y-2 text-muted-foreground">
                <p>🏆 <strong>Official Pentair Everpure Site</strong></p>
                <a href="https://www.pentair.com/en-us/commercial-filtration/everpure.html" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://www.pentair.com/en-us/commercial-filtration/everpure.html
                </a>
                <p className="text-xs">View systems, tech specs, contact for consultation</p>

                <p className="mt-3">💰 <strong>Voltage Restaurant Supply (Free Shipping)</strong></p>
                <a href="https://www.voltagerestaurantsupply.com/collections/everpure" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://www.voltagerestaurantsupply.com/collections/everpure
                </a>
                <p className="text-xs">Best prices, free shipping on orders</p>

                <p className="mt-3">🚀 <strong>WebstaurantStore (Full Selection)</strong></p>
                <a href="https://www.webstaurantstore.com/14023/water-filtration-systems-and-cartridges-for-coffee-espresso-and-tea-brewers.html?vendor=Everpure" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → WebstaurantStore (Everpure Coffee Filters)
                </a>
                <p className="text-xs">All models, replacement cartridges, bulk options</p>

                <p className="mt-3">☕ <strong>Seattle Coffee Gear (Coffee-Focused)</strong></p>
                <a href="https://www.seattlecoffeegear.com/collections/everpure" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://www.seattlecoffeegear.com/collections/everpure
                </a>
                <p className="text-xs">Expert advice, coffee equipment specialists</p>

                <p className="mt-3">📦 <strong>Amazon</strong> - Model QL3-BH2 (Small Shops)</p>
                <a href="https://www.amazon.com/Everpure-EV9272-00-QL3-BH2-Coffee-Filter/dp/B005INBG1Q" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → Amazon: Everpure QL3-BH2
                </a>
              </div>
            </div>
          </div>

          {/* Quality Milk */}
          <div className="border-b border-border pb-4">
            <p className="font-semibold text-foreground mb-2">Quality Milk & Dairy (Wholesale)</p>
            <p className="text-sm text-muted-foreground mb-3">Fresh, properly stored milk creates smooth microfoam and better texture.</p>
            <div className="bg-background rounded p-3 space-y-2 text-sm">
              <p className="font-medium text-foreground">Oat Milk - Wholesale Options:</p>
              <div className="space-y-2 text-muted-foreground">
                <p>🥛 <strong>Oatly Barista Edition (Most Popular)</strong></p>
                <a href="https://www.baristaunderground.com/products/oatly-barista" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → Barista Underground: $25-30/case (40% off retail)
                </a>
                <p className="text-xs">No minimums, fast shipping - 12×32oz case</p>

                <p className="mt-2">🌾 <strong>Elmhurst Barista Oat Milk (Cleanest)</strong></p>
                <a href="https://wholesale.elmhurst1925.com/products/barista-oats" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → Elmhurst Wholesale Direct: 6×32oz case
                </a>
                <p className="text-xs">Only 5 ingredients, no added oils, better foaming</p>

                <p className="mt-2">📦 <strong>WebstaurantStore (All Brands)</strong></p>
                <a href="https://www.webstaurantstore.com/62897/non-dairy-milk.html?filter=type:oat-milk" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://www.webstaurantstore.com (Bulk Oat Milk)
                </a>
                <p className="text-xs">Oatly, Elmhurst, Pacific Foods, Califia Farms options</p>

                <p className="mt-3">🥗 <strong>For Whole Dairy Milk:</strong> Contact local dairy suppliers or use WebstaurantStore</p>
              </div>
            </div>
          </div>

          {/* Espresso Machine Supplies */}
          <div className="border-b border-border pb-4">
            <p className="font-semibold text-foreground mb-2">Equipment & Consumables (Wholesale)</p>
            <p className="text-sm text-muted-foreground mb-3">Maintain consistent quality through proper equipment maintenance.</p>
            <div className="bg-background rounded p-3 space-y-2 text-sm">
              <p className="font-medium text-foreground">Descalers & Cleaners:</p>
              <div className="space-y-2 text-muted-foreground">
                <p>🧹 <strong>Urnex Dezcal (Industry Standard)</strong> - ~$12-15</p>
                <a href="https://www.amazon.com/Urnex-Dezcal-Espresso-Descaler-Cleaner/dp/B003PSJ7F8" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → Amazon: Urnex Dezcal (3-4 uses)
                </a>
                <p className="text-xs">NSF certified, biodegradable, works with all machines</p>

                <p className="mt-2">🏪 <strong>Anthony's Espresso (Full Selection)</strong></p>
                <a href="https://anthonysespresso.com/collections/descaling-cleaning-products" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://anthonysespresso.com (Descaling & Cleaning)
                </a>
                <p className="text-xs">Professional-grade supplies, brand-specific options</p>
              </div>

              <p className="font-medium text-foreground mt-3">Portafilter Baskets & Parts:</p>
              <div className="space-y-2 text-muted-foreground">
                <p>⭐ <strong>IMS Nanotech Baskets (Best Quality)</strong> - $25-45</p>
                <a href="https://caffewerks.com/collections/espresso-machine-parts" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → CaffeWerks: IMS Baskets & Components
                </a>

                <p className="mt-2">🔧 <strong>Stefano's Espresso Care (Complete Parts)</strong></p>
                <a href="https://espressocare.com/collections/portafilter-related-parts" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://espressocare.com (Portafilter Parts)
                </a>
                <p className="text-xs">Comprehensive selection for all espresso machine types</p>

                <p className="mt-2">☕ <strong>Seattle Coffee Gear</strong></p>
                <a href="https://www.seattlecoffeegear.com/collections/portafilter-baskets" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → Seattle Coffee Gear: Portafilter Baskets
                </a>
              </div>
            </div>
          </div>

          {/* Specialty Ingredients */}
          <div>
            <p className="font-semibold text-foreground mb-2">Specialty Ingredients (Wholesale)</p>
            <p className="text-sm text-muted-foreground mb-3">Enhance offerings and create memorable experiences.</p>
            <div className="bg-background rounded p-3 space-y-2 text-sm">
              <p className="font-medium text-foreground">Chocolate Sauce & Syrups - Wholesale:</p>
              <div className="space-y-2 text-muted-foreground">
                <p>🏆 <strong>Barista Underground (No Minimums)</strong></p>
                <a href="https://www.baristaunderground.com/collections/chocolates-caramels" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://www.baristaunderground.com (Chocolate & Caramel)
                </a>
                <p className="text-xs">Monin, Torani, Ghirardelli, 1883 Routin - wholesale prices, free shipping $125+</p>

                <p className="mt-2">📦 <strong>Barista Underground (Syrups)</strong></p>
                <a href="https://www.baristaunderground.com/collections/syrups" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://www.baristaunderground.com/collections/syrups
                </a>
                <p className="text-xs">200+ Monin flavors, 60+ Torani options</p>

                <p className="mt-2">🍫 <strong>Ghirardelli Caramel Sauce (Premium)</strong></p>
                <a href="https://www.baristaunderground.com/products/ghirardelli-caramel-sauce" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → Barista Underground: Ghirardelli ($12-15)
                </a>

                <p className="mt-2">👑 <strong>King's Cupboard (Clean Label Caramel)</strong></p>
                <a href="https://www.kingscupboard.com/products/non-gmo-caramel-sauce" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  → https://www.kingscupboard.com (Call for Pricing)
                </a>
                <p className="text-xs">Non-GMO, real butter & cream, 10lb (1 gallon) sizes</p>

                <p className="mt-3">💰 <strong>Popular Brands for Comparison:</strong></p>
                <p className="text-xs">• Monin (200+ gourmet flavors)</p>
                <p className="text-xs">• Torani Puremade (60+ flavors, sugar-free options)</p>
                <p className="text-xs">• DaVinci Gourmet (Premium, North American favorite)</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
