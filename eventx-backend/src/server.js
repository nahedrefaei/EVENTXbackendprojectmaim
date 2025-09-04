import 'dotenv/config';
import app from './app.js';
import connectDB from './config/db.js';
import cron from 'node-cron';
import { sendUpcomingEventReminders } from './utils/notifications.js';

const PORT = process.env.PORT || 8080;

const start = async () => {
  await connectDB(process.env.MONGODB_URI);
  app.listen(PORT, () => {
    console.log(`EventX API running on http://localhost:${PORT}`);
  });

  // Demo cron: run every day at 09:00 server time
  cron.schedule('0 9 * * *', async () => {
    try {
      await sendUpcomingEventReminders();
    } catch (e) {
      console.error('Reminder cron failed:', e.message);
    }
  });
};

start();
