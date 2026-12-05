
import { useState } from "react";
import { supabase } from "../supabase";

function MatchCard(props) {
  const [booked, setBooked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleBooking() {
    if (loading || booked) return;

    if (props.availableSeats <= 0) {
      setMessage("Sorry, no seats available!");
      return;
    }

    setLoading(true);
    setMessage("");

    // Save booking in Supabase
    const { error: bookingError } = await supabase
      .from("bookings")
      .insert({
        match_id: props.matchId,
        customer_name: "Guest",
        seats: 1
      });

    if (bookingError) {
      setMessage(bookingError.message);
      setLoading(false);
      return;
    }

    // Reduce available seats
    const { error: updateError } = await supabase
      .from("matches")
      .update({
        available_seats: props.availableSeats - 1
      })
      .eq("id", props.matchId);

    if (updateError) {
      setMessage("Booking saved, but seat update failed: " + updateError.message);
      setLoading(false);
      return;
    }

    setBooked(true);
    setMessage("Booking saved successfully!");
    setLoading(false);
  }

  return (
    <div className="match-card">
      <h3>{props.team1} vs {props.team2}</h3>
      <p>Date: {props.date}</p>
      <p>Venue: {props.venue}</p>
      <p>Available Seats: {props.availableSeats}</p>

      <button onClick={handleBooking} disabled={loading || booked}>
        {loading ? "Booking..." : booked ? "Ticket Booked" : "Book Tickets"}
      </button>

      {message && <p>{message}</p>}
    </div>
  );
}

export default MatchCard;
