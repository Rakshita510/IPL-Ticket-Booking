
import { useState } from 'react'
import './App.css'

function App() {
  const [match, setMatch] = useState('')
  const [stand, setStand] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [toast, setToast] = useState('')

  const prices = {
    General: 500,
    Premium: 1000,
    VIP: 2000
  }

  const total = (prices[stand] || 0) * quantity

  function showToast(message) {
    setToast(message)
    setTimeout(() => setToast(''), 2000)
  }

  function updateSummary() {
    showToast('Booking summary updated!')
  }

  return (
    <div className="container">
      <header>
        <h1>IPL TICKET BOOKING</h1>
        <p>Book your favourite IPL match tickets!</p>
      </header>

      <main>
        <section className="booking-card">
          <h2>Book Your Tickets</h2>

          <label>Select Match</label>
          <select
            value={match}
            onChange={(e) => {
              setMatch(e.target.value)
              updateSummary()
            }}
          >
            <option value="">Choose Match</option>
            <option value="RCB vs CSK">RCB vs CSK</option>
            <option value="MI vs KKR">MI vs KKR</option>
            <option value="RCB vs MI">RCB vs MI</option>
          </select>

          <label>Stand Category</label>
          <select
            value={stand}
            onChange={(e) => {
              setStand(e.target.value)
              updateSummary()
            }}
          >
            <option value="">Choose Stand</option>
            <option value="General">General - ₹500</option>
            <option value="Premium">Premium - ₹1000</option>
            <option value="VIP">VIP - ₹2000</option>
          </select>

          <label>Ticket Quantity</label>
          <input
            type="number"
            min="1"
            max="10"
            value={quantity}
            onChange={(e) => {
              setQuantity(Math.max(1, Math.min(10, Number(e.target.value) || 1)))
              updateSummary()
            }}
          />
        </section>

        <section className="summary-card">
          <h2>Booking Summary</h2>

          <p>Match: <strong>{match || 'Not selected'}</strong></p>
          <p>Stand: <strong>{stand || 'Not selected'}</strong></p>
          <p>Quantity: <strong>{quantity}</strong></p>

          <h2>Total: ₹{total}</h2>
        </section>
      </main>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

export default App
