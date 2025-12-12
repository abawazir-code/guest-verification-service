"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  ChevronLeft,
  Calendar,
  MapPin,
  AlertTriangle,
  Camera,
  CheckCircle2,
  Home,
  User,
  Phone,
  Mail,
  FileText,
  DollarSign,
  Shield,
} from "lucide-react"

type Step = "bookings" | "booking-detail" | "report-form" | "success"

type Booking = {
  id: string
  guestName: string
  guestPhone: string
  guestEmail: string
  guestId: string
  property: string
  checkIn: string
  checkOut: string
  amount: string
  status: string
  isBlacklist?: boolean
  requestType?: string
  bucket: "requests" | "completed"
}

const requestBooking: Booking = {
  id: "DNT-2025-123456",
  guestName: "Ahmed Al-Hassan",
  guestPhone: "+966 55 123 4567",
  guestEmail: "ahmed.h@email.com",
  guestId: "1234567890",
  property: "Modern Downtown Apartment",
  checkIn: "Nov 10, 2025",
  checkOut: "Nov 15, 2025",
  amount: "SAR 2,400",
  status: "Request Pending",
  isBlacklist: true,
  requestType: "Converted to host review",
  bucket: "requests",
}

const completedBooking: Booking = {
  id: "DNT-2025-987654",
  guestName: "Sara Al-Qahtani",
  guestPhone: "+966 55 987 6543",
  guestEmail: "sara.q@email.com",
  guestId: "0987654321",
  property: "Sea View Loft",
  checkIn: "Oct 02, 2025",
  checkOut: "Oct 05, 2025",
  amount: "SAR 1,850",
  status: "Completed",
  bucket: "completed",
}

const requestBookings = [requestBooking]
const completedBookings = [completedBooking]

const incidentTypes = [
  { id: "damage", label: "Property Damage", icon: "🏠" },
  { id: "payment", label: "Non-Payment", icon: "💳" },
  { id: "noise", label: "Noise / Parties", icon: "🔊" },
  { id: "rules", label: "Rules Violation", icon: "📋" },
  { id: "other", label: "Other", icon: "⚠️" },
]

