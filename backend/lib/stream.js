<<<<<<< Updated upstream
import {StreamChat} from "stream-chat"
import "dotenv/config"

const apiKey = process.env.STREAM_API_KEY
const apiSecret = process.env.STREAM_API_SECRET
=======
import { StreamClient } from "@stream-io/node-sdk";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../.env")
});

const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;
>>>>>>> Stashed changes

if(!apiKey || !apiSecret){
    console.error("Stream API key or Secret is not set in the environment variables.");
}

const streamClient = new StreamClient(apiKey, apiSecret);

export const upsertStreamUser = async (userData) => {
<<<<<<< Updated upstream
    try{
        await streamClient.upsertUsers([userData]);
        return userData;
    }catch (error){
        console.error("Error upserting user to Stream:", error);
    }
}

export const generateStreamToken = (userId) =>{} ;
=======
  try {
    await streamClient.upsertUsers([userData]);
    return userData;
  } catch (error) {
    console.error("Error upserting Stream user:", error);
    throw error;
  }
};

export const generateStreamToken = (userId) => {
  try {
    // ensure userId is a string
    const userIdStr = userId.toString();
    return streamClient.generateUserToken({ user_id: userIdStr });
  } catch (error) {
    console.error("Error generating Stream token:", error);
    throw error;
  }
};
>>>>>>> Stashed changes
