# BidLive - Real-Time Live Auction & Bidding Platform

A full-stack, real-time live auction platform built with a React frontend, Flask backend, and MySQL database. It supports role-based dashboards, live countdown timers, Recharts analytics, and split-second WebSocket bidding updates.

---

## Folder Structure

```
live-auction-platform/
├── backend/                  # Flask Server, Blueprints, Sockets, and Scheduler
├── frontend/                 # Vite + React (Tailwind UI, Recharts, Context)
├── database/                 # MySQL Database Schema and Seed Data
├── nginx/                    # Reverse-Proxy Configuration
└── README.md                 # Setup & Usage Instructions
```

---

## 1. Prerequisites

Before starting, ensure you have the following installed on your system:
- [Node.js (v18+) & NPM](https://nodejs.org/)
- [Python (v3.9+) & PIP](https://www.python.org/)
- [XAMPP](https://www.apachefriends.org/) (for running MySQL locally)

---

## 2. Database Installation (XAMPP MySQL)

1. Launch the **XAMPP Control Panel** and start the **MySQL** module (port 3306).
2. Open your web browser and navigate to **phpMyAdmin** at [http://localhost/phpmyadmin](http://localhost/phpmyadmin).
3. Click on the **SQL** tab at the top and import the contents of `database/schema.sql` (this creates the database `live_auction_db` and initializes the tables).
4. Select the `live_auction_db` database on the left panel, click on the **SQL** tab, and import the contents of `database/seed.sql` to populate categories, initial users, listings, and bids.

---

## 3. Backend Setup

1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the Flask server:
   ```bash
   python app.py
   ```
   *The server runs on [http://localhost:5000](http://localhost:5000). The background timer scheduler starts automatically and logs auction state transitions every 5 seconds.*

---

## 4. Frontend Setup

1. Open a second terminal window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. (Optional, since this was pre-installed by the setup script) Install node modules:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   *The React development server runs on [http://localhost:3000](http://localhost:3000). All API requests are proxied to Flask.*

---

## 5. System Test Credentials

All seeded user accounts share the password **`password123`**:

| Role | Name | Email | Purpose |
| :--- | :--- | :--- | :--- |
| **Admin** | System Administrator | `admin@auction.com` | Moderate users & delete listings |
| **Seller** | Elite Seller | `seller@auction.com` | Create, edit, and delete listings |
| **Bidder 1** | John Bidder | `bidder1@auction.com` | Place bids, view charts |
| **Bidder 2** | Jane Bidder | `bidder2@auction.com` | Place rival bids, view charts |

---

## 6. Verification & Feature Walkthrough

### Scenario 1: Real-time Bidding Sync
1. Open two separate browser tabs:
   - Tab A: Log in as `bidder1@auction.com`. Navigate to the **Vintage Macintosh** auction detail page.
   - Tab B: Log in as `bidder2@auction.com`. Navigate to the same auction detail page.
2. In Tab A, type a bid amount (e.g., `200`) and click **Place Bid**.
3. Observe Tab B: the current price updates instantly to **$200.00**, the bid ladder highlights `John Bidder` at the top, and the Recharts line graph draws a new coordinate point in real time without refreshing the page.

### Scenario 2: Bid Validation
1. Logged in as Bidder 1, try placing a bid equal to or lower than the current highest bid.
2. The UI / Backend will reject it with a red warning banner: `"Your bid must exceed the current highest bid of $X.XX"`.

### Scenario 3: Winner Announcement & Countdown Completion
1. Log in as `seller@auction.com` and click **Create Auction**.
2. Set the starting price to `100.00`, set the start time to now, and set the end time to **1 minute from now**.
3. Log out and log back in as `bidder1@auction.com`. Navigate to your newly created auction.
4. Place a bid (e.g. `120.00`).
5. Wait for the countdown timer to hit `00s`.
6. Instantly, the timer transforms into a **Closed** badge, the bidding input locks, and a green banner announces: **"Winner Announced: John Bidder - Won for $120.00"**.
