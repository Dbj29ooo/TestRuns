import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSurveyResults, SurveyResponse } from "@/lib/surveyResults";
import { Trash2, Download, Inbox, Calendar, AlertCircle, CheckCircle2, Clock, X, Gift, Tag, RefreshCw, Heart, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Results() {
  const { responses, deleteResponse, clearAll } = useSurveyResults();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedResponse, setSelectedResponse] = useState<SurveyResponse | null>(null);
  const [responseStatus, setResponseStatus] = useState<Record<string, string>>({});

  const filteredResponses = responses.filter((response) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      JSON.stringify(response.answers).toLowerCase().includes(searchLower)
    );
  });

  const downloadAsJSON = () => {
    const dataStr = JSON.stringify(responses, null, 2);
    const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = `survey_responses_${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  const downloadAsCSV = () => {
    if (responses.length === 0) return;

    // Get all unique keys from all responses
    const allKeys = new Set<string>();
    responses.forEach((response) => {
      Object.keys(response.answers).forEach((key) => allKeys.add(key));
    });

    const headers = ["Timestamp", ...Array.from(allKeys)];
    const rows = responses.map((response) => [
      new Date(response.timestamp).toLocaleString(),
      ...Array.from(allKeys).map((key) => response.answers[key] || ""),
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n");

    const dataUri = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
    const exportFileDefaultName = `survey_responses_${new Date().toISOString().split('T')[0]}.csv`;
    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  const hasNegativeFeedback = (response: SurveyResponse) => {
    return response.answers.experience < 6 || response.answers.coffee === "okay" || response.answers.coffee === "poor";
  };

  const getStatus = (id: string) => responseStatus[id] || "new";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <Input
            type="text"
            placeholder="Search responses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            data-testid="input-search-results"
            className="max-w-md"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant="outline"
            onClick={downloadAsJSON}
            disabled={responses.length === 0}
            size="sm"
            data-testid="button-download-json"
          >
            <Download className="w-4 h-4 mr-2" />
            JSON
          </Button>
          <Button
            variant="outline"
            onClick={downloadAsCSV}
            disabled={responses.length === 0}
            size="sm"
            data-testid="button-download-csv"
          >
            <Download className="w-4 h-4 mr-2" />
            CSV
          </Button>
          {responses.length > 0 && (
            <Button
              variant="destructive"
              onClick={() => clearAll()}
              size="sm"
              data-testid="button-clear-all"
            >
              Clear All
            </Button>
          )}
        </div>
      </div>

      {filteredResponses.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Inbox className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>
            {responses.length === 0
              ? "No survey responses yet. Surveys submitted will appear here."
              : "No results match your search."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-heading font-semibold">
              {filteredResponses.length} of {responses.length} responses
            </h2>
          </div>
          <div className="grid gap-3">
            {filteredResponses.map((response, index) => {
              const isNegative = hasNegativeFeedback(response);
              const status = getStatus(response.id);
              
              return (
                <motion.div
                  key={response.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`border-2 rounded-lg p-4 transition-all ${
                    isNegative 
                      ? "bg-destructive/5 border-destructive/30" 
                      : "bg-card border-border hover:shadow-md"
                  }`}
                  data-testid={`response-${response.id}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <Calendar className="w-4 h-4" />
                        {new Date(response.timestamp).toLocaleString()}
                        {isNegative && (
                          <span className="ml-2 flex items-center gap-1 text-destructive font-medium">
                            <AlertCircle className="w-4 h-4" />
                            Needs Attention
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(response.answers).map(([key, value]) => (
                          <div key={key}>
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                              {key.replace(/_/g, " ")}
                            </p>
                            <p className="text-foreground font-medium break-words">
                              {String(value)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <Button
                        size="sm"
                        variant={status === "new" ? "outline" : "ghost"}
                        onClick={() => setSelectedResponse(response)}
                        className="rounded-lg"
                        data-testid={`button-view-response-${response.id}`}
                      >
                        View Actions
                      </Button>
                      <button
                        onClick={() => deleteResponse(response.id)}
                        className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                        data-testid={`button-delete-response-${response.id}`}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Response Detail Modal */}
          <AnimatePresence>
            {selectedResponse && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-card border border-border rounded-2xl p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto"
                >
                  <div className="flex items-start justify-between mb-6">
                    <h3 className="text-2xl font-heading font-bold">Customer Feedback</h3>
                    <button onClick={() => setSelectedResponse(null)} className="text-muted-foreground hover:text-foreground">
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  <div className="space-y-6 mb-8">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Date</p>
                      <p className="text-base font-medium">{new Date(selectedResponse.timestamp).toLocaleString()}</p>
                    </div>
                    {Object.entries(selectedResponse.answers).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wide font-medium">
                          {key.replace(/_/g, " ")}
                        </p>
                        <p className="text-base font-medium text-foreground">{String(value)}</p>
                      </div>
                    ))}
                  </div>

                  {selectedResponse.answers.email && (
                    <div className="border-t border-border pt-6 pb-6">
                      <p className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        Customer Email
                      </p>
                      <p className="text-base text-primary font-medium break-all">{selectedResponse.answers.email}</p>
                    </div>
                  )}

                  <div className={`border-t border-border pt-6 space-y-3 ${selectedResponse.answers.email ? "" : "pb-6"}`}>
                    <p className="text-sm font-medium text-foreground mb-4">How to Resolve:</p>
                    <Button
                      className="w-full justify-start"
                      variant={getStatus(selectedResponse.id) === "send_replacement" ? "default" : "outline"}
                      onClick={() => setResponseStatus((prev) => ({ ...prev, [selectedResponse.id]: "send_replacement" }))}
                      data-testid={`action-replacement-${selectedResponse.id}`}
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Send Replacement Coffee
                    </Button>
                    <Button
                      className="w-full justify-start"
                      variant={getStatus(selectedResponse.id) === "offer_discount" ? "default" : "outline"}
                      onClick={() => setResponseStatus((prev) => ({ ...prev, [selectedResponse.id]: "offer_discount" }))}
                      data-testid={`action-discount-${selectedResponse.id}`}
                    >
                      <Tag className="w-4 h-4 mr-2" />
                      Offer 20% Discount
                    </Button>
                    <Button
                      className="w-full justify-start"
                      variant={getStatus(selectedResponse.id) === "offer_free" ? "default" : "outline"}
                      onClick={() => setResponseStatus((prev) => ({ ...prev, [selectedResponse.id]: "offer_free" }))}
                      data-testid={`action-free-${selectedResponse.id}`}
                    >
                      <Gift className="w-4 h-4 mr-2" />
                      Offer Free Coffee Next Visit
                    </Button>
                    <Button
                      className="w-full justify-start"
                      variant={getStatus(selectedResponse.id) === "personal_apology" ? "default" : "outline"}
                      onClick={() => setResponseStatus((prev) => ({ ...prev, [selectedResponse.id]: "personal_apology" }))}
                      data-testid={`action-apology-${selectedResponse.id}`}
                    >
                      <Heart className="w-4 h-4 mr-2" />
                      Send Personal Apology
                    </Button>
                    <Button
                      className="w-full justify-start"
                      variant={getStatus(selectedResponse.id) === "full_refund" ? "default" : "outline"}
                      onClick={() => setResponseStatus((prev) => ({ ...prev, [selectedResponse.id]: "full_refund" }))}
                      data-testid={`action-refund-${selectedResponse.id}`}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Issue Full Refund
                    </Button>
                  </div>

                  {getStatus(selectedResponse.id) !== "new" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-4 bg-primary/10 border border-primary/30 rounded-lg"
                    >
                      <p className="text-sm text-primary font-medium">
                        ✓ Status marked as "{getStatus(selectedResponse.id)}"
                      </p>
                    </motion.div>
                  )}

                  <Button
                    className="w-full mt-6"
                    onClick={() => setSelectedResponse(null)}
                  >
                    Close
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
