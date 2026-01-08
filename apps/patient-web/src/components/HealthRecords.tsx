'use client';

import { useState } from "react";
import Image from "next/image";
import { Download, Share2, Calendar, FileText, ChevronRight, Lock } from "lucide-react";
import { Button } from '@sevalink/ui';
import healthRecordsImage from "@/assets/health-records.png";

const recordFilters = [
  { id: "all", label: "All Records", icon: "📋" },
  { id: "ambulance", label: "Ambulance", icon: "🚑" },
  { id: "mru", label: "MRU", icon: "🏍️" },
  { id: "doctor", label: "Doctor Visits", icon: "👨‍⚕️" },
  { id: "lab", label: "Lab Tests", icon: "🧪" },
  { id: "pharmacy", label: "Pharmacy", icon: "💊" },
];

const healthRecords = [
  {
    id: 1,
    type: "doctor",
    title: "Teleconsultation with Dr. Smith",
    date: "Jan 5, 2026",
    provider: "Dr. Emily Smith",
    category: "General Medicine",
    hasFile: true,
  },
  {
    id: 2,
    type: "lab",
    title: "Complete Blood Count (CBC)",
    date: "Jan 3, 2026",
    provider: "City Diagnostics Lab",
    category: "Blood Test",
    hasFile: true,
    result: "Normal",
  },
  {
    id: 3,
    type: "ambulance",
    title: "Emergency Transport",
    date: "Dec 28, 2025",
    provider: "SevaLink Ambulance",
    category: "Emergency",
    hasFile: true,
  },
  {
    id: 4,
    type: "pharmacy",
    title: "Prescription Order",
    date: "Dec 25, 2025",
    provider: "MedPlus Pharmacy",
    category: "Medicines",
    hasFile: true,
  },
  {
    id: 5,
    type: "mru",
    title: "MRU First Response",
    date: "Dec 20, 2025",
    provider: "SevaLink MRU",
    category: "Emergency",
    hasFile: true,
  },
];

export function HealthRecords() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedRecord, setSelectedRecord] = useState<number | null>(null);

  const filteredRecords = activeFilter === "all"
    ? healthRecords
    : healthRecords.filter((record) => record.type === activeFilter);

  const getTypeIcon = (type: string) => {
    const filter = recordFilters.find((f) => f.id === type);
    return filter?.icon || "📋";
  };

  return (
    <section id="records" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Lock className="w-4 h-4" />
            Secure & Private
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Digital Health Records
          </h2>
          <p className="text-muted-foreground text-lg">
            Your complete health history in one secure place. Access, download, and share with a click.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left - Image & Stats */}
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden h-64">
              <Image
                src={healthRecordsImage}
                alt="Digital Health Records"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-heading font-bold text-lg text-foreground">Your Health Timeline</h3>
                <p className="text-sm text-muted-foreground">Secure, organized, accessible</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card rounded-xl p-4 border border-border shadow-card text-center">
                <p className="text-3xl font-bold text-primary">23</p>
                <p className="text-sm text-muted-foreground">Total Records</p>
              </div>
              <div className="bg-card rounded-xl p-4 border border-border shadow-card text-center">
                <p className="text-3xl font-bold text-secondary">5</p>
                <p className="text-sm text-muted-foreground">This Month</p>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button className="w-full" variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download All Records
              </Button>
              <Button className="w-full" variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Share with Provider
              </Button>
            </div>
          </div>

          {/* Right - Records List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
              {recordFilters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-smooth ${
                    activeFilter === filter.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  <span>{filter.icon}</span>
                  <span className="text-sm font-medium">{filter.label}</span>
                </button>
              ))}
            </div>

            {/* Timeline */}
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

              {/* Records */}
              <div className="space-y-4">
                {filteredRecords.map((record, index) => (
                  <div
                    key={record.id}
                    onClick={() => setSelectedRecord(selectedRecord === record.id ? null : record.id)}
                    className={`relative md:pl-16 cursor-pointer transition-smooth ${
                      selectedRecord === record.id ? "scale-[1.02]" : ""
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Timeline dot */}
                    <div className="hidden md:flex absolute left-4 w-4 h-4 rounded-full bg-card border-2 border-primary items-center justify-center z-10">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    </div>

                    {/* Card */}
                    <div className={`bg-card rounded-xl border p-5 transition-smooth ${
                      selectedRecord === record.id
                        ? "border-primary shadow-card-hover"
                        : "border-border shadow-card hover:shadow-card-hover"
                    }`}>
                      <div className="flex items-start gap-4">
                        {/* Icon */}
                        <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl flex-shrink-0">
                          {getTypeIcon(record.type)}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-semibold text-foreground">{record.title}</h4>
                              <p className="text-sm text-muted-foreground">{record.provider}</p>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Calendar className="w-3 h-3" />
                              {record.date}
                            </div>
                          </div>

                          <div className="flex items-center gap-3 mt-3">
                            <span className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                              {record.category}
                            </span>
                            {record.result && (
                              <span className="px-2 py-1 text-xs font-medium bg-secondary/10 text-secondary rounded-full">
                                {record.result}
                              </span>
                            )}
                          </div>

                          {/* Expanded content */}
                          {selectedRecord === record.id && (
                            <div className="mt-4 pt-4 border-t border-border animate-fade-in">
                              <div className="flex gap-3">
                                <Button size="sm" variant="outline" className="flex-1">
                                  <FileText className="w-4 h-4 mr-2" />
                                  View Details
                                </Button>
                                <Button size="sm" variant="outline" className="flex-1">
                                  <Download className="w-4 h-4 mr-2" />
                                  Download
                                </Button>
                                <Button size="sm" variant="outline" className="flex-1">
                                  <Share2 className="w-4 h-4 mr-2" />
                                  Share
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>

                        <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform flex-shrink-0 ${
                          selectedRecord === record.id ? "rotate-90" : ""
                        }`} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
