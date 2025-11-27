import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2, Menu, Users, LogOut, Inbox, Brain } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Results from "./Results";
import Analysis from "./Analysis";

interface MenuItem {
  id: string;
  name: string;
  description: string;
}

interface StaffMember {
  id: string;
  name: string;
}

const DEFAULT_MENU: MenuItem[] = [
  { id: "1", name: "Espresso", description: "Single or double shot of rich, bold espresso" },
  { id: "2", name: "Americano", description: "Espresso shots with hot water for a smooth, balanced cup" },
  { id: "3", name: "Cappuccino", description: "Espresso with steamed milk and foam, perfectly balanced" },
  { id: "4", name: "Latte", description: "Smooth espresso with creamy steamed milk" },
  { id: "5", name: "Macchiato", description: "Espresso 'marked' with a small amount of milk foam" },
  { id: "6", name: "Cortado", description: "Equal parts espresso and steamed milk" },
  { id: "7", name: "Flat White", description: "Espresso with velvety microfoam milk" },
  { id: "8", name: "Mocha", description: "Espresso with steamed milk and rich chocolate" },
  { id: "9", name: "Caramel Macchiato", description: "Espresso, steamed milk, vanilla, and caramel drizzle" },
  { id: "10", name: "Cold Brew", description: "Smooth, cold-steeped coffee concentrate with ice" },
];

export default function Dashboard() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(DEFAULT_MENU);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [activeTab, setActiveTab] = useState<"menu" | "staff" | "results" | "analysis">("menu");
  
  const [newMenuItem, setNewMenuItem] = useState({ name: "", description: "" });
  const [newStaffName, setNewStaffName] = useState("");
  
  const { logout, username } = useAuth();
  const [, navigate] = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const addMenuItem = () => {
    if (newMenuItem.name.trim()) {
      setMenuItems([
        ...menuItems,
        { id: Date.now().toString(), name: newMenuItem.name, description: newMenuItem.description },
      ]);
      setNewMenuItem({ name: "", description: "" });
    }
  };

  const addStaffMember = () => {
    if (newStaffName.trim()) {
      setStaff([...staff, { id: Date.now().toString(), name: newStaffName }]);
      setNewStaffName("");
    }
  };

  const removeMenuItem = (id: string) => {
    setMenuItems(menuItems.filter((item) => item.id !== id));
  };

  const removeStaffMember = (id: string) => {
    setStaff(staff.filter((member) => member.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary/5 border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-heading font-bold text-foreground">Restaurant Dashboard</h1>
            <p className="text-muted-foreground mt-2">Welcome, {username}! Manage your menu and waitstaff</p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="flex items-center gap-2"
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex gap-4 mb-8 border-b border-border pb-4 overflow-x-auto">
          <button
            onClick={() => setActiveTab("menu")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === "menu"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
            data-testid="tab-menu"
          >
            <Menu className="w-5 h-5" />
            Menu Items
          </button>
          <button
            onClick={() => setActiveTab("staff")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === "staff"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
            data-testid="tab-staff"
          >
            <Users className="w-5 h-5" />
            Waitstaff
          </button>
          <button
            onClick={() => setActiveTab("results")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === "results"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
            data-testid="tab-results"
          >
            <Inbox className="w-5 h-5" />
            Survey Results
          </button>
          <button
            onClick={() => setActiveTab("analysis")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === "analysis"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
            data-testid="tab-analysis"
          >
            <Brain className="w-5 h-5" />
            Analysis
          </button>
        </div>

        {/* Menu Tab */}
        {activeTab === "menu" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="text-xl font-heading font-semibold mb-4">Add Menu Item</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Dish Name</label>
                    <Input
                      type="text"
                      value={newMenuItem.name}
                      onChange={(e) => setNewMenuItem({ ...newMenuItem, name: e.target.value })}
                      placeholder="e.g., Grilled Salmon"
                      data-testid="input-menu-name"
                      onKeyDown={(e) => e.key === "Enter" && addMenuItem()}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Description</label>
                    <Input
                      type="text"
                      value={newMenuItem.description}
                      onChange={(e) => setNewMenuItem({ ...newMenuItem, description: e.target.value })}
                      placeholder="e.g., Fresh salmon with lemon butter sauce"
                      data-testid="input-menu-description"
                      onKeyDown={(e) => e.key === "Enter" && addMenuItem()}
                    />
                  </div>
                  <Button onClick={addMenuItem} className="w-full" data-testid="button-add-menu">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Menu Item
                  </Button>
                </div>
              </div>

              {/* Menu Items List */}
              <div className="space-y-3">
                <h2 className="text-xl font-heading font-semibold">Menu ({menuItems.length})</h2>
                {menuItems.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Menu className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No menu items yet. Add your first dish above!</p>
                  </div>
                ) : (
                  <div className="grid gap-3">
                    {menuItems.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-card border border-border rounded-lg p-4 flex items-start justify-between hover:shadow-md transition-shadow"
                        data-testid={`menu-item-${item.id}`}
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">{item.name}</h3>
                          {item.description && (
                            <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                          )}
                        </div>
                        <button
                          onClick={() => removeMenuItem(item.id)}
                          className="ml-4 p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                          data-testid={`button-delete-menu-${item.id}`}
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Staff Tab */}
        {activeTab === "staff" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="text-xl font-heading font-semibold mb-4">Add Waitstaff Member</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Name</label>
                    <Input
                      type="text"
                      value={newStaffName}
                      onChange={(e) => setNewStaffName(e.target.value)}
                      placeholder="e.g., Sarah"
                      data-testid="input-staff-name"
                      onKeyDown={(e) => e.key === "Enter" && addStaffMember()}
                    />
                  </div>
                  <Button onClick={addStaffMember} className="w-full" data-testid="button-add-staff">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Waitstaff Member
                  </Button>
                </div>
              </div>

              {/* Staff List */}
              <div className="space-y-3">
                <h2 className="text-xl font-heading font-semibold">Waitstaff ({staff.length})</h2>
                {staff.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No staff members yet. Add your first team member above!</p>
                  </div>
                ) : (
                  <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {staff.map((member) => (
                      <motion.div
                        key={member.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-card border border-border rounded-lg p-4 flex items-center justify-between hover:shadow-md transition-shadow"
                        data-testid={`staff-member-${member.id}`}
                      >
                        <h3 className="font-semibold text-foreground">{member.name}</h3>
                        <button
                          onClick={() => removeStaffMember(member.id)}
                          className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                          data-testid={`button-delete-staff-${member.id}`}
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Results Tab */}
        {activeTab === "results" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <Results />
          </motion.div>
        )}

        {/* Analysis Tab */}
        {activeTab === "analysis" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <Analysis />
          </motion.div>
        )}
      </div>
    </div>
  );
}
