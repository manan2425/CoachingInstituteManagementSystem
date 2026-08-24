"use client";

import { useState, useEffect } from "react";
import { 
  Building2, 
  Save, 
  CheckCircle2, 
  QrCode, 
  Phone, 
  Mail, 
  MapPin, 
  Sparkles, 
  CreditCard,
  Loader2 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  const [instituteName, setInstituteName] = useState("EduLeap Coaching Academy");
  const [tagline, setTagline] = useState("Learn Smarter. Perform Better. Leap Ahead.");
  const [directorName, setDirectorName] = useState("Dr. Rajesh Sharma");
  const [phone, setPhone] = useState("+91 98111 22334");
  const [email, setEmail] = useState("admin@eduleap.edu");
  const [address, setAddress] = useState("Plot 14, Main Road, Sector 62, Noida, UP - 201301");
  
  const [upiId, setUpiId] = useState("eduleap@okaxis");
  const [lateFeeFine, setLateFeeFine] = useState("50");
  const [whatsappSenderName, setWhatsappSenderName] = useState("EduLeap Official Desk");

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch("/api/settings");
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data) {
            const d = json.data;
            if (d.instituteName) setInstituteName(d.instituteName);
            if (d.tagline) setTagline(d.tagline);
            if (d.directorName) setDirectorName(d.directorName);
            if (d.phone) setPhone(d.phone);
            if (d.email) setEmail(d.email);
            if (d.address) setAddress(d.address);
            if (d.upiId) setUpiId(d.upiId);
            if (d.lateFeeFine) setLateFeeFine(String(d.lateFeeFine));
            if (d.whatsappSenderName) setWhatsappSenderName(d.whatsappSenderName);
          }
        }
      } catch (err) {
        console.error("Load settings error:", err);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      setSaved(true);
      await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          instituteName,
          tagline,
          directorName,
          phone,
          email,
          address,
          upiId,
          lateFeeFine: Number(lateFeeFine),
          whatsappSenderName,
        }),
      });
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      console.error("Save settings error:", err);
      setSaved(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">Institute Profile & Desk Settings</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Configure institute branding, front-desk UPI QR payment IDs, and WhatsApp notification templates
          </p>
        </div>

        <Button variant="success" onClick={handleSaveSettings} className="gap-2">
          {saved ? <CheckCircle2 size={16} /> : <Save size={16} />}
          <span>{saved ? "Settings Saved!" : "Save All Changes"}</span>
        </Button>
      </div>

      <form onSubmit={handleSaveSettings} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Branding Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-[#2563EB] text-white">
                  <Building2 size={18} />
                </div>
                <div>
                  <CardTitle className="text-base">Coaching Institute Branding</CardTitle>
                  <CardDescription className="text-[11px]">Identity displayed on receipts & ID cards</CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-5 space-y-4">
              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Coaching / Academy Name *</label>
                <Input
                  type="text"
                  required
                  value={instituteName}
                  onChange={(e) => setInstituteName(e.target.value)}
                  className="font-bold text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#0F172A] block mb-1">Motto / Tagline</label>
                <Input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="font-semibold text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#0F172A] block mb-1">Director / Head Admin Name</label>
                  <Input
                    type="text"
                    value={directorName}
                    onChange={(e) => setDirectorName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#0F172A] block mb-1">Official Contact Phone</label>
                  <Input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="font-bold"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#0F172A] block mb-1">Official Email Address</label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#0F172A] block mb-1">Campus Address</label>
                  <Input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment & Fee Policy */}
          <Card>
            <CardHeader className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-[#10B981] text-white">
                  <CreditCard size={18} />
                </div>
                <div>
                  <CardTitle className="text-base">Front-Desk Payment & Fee Policy</CardTitle>
                  <CardDescription className="text-[11px]">Configure instant UPI QR code & overdue fines</CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#0F172A] block mb-1">Desk Payment UPI VPA ID *</label>
                  <div className="relative">
                    <QrCode size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#10B981]" />
                    <Input
                      type="text"
                      required
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="e.g. sharma.academy@upi"
                      className="pl-9 font-bold text-xs"
                    />
                  </div>
                  <p className="text-[10px] text-[#64748B] mt-1">Generates scan-to-pay QR codes in Fee Collector</p>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#0F172A] block mb-1">Late Fee Fine Per Day (₹)</label>
                  <Input
                    type="number"
                    value={lateFeeFine}
                    onChange={(e) => setLateFeeFine(e.target.value)}
                    className="font-bold"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: WhatsApp & AI Settings */}
        <div className="space-y-6">
          <Card variant="ai">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[#7C3AED] text-white">
                  <Sparkles size={16} />
                </div>
                <CardTitle className="text-base">WhatsApp Sender Identity</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="p-4 space-y-3">
              <div>
                <label className="text-xs font-semibold text-[#64748B] block mb-1">Sender Name Tag</label>
                <Input
                  type="text"
                  value={whatsappSenderName}
                  onChange={(e) => setWhatsappSenderName(e.target.value)}
                  className="font-bold"
                />
              </div>

              <div className="p-3 bg-white rounded-xl border border-[#E9D5FF] space-y-1 text-xs">
                <span className="font-bold text-[#7C3AED] block">1-Click Parent WhatsApp Messaging</span>
                <p className="text-[#64748B] text-[11px]">
                  Enabled for direct dispatch of receipts, attendance warnings, and test scorecards.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
}
