'use client';

import { useState } from "react";
import Image from "next/image";
import { AlertTriangle, Users, Shield, Bell, ChevronRight, Heart, Plus } from "lucide-react";
import { Button } from '@sevalink/ui';
import familyCareImage from "@/assets/family-care.png";

const familyMembers = [
  {
    id: 1,
    name: "John (You)",
    relation: "Self",
    avatar: "👨",
    hasAlert: false,
    lastCheckup: "2 days ago",
  },
  {
    id: 2,
    name: "Sarah",
    relation: "Spouse",
    avatar: "👩",
    hasAlert: false,
    lastCheckup: "1 week ago",
  },
  {
    id: 3,
    name: "Robert",
    relation: "Father",
    avatar: "👴",
    hasAlert: true,
    alertType: "Medication reminder",
    lastCheckup: "3 days ago",
  },
  {
    id: 4,
    name: "Emma",
    relation: "Daughter",
    avatar: "👧",
    hasAlert: false,
    lastCheckup: "2 weeks ago",
  },
];

const emergencyAlerts = [
  {
    id: 1,
    type: "SOS",
    message: "Elder SOS triggered by Robert",
    time: "2 mins ago",
    status: "active",
  },
  {
    id: 2,
    type: "Reminder",
    message: "Sarah's appointment tomorrow at 10 AM",
    time: "1 hour ago",
    status: "info",
  },
  {
    id: 3,
    type: "Health",
    message: "Emma's vaccination due next week",
    time: "2 hours ago",
    status: "warning",
  },
];

export function FamilySOSSection() {
  const [selectedMember, setSelectedMember] = useState(familyMembers[0]);
  const [sosActive, setSosActive] = useState(false);

  const handleSOS = () => {
    setSosActive(true);
    setTimeout(() => setSosActive(false), 3000);
  };

  return (
    <section id="family" className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emergency/10 text-emergency text-sm font-medium mb-4">
            <Heart className="w-4 h-4" />
            Family Care
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Keep Your Loved Ones Safe
          </h2>
          <p className="text-muted-foreground text-lg">
            Manage healthcare for your entire family. One-tap SOS for elders, shared records, and instant alerts.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left - Family Members & SOS */}
          <div className="space-y-6">
            {/* Family Image */}
            <div className="relative rounded-2xl overflow-hidden h-64">
              <Image
                src={familyCareImage}
                alt="Family Care"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-heading font-bold text-xl text-foreground">Your Family</h3>
                <p className="text-sm text-muted-foreground">4 members connected</p>
              </div>
            </div>

            {/* Family Member Cards */}
            <div className="grid grid-cols-2 gap-3">
              {familyMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => setSelectedMember(member)}
                  className={`relative flex items-center gap-3 p-4 rounded-xl border transition-smooth ${
                    selectedMember.id === member.id
                      ? "bg-primary/5 border-primary shadow-card"
                      : "bg-card border-border hover:border-primary/50"
                  }`}
                >
                  {/* Alert indicator */}
                  {member.hasAlert && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emergency animate-pulse" />
                  )}
                  
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-2xl">
                    {member.avatar}
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-foreground text-sm">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.relation}</p>
                  </div>
                </button>
              ))}
              
              {/* Add Member */}
              <button className="flex items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-border hover:border-primary hover:bg-primary/5 transition-smooth">
                <Plus className="w-5 h-5 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Add Member</span>
              </button>
            </div>

            {/* Elder SOS Button */}
            <div className="bg-card rounded-2xl p-6 border border-border shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-heading font-semibold text-foreground">Elder SOS</h3>
                  <p className="text-sm text-muted-foreground">One-tap emergency for seniors</p>
                </div>
                <Shield className="w-8 h-8 text-emergency" />
              </div>
              
              <Button
                onClick={handleSOS}
                className={`w-full h-16 text-lg font-bold transition-all ${
                  sosActive
                    ? "bg-secondary hover:bg-secondary text-secondary-foreground"
                    : "bg-emergency hover:bg-emergency/90 text-emergency-foreground animate-pulse-emergency"
                }`}
              >
                {sosActive ? (
                  <>
                    <Heart className="w-6 h-6 mr-2 animate-heartbeat" />
                    Help is on the way!
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-6 h-6 mr-2" />
                    🆘 Trigger SOS
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Right - Alerts & Records */}
          <div className="space-y-6">
            {/* Selected Member Details */}
            <div className="bg-card rounded-2xl p-6 border border-border shadow-card">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-3xl">
                  {selectedMember.avatar}
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-foreground">{selectedMember.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedMember.relation}</p>
                  <p className="text-xs text-primary mt-1">Last checkup: {selectedMember.lastCheckup}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-3">
                <button className="p-3 bg-muted rounded-xl text-center hover:bg-primary/10 transition-smooth">
                  <span className="text-lg">📋</span>
                  <p className="text-xs text-muted-foreground mt-1">Records</p>
                </button>
                <button className="p-3 bg-muted rounded-xl text-center hover:bg-primary/10 transition-smooth">
                  <span className="text-lg">💊</span>
                  <p className="text-xs text-muted-foreground mt-1">Medicines</p>
                </button>
                <button className="p-3 bg-muted rounded-xl text-center hover:bg-primary/10 transition-smooth">
                  <span className="text-lg">📅</span>
                  <p className="text-xs text-muted-foreground mt-1">Appointments</p>
                </button>
              </div>
            </div>

            {/* Emergency Alerts */}
            <div className="bg-card rounded-2xl p-6 border border-border shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-semibold text-foreground">Recent Alerts</h3>
                <Bell className="w-5 h-5 text-muted-foreground" />
              </div>
              
              <div className="space-y-3">
                {emergencyAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-smooth ${
                      alert.status === "active"
                        ? "bg-emergency/10 border border-emergency/30"
                        : alert.status === "warning"
                        ? "bg-amber-500/10 border border-amber-500/30"
                        : "bg-muted"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      alert.status === "active"
                        ? "bg-emergency/20"
                        : alert.status === "warning"
                        ? "bg-amber-500/20"
                        : "bg-primary/10"
                    }`}>
                      {alert.status === "active" ? (
                        <AlertTriangle className="w-5 h-5 text-emergency" />
                      ) : (
                        <Bell className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${
                        alert.status === "active" ? "text-emergency" : "text-foreground"
                      }`}>
                        {alert.message}
                      </p>
                      <p className="text-xs text-muted-foreground">{alert.time}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </div>

            {/* Shared Records Access */}
            <div className="bg-gradient-primary rounded-2xl p-6 text-primary-foreground">
              <div className="flex items-center gap-3 mb-3">
                <Users className="w-6 h-6" />
                <h3 className="font-heading font-semibold">Shared Medical Records</h3>
              </div>
              <p className="text-sm opacity-90 mb-4">
                Access and share health records securely with family members and healthcare providers.
              </p>
              <Button variant="secondary" className="w-full">
                View Shared Records
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
