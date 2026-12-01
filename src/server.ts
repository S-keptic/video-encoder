import app from './app.js'
import "dotenv/config"
import { videoQueue } from './queues/videoQueue.js';
const PORT = process.env.PORT || 3000;;

videoQueue.waitUntilReady()
  .then(() => {
    console.log("BullMQ connected to Redis successfully");
  })
  .catch((error) => {
    console.error("Redis connection failed:", error);
  });


app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
})

