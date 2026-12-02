<<<<<<< HEAD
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
=======
import { StreamChat } from "stream-chat";
import "dotenv/config";

const apiKey = process.env.STEAM_API_KEY;
const apiSecret = process.env.STEAM_API_SECRET;
>>>>>>> 260ce88a45ef7c16fb0948593bffec4cb19d3bd5

if (!apiKey || !apiSecret) {
  console.error("Stream API key or Secret is missing");
}

const streamClient = new StreamClient(apiKey, apiSecret);

export const upsertStreamUser = async (userData) => {
<<<<<<< HEAD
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

=======
  try {
    await streamClient.upsertUsers([userData]);
    return userData;
  } catch (error) {
    console.error("Error upserting Stream user:", error);
  }
};

>>>>>>> 260ce88a45ef7c16fb0948593bffec4cb19d3bd5
export const generateStreamToken = (userId) => {
  try {
    // ensure userId is a string
    const userIdStr = userId.toString();
<<<<<<< HEAD
    return streamClient.generateUserToken({ user_id: userIdStr });
  } catch (error) {
    console.error("Error generating Stream token:", error);
    throw error;
  }
};
>>>>>>> Stashed changes
=======
    return streamClient.createToken(userIdStr);
  } catch (error) {
    console.error("Error generating Stream token:", error);
  }
};
>>>>>>> 260ce88a45ef7c16fb0948593bffec4cb19d3bd5
