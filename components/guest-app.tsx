"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronLeft, Calendar, Users, MapPin, Shield, CheckCircle2, Loader2, Star } from "lucide-react"

type VerificationStatus = "idle" | "checking" | "review"

export function GuestApp() {
  const [step, setStep] = useState<"property" | "verifying" | "details" | "result">("property")
  const [status, setStatus] = useState<VerificationStatus>("idle")
  const [verifyProgress, setVerifyProgress] = useState(0)
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    idNumber: "",
  })

  const handleContinueToBook = () => {
    // Skip loading; go straight to host review state
    setVerifyProgress(100)
    setStatus("review")
    setStep("verifying")
  }

  const handleProceedToDetails = () => {
    setStep("details")
  }

  const handleVerify = () => {
    setStep("result")
  }

  const resetFlow = () => {
    setStep("property")
    setStatus("idle")
    setVerifyProgress(0)
    setFormData({ fullName: "", phone: "", email: "", idNumber: "" })
  }

  // Property Selection Screen
  if (step === "property") {
    return (
      <div className="h-full flex flex-col">
        {/* Property Image */}
        <div className="relative h-56 bg-gradient-to-br from-blue-100 to-blue-50">
          <img src="/luxury-modern-apartment-interior.jpg" alt="Property" className="w-full h-full object-cover" />
          <button className="absolute top-4 left-4 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-white/90 backdrop-blur rounded-xl p-3">
              <div className="flex items-center gap-1 text-amber-500 mb-1">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-medium">4.9</span>
                <span className="text-xs text-muted-foreground">(128 reviews)</span>
              </div>
              <h2 className="font-semibold text-foreground">Modern Downtown Apartment</h2>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3" />
                Riyadh, Saudi Arabia
              </p>
            </div>
          </div>
        </div>

        {/* Booking Details */}
        <div className="flex-1 p-4 space-y-4">
          <div className="flex gap-3">
            <div className="flex-1 bg-muted/50 rounded-xl p-3">
              <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
                <Calendar className="w-3 h-3" />
                Check-in
              </div>
              <p className="font-medium">Nov 15, 2025</p>
            </div>
            <div className="flex-1 bg-muted/50 rounded-xl p-3">
              <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
                <Calendar className="w-3 h-3" />
                Check-out
              </div>
              <p className="font-medium">Nov 20, 2025</p>
            </div>
          </div>

          <div className="bg-muted/50 rounded-xl p-3">
            <div className="flex items-center gap-2 text-muted-foreground text-xs mb-1">
              <Users className="w-3 h-3" />
              Guests
            </div>
            <p className="font-medium">2 Adults, 1 Child</p>
          </div>

          {/* Price Breakdown */}
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">SAR 450 x 5 nights</span>
              <span>SAR 2,250</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Service fee</span>
              <span>SAR 150</span>
            </div>
            <div className="flex justify-between font-semibold pt-2 border-t">
              <span>Total</span>
              <span>SAR 2,400</span>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="p-4 border-t">
          <Button className="w-full h-12 rounded-xl text-base" onClick={handleContinueToBook}>
            Continue to Book
          </Button>
        </div>
      </div>
    )
  }

  if (step === "verifying") {
    const verificationSteps = [
      { label: "Connecting to verification network...", threshold: 20 },
      { label: "Checking identity & government records...", threshold: 40 },
      { label: "Scanning cross-platform incident reports...", threshold: 60 },
      { label: "Sending booking request to host...", threshold: 80 },
      { label: "Finalizing verification...", threshold: 100 },
    ]

    const currentStep =
      verificationSteps.find((s) => verifyProgress <= s.threshold) || verificationSteps[verificationSteps.length - 1]
    const isComplete = status !== "idle"

    // Show result after verification completes
    if (isComplete) {
      // REVIEW - Host decision required (guest sees neutral pending state)
      if (status === "review") {
        return (
          <div className="h-full flex flex-col bg-gradient-to-b from-yellow-50 to-white">
            {/* Header */}
            <div className="flex items-center gap-3 p-4 border-b bg-white/80 backdrop-blur">
              <button onClick={resetFlow} className="w-8 h-8 flex items-center justify-center">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h1 className="font-semibold">Booking Review</h1>
            </div>

            {/* REVIEW Result Content */}
            <div className="flex-1 flex flex-col p-6 overflow-auto">
              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <Shield className="w-12 h-12 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground">Booking is under review by the host</h2>
                <p className="text-muted-foreground mt-2 max-w-sm">
                  We’ve sent your booking request to the host for approval. You’ll get a notification as soon as they
                  respond.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-yellow-200 shadow-sm p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Modern Downtown Apartment</p>
                    <p className="text-sm text-muted-foreground">Nov 15–20 · 2 Adults, 1 Child</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  Awaiting host decision — typical response within 1–3 hours.
                </div>
                <div className="bg-primary/10 rounded-xl p-3 text-sm text-foreground">
                  Host review is required for this booking request. No payment has been processed yet.
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="p-4 border-t space-y-3 bg-white">
              <Button className="w-full h-12 rounded-xl text-base">View Request Status</Button>
              <Button
                variant="ghost"
                className="w-full h-10 rounded-xl text-sm text-muted-foreground"
                onClick={resetFlow}
              >
                Return to Browsing
              </Button>
            </div>
          </div>
        )
      }
    }

    // Still verifying - show loading state
    return null
  }

  // Guest Details Form (only reached if verified OK or RISK accepted)
  if (step === "details") {
    return (
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b">
          <button onClick={() => setStep("property")} className="w-8 h-8 flex items-center justify-center">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold">Guest Information</h1>
        </div>

        {/* Form */}
        <div className="flex-1 p-4 space-y-4 overflow-auto">
          {status === "ok" && (
            <div className="bg-green-50 border border-green-100 rounded-xl p-3 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-900">Identity Verified</p>
                <p className="text-xs text-green-700 mt-0.5">You're pre-approved. Just confirm your details below.</p>
              </div>
            </div>
          )}

          {status === "risk" && (
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-amber-900">Enhanced Deposit Applied</p>
                <p className="text-xs text-amber-700 mt-0.5">SAR 500 security deposit will be added to your booking.</p>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="h-12 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                placeholder="+966 5XX XXX XXXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="h-12 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="h-12 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="idNumber">ID / Iqama Number</Label>
              <Input
                id="idNumber"
                placeholder="Enter ID number"
                value={formData.idNumber}
                onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                className="h-12 rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="p-4 border-t">
          <Button
            className={`w-full h-12 rounded-xl text-base ${
              status === "risk" ? "bg-amber-600 hover:bg-amber-700" : "bg-green-600 hover:bg-green-700"
            }`}
            onClick={handleVerify}
          >
            {status === "risk" ? "Proceed to Payment (SAR 2,900)" : "Proceed to Payment"}
          </Button>
        </div>
      </div>
    )
  }

  // Final confirmation (result step)
  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-3 p-4 border-b">
        <h1 className="font-semibold">Booking Confirmed</h1>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-xl font-semibold">You're All Set!</h2>
        <p className="text-muted-foreground mt-2 text-center">
          Your booking has been confirmed. Check your email for details.
        </p>
      </div>
      <div className="p-4 border-t">
        <Button className="w-full h-12 rounded-xl" onClick={resetFlow}>
          Back to Home
        </Button>
      </div>
    </div>
  )
}