export function HostApp() {
  const [step, setStep] = useState<Step>("bookings")
  const [activeBooking, setActiveBooking] = useState<Booking>(requestBooking)
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [bookingDecision, setBookingDecision] = useState<"pending" | "approved" | "denied">("pending")
  const [reportData, setReportData] = useState({
    incidentDate: "",
    description: "",
    damageAmount: "",
    unpaidAmount: "",
  })
  const [referenceId, setReferenceId] = useState("")

  const handleTypeToggle = (typeId: string) => {
    setSelectedTypes((prev) => (prev.includes(typeId) ? prev.filter((t) => t !== typeId) : [...prev, typeId]))
  }

  const handleSubmit = () => {
    // Generate reference ID
    const refId = `BL-2025-${String(Math.floor(Math.random() * 99999)).padStart(5, "0")}`
    setReferenceId(refId)
    setStep("success")
  }

  const resetFlow = () => {
    setStep("bookings")
    setActiveBooking(requestBooking)
    setSelectedTypes([])
    setReportData({ incidentDate: "", description: "", damageAmount: "", unpaidAmount: "" })
    setBookingDecision("pending")
  }

  // Bookings List
  if (step === "bookings") {
    return (
      <div className="h-full flex flex-col bg-muted/30">
        {/* Header */}
        <div className="bg-white p-4 border-b">
          <h1 className="text-xl font-semibold">My Bookings</h1>
          <p className="text-sm text-muted-foreground">Manage your property reservations</p>
        </div>

        {/* Bookings List */}
        <div className="flex-1 p-4 space-y-5 overflow-auto">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-foreground">Requests</h2>
              <span className="text-xs text-muted-foreground">Converted from instant due to blacklist</span>
            </div>
            {requestBookings.map((booking) => (
              <button
                key={booking.id}
                onClick={() => {
                  setActiveBooking(booking)
                  setStep("booking-detail")
                }}
                className="w-full bg-white rounded-lg p-4 text-left shadow-sm border hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-medium">{booking.guestName}</p>
                    <p className="text-sm text-muted-foreground">{booking.property}</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      bookingDecision === "pending"
                        ? "bg-red-100 text-red-700"
                        : bookingDecision === "approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {bookingDecision === "pending"
                      ? "High Risk"
                      : bookingDecision === "approved"
                        ? "Approved"
                        : "Denied"}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {booking.checkIn}
                  </span>
                  <span>→</span>
                  <span>{booking.checkOut}</span>
                </div>
                <div className="mt-3 pt-3 border-t flex items-center justify-between">
                  <span className="font-medium">{booking.amount}</span>
                  <span className="text-xs text-primary">View Details →</span>
                </div>
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-foreground">Completed</h2>
              <span className="text-xs text-muted-foreground">File incident reports after checkout</span>
            </div>
            {completedBookings.map((booking) => (
              <button
                key={booking.id}
                onClick={() => {
                  setActiveBooking(booking)
                  setStep("booking-detail")
                }}
                className="w-full bg-white rounded-lg p-4 text-left shadow-sm border hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-medium">{booking.guestName}</p>
                    <p className="text-sm text-muted-foreground">{booking.property}</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">{booking.status}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {booking.checkIn}
                  </span>
                  <span>→</span>
                  <span>{booking.checkOut}</span>
                </div>
                <div className="mt-3 pt-3 border-t flex items-center justify-between">
                  <span className="font-medium">{booking.amount}</span>
                  <span className="text-xs text-primary">View & File Report →</span>
                </div>
              </button>
            ))}
          </div>

          <div className="bg-white/50 rounded-lg p-4 border border-dashed">
            <p className="text-sm text-muted-foreground text-center">More bookings will appear here</p>
          </div>
        </div>
      </div>
    )
  }

  // Booking Detail
  if (step === "booking-detail") {
    return (
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b bg-white">
          <button onClick={() => setStep("bookings")} className="w-8 h-8 flex items-center justify-center">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold">Booking Details</h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto">
          {/* Property Info */}
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-lg bg-white flex items-center justify-center">
                <Home className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold">{activeBooking.property}</h2>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  Riyadh, Saudi Arabia
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-4">
            {/* Request Banner */}
            {activeBooking.isBlacklist && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-700 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium text-red-900">High-risk guest — host decision required</p>
                  <p className="text-sm text-red-800">
                    This booking was converted to a request because the guest is on the shared blacklist. Approve or deny
                    to continue.
                  </p>
                </div>
              </div>
            )}

            {/* Booking Info */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">Booking Information</h3>
              <div className="bg-muted/50 rounded-lg p-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Booking ID</span>
                  <span className="font-mono">{activeBooking.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Check-in</span>
                  <span>{activeBooking.checkIn}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Check-out</span>
                  <span>{activeBooking.checkOut}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Risk Level</span>
                  <span className="font-medium text-red-700">
                    {activeBooking.bucket === "requests" ? "High risk review" : "Completed stay"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Amount Paid</span>
                  <span className="font-medium">{activeBooking.amount}</span>
                </div>
              </div>
            </div>

            {/* Guest Info */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">Guest Information</h3>
              <div className="bg-muted/50 rounded-lg p-3 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{activeBooking.guestName}</p>
                    <p className="text-xs text-muted-foreground">Guest</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  {activeBooking.guestPhone}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  {activeBooking.guestEmail}
                </div>
              </div>
            </div>

            {/* Decision / Reporting */}
            {activeBooking.bucket === "requests" ? (
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-muted-foreground">Host Decision</h3>
                <div className="bg-amber-50 rounded-lg border border-amber-300 p-3 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="font-medium text-foreground">
                        {bookingDecision === "pending"
                          ? "Awaiting your approval"
                          : bookingDecision === "approved"
                            ? "Approved"
                            : "Denied"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Guest is marked as blacklist; bookings require manual approval. Choose whether to allow this
                        stay.
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        bookingDecision === "pending"
                          ? "bg-amber-200 text-amber-900"
                          : bookingDecision === "approved"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {bookingDecision === "pending"
                        ? "Request"
                        : bookingDecision === "approved"
                          ? "Approved"
                          : "Denied"}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      className="flex-1 h-11 rounded-lg"
                      onClick={() => setBookingDecision("approved")}
                      variant={bookingDecision === "approved" ? "default" : "secondary"}
                    >
                      Approve Request
                    </Button>
                    <Button
                      className="flex-1 h-11 rounded-lg"
                      variant="destructive"
                      onClick={() => setBookingDecision("denied")}
                    >
                      Deny Request
                    </Button>
                  </div>
                  {bookingDecision !== "pending" && (
                    <div className="text-xs text-muted-foreground">
                      Decision recorded. The guest will be notified automatically.
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-muted-foreground">Post-stay actions</h3>
                <div className="bg-white rounded-lg border border-dashed p-3 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="font-medium text-foreground">Stay completed</p>
                      <p className="text-sm text-muted-foreground">
                        File an incident report if there was damage, non-payment, or rules violations.
                      </p>
                    </div>
                  </div>
                  <Button className="w-full h-11 rounded-lg" onClick={() => setStep("report-form")}>
                    File a Report
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    )
  }

  // Report Form
  if (step === "report-form") {
    return (
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b bg-white">
          <button onClick={() => setStep("booking-detail")} className="w-8 h-8 flex items-center justify-center">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold">Report Incident</h1>
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-auto p-4 space-y-5">
          {/* Pre-filled Guest Info */}
          <div className="bg-muted/50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground mb-2">Guest Information (from booking)</p>
            <div className="space-y-1 text-sm">
              <p>
                <strong>Name:</strong> {activeBooking.guestName}
              </p>
              <p>
                <strong>Phone:</strong> {activeBooking.guestPhone}
              </p>
              <p>
                <strong>Booking:</strong> {activeBooking.id}
              </p>
            </div>
          </div>

          {/* Incident Type Selection */}
          <div className="space-y-3">
            <Label>Incident Type</Label>
            <div className="flex flex-wrap gap-2">
              {incidentTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => handleTypeToggle(type.id)}
                  className={`px-3 py-2 rounded-full text-sm flex items-center gap-2 transition-all ${
                    selectedTypes.includes(type.id)
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80"
                  }`}
                >
                  <span>{type.icon}</span>
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Incident Date */}
          <div className="space-y-2">
            <Label htmlFor="incidentDate">Incident Date</Label>
            <Input
              id="incidentDate"
              type="date"
              value={reportData.incidentDate}
              onChange={(e) => setReportData({ ...reportData, incidentDate: e.target.value })}
              className="h-12 rounded-lg"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe what happened..."
              value={reportData.description}
              onChange={(e) => setReportData({ ...reportData, description: e.target.value })}
              className="min-h-[100px] rounded-lg resize-none"
            />
          </div>

          {/* Amounts */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="damageAmount">Damage Amount (SAR)</Label>
              <Input
                id="damageAmount"
                type="number"
                placeholder="0"
                value={reportData.damageAmount}
                onChange={(e) => setReportData({ ...reportData, damageAmount: e.target.value })}
                className="h-12 rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unpaidAmount">Unpaid Amount (SAR)</Label>
              <Input
                id="unpaidAmount"
                type="number"
                placeholder="0"
                value={reportData.unpaidAmount}
                onChange={(e) => setReportData({ ...reportData, unpaidAmount: e.target.value })}
                className="h-12 rounded-lg"
              />
            </div>
          </div>

          {/* Photo Upload */}
          <div className="space-y-2">
            <Label>Evidence Photos (Optional)</Label>
            <button className="w-full h-24 border-2 border-dashed rounded-lg flex flex-col items-center justify-center gap-2 text-muted-foreground hover:border-primary/50 hover:bg-primary/5 transition-colors">
              <Camera className="w-6 h-6" />
              <span className="text-sm">Tap to upload photos</span>
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <div className="p-4 border-t bg-white">
          <Button
            className="w-full h-12 rounded-lg text-base"
            onClick={handleSubmit}
            disabled={selectedTypes.length === 0}
          >
            Submit Incident Report
          </Button>
        </div>
      </div>
    )
  }

  // Success Screen
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b bg-white">
        <h1 className="font-semibold">Report Submitted</h1>
      </div>

      {/* Success Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>

        <h2 className="text-xl font-semibold text-center">Thank You</h2>
        <p className="text-muted-foreground text-center mt-2">Your incident report has been submitted successfully.</p>

        {/* Report Summary */}
        <div className="w-full mt-6 bg-muted/50 rounded-lg p-4 space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <FileText className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Reference ID:</span>
            <span className="font-mono font-medium">{referenceId}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <User className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Guest:</span>
            <span>{activeBooking.guestName}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <AlertTriangle className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Type:</span>
            <span>{selectedTypes.map((t) => incidentTypes.find((i) => i.id === t)?.label).join(", ")}</span>
          </div>
          {(reportData.damageAmount || reportData.unpaidAmount) && (
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Amount:</span>
              <span>
                {reportData.damageAmount && `SAR ${reportData.damageAmount} damage`}
                {reportData.damageAmount && reportData.unpaidAmount && ", "}
                {reportData.unpaidAmount && `SAR ${reportData.unpaidAmount} unpaid`}
              </span>
            </div>
          )}
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4">
          This report will be reviewed and the guest will be flagged in the system for future bookings.
        </p>
      </div>

      {/* Back Button */}
      <div className="p-4 border-t bg-white">
        <Button variant="outline" className="w-full h-12 rounded-lg text-base bg-transparent" onClick={resetFlow}>
          Back to Bookings
        </Button>
      </div>
    </div>
  )
}
