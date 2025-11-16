import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, Clock, MapPin, ArrowLeft, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { useNavigate, useLocation } from "react-router-dom";
import { useWebhook } from "@/hooks/useWebhook";
import { useEffect, useState, useMemo } from "react";

const VenueScheduling = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { sendEvent } = useWebhook();
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [duration, setDuration] = useState<string>("1");
  
  const venue = location.state?.venue;

  // Extract hourly rate from price string (e.g., "$45/hour" -> 45)
  const hourlyRate = useMemo(() => {
    if (!venue?.price) return 0;
    const match = venue.price.match(/\$(\d+)/);
    return match ? parseInt(match[1]) : 0;
  }, [venue?.price]);

  // Calculate total cost
  const totalCost = useMemo(() => {
    const durationNum = parseFloat(duration) || 0;
    return hourlyRate * durationNum;
  }, [hourlyRate, duration]);

  useEffect(() => {
    sendEvent("page_loaded", { page: "venue_scheduling" });
  }, [sendEvent]);

  const handleConfirmBooking = () => {
    sendEvent("booking_confirmed", {
      venue: venue?.name,
      date: selectedDate?.toISOString(),
      time: selectedTime,
      duration,
      totalCost,
      page: "venue_scheduling"
    });
    // Navigate to a confirmation page or show success message
  };

  if (!venue) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No venue selected</h2>
          <Button onClick={() => navigate('/booking')}>
            Back to Venues
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-20 pb-16">
        <div className="max-w-5xl mx-auto">
          <Button variant="ghost" onClick={() => navigate('/booking')} className="mb-4 -ml-2">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Venues
          </Button>
          
          <div className="text-center mb-8 sm:mb-12 px-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Schedule Your{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Booking
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Select your preferred date and time
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Venue Details Card */}
            <Card className="p-6 h-fit">
              <h2 className="text-2xl font-semibold mb-4">Venue Details</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold">{venue.name}</h3>
                  <Badge variant="secondary" className="mt-2">{venue.sport}</Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{venue.distance} away</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-semibold text-lg">{venue.price}</span>
                  </div>
                  <div className="text-sm">
                    <span>⭐ {venue.rating}/5.0</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Amenities</h4>
                  <div className="flex flex-wrap gap-1">
                    {venue.amenities.map((amenity: string, i: number) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Scheduling Card */}
            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Select Date
                </h2>
                <CalendarComponent
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date()}
                  className="rounded-md border"
                />
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Select Time & Duration
                </h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="time" className="text-sm font-medium mb-2 block">
                      Start Time
                    </Label>
                    <Select value={selectedTime} onValueChange={setSelectedTime}>
                      <SelectTrigger id="time">
                        <SelectValue placeholder="Select start time" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[300px]">
                        {["8:00 AM", "8:15 AM", "8:30 AM", "8:45 AM",
                          "9:00 AM", "9:15 AM", "9:30 AM", "9:45 AM",
                          "10:00 AM", "10:15 AM", "10:30 AM", "10:45 AM",
                          "11:00 AM", "11:15 AM", "11:30 AM", "11:45 AM",
                          "12:00 PM", "12:15 PM", "12:30 PM", "12:45 PM",
                          "1:00 PM", "1:15 PM", "1:30 PM", "1:45 PM",
                          "2:00 PM", "2:15 PM", "2:30 PM", "2:45 PM",
                          "3:00 PM", "3:15 PM", "3:30 PM", "3:45 PM",
                          "4:00 PM", "4:15 PM", "4:30 PM", "4:45 PM",
                          "5:00 PM", "5:15 PM", "5:30 PM", "5:45 PM",
                          "6:00 PM", "6:15 PM", "6:30 PM", "6:45 PM",
                          "7:00 PM", "7:15 PM", "7:30 PM", "7:45 PM",
                          "8:00 PM", "8:15 PM", "8:30 PM", "8:45 PM",
                          "9:00 PM", "9:15 PM", "9:30 PM", "9:45 PM",
                          "10:00 PM"].map((time) => (
                          <SelectItem key={time} value={time}>{time}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="duration" className="text-sm font-medium mb-2 block">
                      Duration (hours)
                    </Label>
                    <Select value={duration} onValueChange={setDuration}>
                      <SelectTrigger id="duration">
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0.5">30 minutes</SelectItem>
                        <SelectItem value="1">1 hour</SelectItem>
                        <SelectItem value="1.5">1.5 hours</SelectItem>
                        <SelectItem value="2">2 hours</SelectItem>
                        <SelectItem value="2.5">2.5 hours</SelectItem>
                        <SelectItem value="3">3 hours</SelectItem>
                        <SelectItem value="3.5">3.5 hours</SelectItem>
                        <SelectItem value="4">4 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-1">
                      <span>Hourly Rate:</span>
                      <span>{venue?.price}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        Total Cost:
                      </span>
                      <span className="text-2xl font-bold text-primary">
                        ${totalCost.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>

              <Button
                className="w-full"
                size="lg"
                disabled={!selectedDate || !selectedTime}
                onClick={handleConfirmBooking}
              >
                Confirm Booking
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default VenueScheduling;
